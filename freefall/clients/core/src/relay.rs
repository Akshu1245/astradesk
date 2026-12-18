//! The localhost model relay for `--juno` (patch 5).
//!
//! Freefall's brain stays on this machine and the client keeps talking only
//! to it over loopback. The brain's model calls (OpenAI-compatible Chat
//! Completions, streamed) go to this relay on 127.0.0.1, which forwards them
//! over HTTPS to one bridge on the tailnet:
//!
//! - only `POST /v1/chat/completions` with a JSON body, no `Origin` header
//!   (a web page in a browser can't use it) and a loopback `Host`;
//! - the upstream is `https://` on the tailnet, and before every call its
//!   host must resolve only to addresses in the allowlist and in the tailnet
//!   ranges (100.64.0.0/10, fd7a:115c:a1e0::/48); the connection goes to that
//!   pinned address with the certificate checked against the host name;
//! - or, for a bridge on this same machine, `http://127.0.0.1:PORT` (or
//!   `localhost`, `[::1]`) with a loopback-only allowlist: plain HTTP never
//!   leaves the machine, and nothing else may be plain HTTP;
//! - the brain's own `Authorization` is dropped and the relay's token is
//!   added; the token is never logged;
//! - requests over 8 MB and replies over 256 KB are cut off;
//! - one line per call goes to `relay.log`: time, status, bytes each way,
//!   milliseconds. Never the screen or text.
//!
//! The bridge can't reach this machine: the relay only dials out. Retries are
//! left to nobody: a repeated call could repeat a click.

use std::io::{self, BufRead, BufReader, Read, Write};
use std::net::{IpAddr, SocketAddr, TcpListener, TcpStream};
use std::sync::Arc;
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::{Duration, Instant};

pub const DEFAULT_PORT: u16 = 8790;
pub const PATH: &str = "/v1/chat/completions";
pub const CONFIG_FILE: &str = "relay.toml";
pub const LOG_FILE: &str = "relay.log";
/// The Windows Credential Manager entry that holds the token.
pub const CREDENTIAL: &str = "Freefall-relay";

#[derive(Debug, Clone, Copy, PartialEq)]
pub struct Limits {
    pub max_request: usize,
    pub max_reply: usize,
    pub max_header: usize,
    pub connect: Duration,
    pub read: Duration,
    pub total: Duration,
}

impl Default for Limits {
    fn default() -> Self {
        Limits {
            max_request: 8 * 1024 * 1024,
            max_reply: 256 * 1024,
            max_header: 16 * 1024,
            connect: Duration::from_secs(10),
            read: Duration::from_secs(60),
            total: Duration::from_secs(180),
        }
    }
}

/// `relay.toml`: the bridge's URL and the addresses it may resolve to.
#[derive(Debug, Clone, PartialEq)]
pub struct Config {
    pub upstream: Upstream,
    pub allow: Vec<IpAddr>,
}

/// An `https://host[:port]/path` URL, or `http://` to a loopback bridge, checked.
#[derive(Debug, Clone, PartialEq)]
pub struct Upstream {
    pub host: String,
    pub port: u16,
    /// `false` only for a loopback bridge (`http://127.0.0.1:PORT`).
    pub tls: bool,
    /// Without a trailing slash; the relay appends `/chat/completions`.
    pub base_path: String,
}

impl Upstream {
    pub fn parse(url: &str) -> Result<Upstream, String> {
        let url = url.trim();
        let (rest, tls) = match (url.strip_prefix("https://"), url.strip_prefix("http://")) {
            (Some(r), _) => (r, true),
            (None, Some(r)) => (r, false),
            _ => return Err("the relay upstream must be an https:// URL (or http://127.0.0.1:PORT)".into()),
        };
        if rest.contains(['?', '#', '@', '\\', ' ']) {
            return Err("the relay upstream must be a plain https://host/path URL".into());
        }
        let (authority, path) = match rest.find('/') {
            Some(i) => (&rest[..i], &rest[i..]),
            None => (rest, ""),
        };
        let (host, port) = match authority.rsplit_once(':') {
            Some((h, p)) if !h.contains(']') || h.ends_with(']') => {
                (h, p.parse::<u16>().map_err(|_| "the relay upstream has a bad port")?)
            }
            _ if tls => (authority, 443),
            _ => return Err("an http:// relay upstream needs a port: http://127.0.0.1:PORT".into()),
        };
        let host = host.trim_start_matches('[').trim_end_matches(']');
        if host.is_empty() || !host.chars().all(|c| c.is_ascii_alphanumeric() || ".-:".contains(c)) {
            return Err("the relay upstream has no valid host".into());
        }
        let host = host.to_ascii_lowercase();
        if !tls && !matches!(host.as_str(), "127.0.0.1" | "localhost" | "::1") {
            return Err("plain http:// is only for a bridge on this machine (127.0.0.1, localhost or [::1])".into());
        }
        Ok(Upstream {
            host,
            port,
            tls,
            base_path: path.trim_end_matches('/').to_string(),
        })
    }

    pub fn url(&self) -> String {
        let host = if self.host.contains(':') {
            format!("[{}]", self.host)
        } else {
            self.host.clone()
        };
        let scheme = if self.tls { "https" } else { "http" };
        format!("{scheme}://{host}:{}{}{PATH_TAIL}", self.port, self.base_path)
    }
}

const PATH_TAIL: &str = "/chat/completions";

impl Config {
    /// The two keys this file has: `upstream = "https://..."` and
    /// `allow = ["100.x.y.z", ...]`. Comments with `#`. Nothing else.
    pub fn parse(text: &str) -> Result<Config, String> {
        let mut upstream = None;
        let mut allow = None;
        for (n, raw) in text.lines().enumerate() {
            let line = raw.split('#').next().unwrap_or("").trim();
            if line.is_empty() {
                continue;
            }
            let (key, value) = line
                .split_once('=')
                .ok_or_else(|| format!("relay.toml line {}: expected key = value", n + 1))?;
            match key.trim() {
                "upstream" => upstream = Some(Upstream::parse(unquote(value.trim())?)?),
                "allow" => {
                    let list = value
                        .trim()
                        .strip_prefix('[')
                        .and_then(|v| v.strip_suffix(']'))
                        .ok_or_else(|| format!("relay.toml line {}: allow must be a list", n + 1))?;
                    let mut ips = Vec::new();
                    for item in list.split(',').map(str::trim).filter(|s| !s.is_empty()) {
                        let ip: IpAddr = unquote(item)?
                            .parse()
                            .map_err(|_| format!("relay.toml line {}: {item} is not an IP address", n + 1))?;
                        if !in_tailnet(&ip) && !ip.is_loopback() {
                            return Err(format!("relay.toml: {ip} is not a tailnet or loopback address"));
                        }
                        ips.push(ip);
                    }
                    allow = Some(ips);
                }
                other => return Err(format!("relay.toml line {}: unknown key {other:?}", n + 1)),
            }
        }
        let upstream = upstream.ok_or("relay.toml needs upstream = \"https://...\"")?;
        let allow: Vec<IpAddr> = allow
            .filter(|a| !a.is_empty())
            .ok_or("relay.toml needs allow = [\"100.x.y.z\"]")?;
        // HTTPS goes to the tailnet only, plain HTTP to this machine only.
        for ip in &allow {
            if upstream.tls && !in_tailnet(ip) {
                return Err(format!("relay.toml: an https:// upstream allows tailnet addresses only, not {ip}"));
            }
            if !upstream.tls && !ip.is_loopback() {
                return Err(format!("relay.toml: an http:// upstream allows loopback addresses only, not {ip}"));
            }
        }
        Ok(Config { upstream, allow })
    }
}

fn unquote(s: &str) -> Result<&str, String> {
    s.strip_prefix('"')
        .and_then(|v| v.strip_suffix('"'))
        .ok_or_else(|| format!("{s} must be in double quotes"))
}

/// Tailscale's address ranges: 100.64.0.0/10 and fd7a:115c:a1e0::/48.
pub fn in_tailnet(ip: &IpAddr) -> bool {
    match ip {
        IpAddr::V4(v4) => {
            let o = v4.octets();
            o[0] == 100 && (64..128).contains(&o[1])
        }
        IpAddr::V6(v6) => {
            let s = v6.segments();
            s[0] == 0xfd7a && s[1] == 0x115c && s[2] == 0xa1e0
        }
    }
}

/// The one address to connect to: every resolved address must be allowed.
/// A name that also resolves elsewhere is refused, not filtered.
pub fn pin(resolved: &[SocketAddr], allow: &[IpAddr]) -> Result<SocketAddr, String> {
    let first = resolved.first().ok_or("the relay upstream did not resolve")?;
    for a in resolved {
        if !allow.contains(&a.ip()) || !(in_tailnet(&a.ip()) || a.ip().is_loopback()) {
            return Err(format!(
                "the relay upstream resolved to {}, which is not on the allowlist",
                a.ip()
            ));
        }
    }
    Ok(*first)
}

/// The token from a Credential Manager blob. `cmdkey /pass` stores it as
/// UTF-16LE; a blob written by other tools may be UTF-8. Whitespace around it
/// is dropped; anything that is not printable ASCII is refused.
pub fn decode_token(blob: &[u8]) -> Result<String, String> {
    let utf16 = (blob.len() % 2 == 0 && blob.len() >= 2 && blob.chunks(2).all(|c| c[1] == 0))
        .then(|| {
            String::from_utf16(
                &blob
                    .chunks(2)
                    .map(|c| u16::from_le_bytes([c[0], c[1]]))
                    .collect::<Vec<_>>(),
            )
            .ok()
        })
        .flatten();
    let text = match utf16 {
        Some(t) => t,
        None => String::from_utf8(blob.to_vec()).map_err(|_| format!("the {CREDENTIAL} token is not text"))?,
    };
    let token = text.trim().to_string();
    if token.is_empty() || !token.chars().all(|c| c.is_ascii_graphic()) {
        return Err(format!(
            "the {CREDENTIAL} token is empty or has characters a token can't have"
        ));
    }
    Ok(token)
}

/// What the upstream answered.
pub struct Reply {
    pub status: u16,
    pub content_type: String,
    pub body: Box<dyn Read + Send>,
}

/// Sends one request body upstream. The real one is [`HttpsForward`]; tests
/// use scripted ones.
pub trait Forward: Send + Sync {
    fn forward(&self, body: &[u8]) -> Result<Reply, String>;
    /// Can the bridge be reached at all? Opens a connection and sends
    /// nothing: no token, no model call. Used by `GET /health`.
    fn probe(&self) -> Result<(), String> {
        Ok(())
    }
}

/// The path that answers whether the relay is up and the bridge reachable.
pub const HEALTH_PATH: &str = "/health";

/// One relay log line: no content, only sizes and times.
#[derive(Debug, Clone, PartialEq)]
pub struct LogLine {
    pub status: u16,
    pub up: usize,
    pub down: usize,
    pub ms: u128,
}

impl LogLine {
    pub fn render(&self, unix_secs: u64) -> String {
        format!(
            "t={unix_secs} status={} up={} down={} ms={}",
            self.status, self.up, self.down, self.ms
        )
    }
}

/// Serve one connection from the brain: parse, check, forward, stream back.
pub fn handle(conn: &mut (impl Read + Write), fwd: &dyn Forward, limits: &Limits) -> LogLine {
    let start = Instant::now();
    let mut log = LogLine {
        status: 0,
        up: 0,
        down: 0,
        ms: 0,
    };
    match read_request(conn, limits) {
        Err((status, msg)) => {
            log.status = status;
            let _ = write_error(conn, status, &msg);
        }
        Ok(Req::Health) => {
            let t = Instant::now();
            let probe = fwd.probe();
            let ms = t.elapsed().as_millis();
            let (status, body) = match probe {
                Ok(()) => (200, serde_json::json!({ "relay": "up", "bridge": "up", "ms": ms })),
                Err(e) => (
                    503,
                    serde_json::json!({ "relay": "up", "bridge": "down", "ms": ms, "error": e }),
                ),
            };
            log.status = status;
            let _ = write_json(conn, status, &body.to_string());
        }
        Ok(Req::Chat(body)) => {
            log.up = body.len();
            match fwd.forward(&body) {
                Err(msg) => {
                    log.status = 502;
                    let _ = write_error(conn, 502, &msg);
                }
                Ok(reply) => {
                    log.status = reply.status;
                    log.down = stream_reply(conn, reply, limits).unwrap_or(0);
                }
            }
        }
    }
    log.ms = start.elapsed().as_millis();
    log
}

type Refusal = (u16, String);

enum Req {
    Chat(Vec<u8>),
    Health,
}

fn read_request(conn: &mut impl Read, limits: &Limits) -> Result<Req, Refusal> {
    // Read the header block byte by byte up to the blank line, so no body
    // bytes are swallowed into a buffer that would then be dropped.
    let mut head = Vec::with_capacity(1024);
    let mut byte = [0u8; 1];
    while !head.ends_with(b"\r\n\r\n") {
        if head.len() >= limits.max_header {
            return Err((431, "relay: request headers too large".into()));
        }
        match conn.read(&mut byte) {
            Ok(0) => return Err((400, "relay: connection closed mid-request".into())),
            Ok(_) => head.push(byte[0]),
            Err(e) => return Err((400, format!("relay: {e}"))),
        }
    }
    let mut headers = [httparse::EMPTY_HEADER; 32];
    let mut req = httparse::Request::new(&mut headers);
    match req.parse(&head) {
        Ok(httparse::Status::Complete(_)) => {}
        _ => return Err((400, "relay: malformed request".into())),
    }
    let header = |name: &str| {
        req.headers
            .iter()
            .find(|h| h.name.eq_ignore_ascii_case(name))
            .map(|h| String::from_utf8_lossy(h.value).trim().to_string())
    };
    if req.method == Some("GET") && req.path == Some(HEALTH_PATH) {
        check_local(&header)?;
        return Ok(Req::Health);
    }
    if req.method != Some("POST") {
        return Err((405, "relay: only POST".into()));
    }
    if req.path != Some(PATH) {
        return Err((404, format!("relay: only {PATH} and GET {HEALTH_PATH}")));
    }
    check_local(&header)?;
    let ct = header("content-type").unwrap_or_default().to_ascii_lowercase();
    if !ct.starts_with("application/json") {
        return Err((415, "relay: Content-Type must be application/json".into()));
    }
    if header("transfer-encoding").is_some() {
        return Err((411, "relay: send Content-Length, not chunked".into()));
    }
    let len: usize = header("content-length")
        .and_then(|v| v.parse().ok())
        .ok_or((411, "relay: Content-Length required".to_string()))?;
    if len > limits.max_request {
        return Err((413, format!("relay: request over {} bytes", limits.max_request)));
    }
    let mut body = vec![0u8; len];
    conn.read_exact(&mut body)
        .map_err(|e| (400, format!("relay: body cut short: {e}")))?;
    Ok(Req::Chat(body))
}

/// No web page, and a loopback `Host` (stops DNS rebinding).
fn check_local(header: &impl Fn(&str) -> Option<String>) -> Result<(), Refusal> {
    if header("origin").is_some() {
        return Err((403, "relay: requests from a web page are refused".into()));
    }
    let host = header("host").unwrap_or_default();
    let host_name = host.rsplit_once(':').map_or(host.as_str(), |(h, _)| h);
    if !matches!(host_name, "127.0.0.1" | "localhost" | "[::1]") {
        return Err((403, "relay: Host must be loopback".into()));
    }
    Ok(())
}

fn reason(status: u16) -> &'static str {
    match status {
        200 => "OK",
        400 => "Bad Request",
        401 => "Unauthorized",
        403 => "Forbidden",
        404 => "Not Found",
        405 => "Method Not Allowed",
        411 => "Length Required",
        413 => "Payload Too Large",
        415 => "Unsupported Media Type",
        431 => "Request Header Fields Too Large",
        502 => "Bad Gateway",
        503 => "Service Unavailable",
        _ => "Status",
    }
}

fn write_error(conn: &mut impl Write, status: u16, msg: &str) -> io::Result<()> {
    let body = serde_json::json!({ "error": { "message": msg } }).to_string();
    write_json(conn, status, &body)
}

fn write_json(conn: &mut impl Write, status: u16, body: &str) -> io::Result<()> {
    write!(
        conn,
        "HTTP/1.1 {status} {}\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\nCache-Control: no-store\r\n\r\n{body}",
        reason(status),
        body.len()
    )?;
    conn.flush()
}

/// Copy the upstream reply through as it arrives; the brain runs each command
/// line as soon as its newline comes, so nothing is buffered beyond a read.
fn stream_reply(conn: &mut impl Write, reply: Reply, limits: &Limits) -> io::Result<usize> {
    let ct = if reply.content_type.is_empty() {
        "text/event-stream".to_string()
    } else {
        reply.content_type
    };
    write!(
        conn,
        "HTTP/1.1 {} {}\r\nContent-Type: {ct}\r\nConnection: close\r\nCache-Control: no-store\r\n\r\n",
        reply.status,
        reason(reply.status)
    )?;
    conn.flush()?;
    let mut body = reply.body;
    let mut buf = [0u8; 8192];
    let mut total = 0usize;
    loop {
        let n = body.read(&mut buf)?;
        if n == 0 {
            break;
        }
        if total + n > limits.max_reply {
            let msg = serde_json::json!({ "error": { "message":
                format!("relay: reply over {} bytes, cut off", limits.max_reply) } });
            write!(conn, "\n\ndata: {msg}\n\n")?;
            conn.flush()?;
            return Ok(total);
        }
        conn.write_all(&buf[..n])?;
        conn.flush()?;
        total += n;
    }
    Ok(total)
}

/// Accept connections from the brain one at a time until `stop` is set.
/// Each call's log line goes to `log`.
pub fn serve(
    listener: TcpListener,
    fwd: Arc<dyn Forward>,
    limits: Limits,
    stop: Arc<AtomicBool>,
    mut log: impl FnMut(LogLine),
) {
    let _ = listener.set_nonblocking(true);
    while !stop.load(Ordering::Relaxed) {
        match listener.accept() {
            Ok((mut conn, peer)) => {
                if !peer.ip().is_loopback() {
                    continue; // bound to loopback; belt and braces
                }
                let _ = conn.set_nonblocking(false);
                let _ = conn.set_read_timeout(Some(limits.read));
                log(handle(&mut conn, fwd.as_ref(), &limits));
            }
            Err(e) if e.kind() == io::ErrorKind::WouldBlock => std::thread::sleep(Duration::from_millis(20)),
            Err(_) => std::thread::sleep(Duration::from_millis(100)),
        }
    }
}

/// Bind the relay's port on loopback only.
pub fn bind(port: u16) -> Result<TcpListener, String> {
    TcpListener::bind(("127.0.0.1", port))
        .map_err(|e| format!("relay: cannot listen on 127.0.0.1:{port}: {e} (is another Freefall running?)"))
}

/// Append one line to `relay.log`, creating the folder.
pub fn append_log(dir: &std::path::Path, line: &LogLine) {
    if std::fs::create_dir_all(dir).is_err() {
        return;
    }
    if let Ok(mut f) = std::fs::OpenOptions::new()
        .create(true)
        .append(true)
        .open(dir.join(LOG_FILE))
    {
        let _ = writeln!(f, "{}", line.render(crate::paths::unix_secs()));
    }
}

/// The relay's running pieces; dropping it stops the accept loop.
pub struct RelayGuard {
    stop: Arc<AtomicBool>,
    thread: Option<std::thread::JoinHandle<()>>,
}

impl RelayGuard {
    pub fn start(
        listener: TcpListener,
        fwd: Arc<dyn Forward>,
        limits: Limits,
        log: impl FnMut(LogLine) + Send + 'static,
    ) -> RelayGuard {
        let stop = Arc::new(AtomicBool::new(false));
        let s = stop.clone();
        let thread = std::thread::spawn(move || serve(listener, fwd, limits, s, log));
        RelayGuard {
            stop,
            thread: Some(thread),
        }
    }
}

impl Drop for RelayGuard {
    fn drop(&mut self) {
        self.stop.store(true, Ordering::Relaxed);
        if let Some(t) = self.thread.take() {
            let _ = t.join();
        }
    }
}

/// The real upstream: HTTPS to the pinned tailnet address.
#[cfg(feature = "relay")]
pub struct HttpsForward {
    agent: ureq::Agent,
    url: String,
    token: String,
    host: String,
    port: u16,
    allow: Vec<IpAddr>,
    connect: Duration,
}

#[cfg(feature = "relay")]
impl HttpsForward {
    pub fn new(cfg: &Config, token: String, limits: &Limits) -> Result<HttpsForward, String> {
        if token.trim().is_empty() {
            return Err(format!("relay: the {CREDENTIAL} token is empty"));
        }
        let allow = cfg.allow.clone();
        let port = cfg.upstream.port;
        // Resolve on every new connection and pin; ureq checks the
        // certificate against the URL's host name.
        let resolver = move |netloc: &str| -> io::Result<Vec<SocketAddr>> {
            use std::net::ToSocketAddrs;
            let resolved: Vec<SocketAddr> = netloc.to_socket_addrs()?.collect();
            pin(&resolved, &allow)
                .map(|a| vec![SocketAddr::new(a.ip(), port)])
                .map_err(|e| io::Error::new(io::ErrorKind::PermissionDenied, e))
        };
        let agent = ureq::AgentBuilder::new()
            .resolver(resolver)
            .https_only(cfg.upstream.tls)
            .redirects(0)
            .timeout_connect(limits.connect)
            .timeout_read(limits.read)
            .timeout_write(limits.read)
            .timeout(limits.total)
            .build();
        Ok(HttpsForward {
            agent,
            url: cfg.upstream.url(),
            token,
            host: cfg.upstream.host.clone(),
            port: cfg.upstream.port,
            allow: cfg.allow.clone(),
            connect: limits.connect,
        })
    }
}

#[cfg(feature = "relay")]
impl Forward for HttpsForward {
    fn forward(&self, body: &[u8]) -> Result<Reply, String> {
        let req = self
            .agent
            .post(&self.url)
            .set("Content-Type", "application/json")
            .set("Accept", "text/event-stream")
            .set("Authorization", &format!("Bearer {}", self.token));
        let resp = match req.send_bytes(body) {
            Ok(r) => r,
            Err(ureq::Error::Status(_, r)) => r,
            Err(ureq::Error::Transport(t)) => {
                // The transport error never carries the token; keep it short.
                return Err(format!("relay: could not reach Juno's bridge: {}", t.kind()));
            }
        };
        Ok(Reply {
            status: resp.status(),
            content_type: resp.content_type().to_string(),
            body: Box::new(resp.into_reader()),
        })
    }

    fn probe(&self) -> Result<(), String> {
        use std::net::ToSocketAddrs;
        let resolved: Vec<SocketAddr> = (self.host.as_str(), self.port)
            .to_socket_addrs()
            .map_err(|e| format!("Juno's bridge host {} did not resolve: {e} (is Tailscale on?)", self.host))?
            .collect();
        let addr = pin(&resolved, &self.allow).map_err(|e| format!("Juno's bridge address refused: {e}"))?;
        TcpStream::connect_timeout(&SocketAddr::new(addr.ip(), self.port), self.connect)
            .map(|_| ())
            .map_err(|e| format!("nothing answers at Juno's bridge {}:{} ({e}); is the bridge running?", self.host, self.port))
    }
}

/// Read a reply the way a test client would: status line, then the body.
pub fn read_status_and_body(stream: TcpStream) -> io::Result<(u16, String)> {
    let mut r = BufReader::new(stream);
    let mut line = String::new();
    r.read_line(&mut line)?;
    let status = line.split_whitespace().nth(1).and_then(|s| s.parse().ok()).unwrap_or(0);
    let mut rest = String::new();
    r.read_to_string(&mut rest)?;
    let body = rest
        .split_once("\r\n\r\n")
        .map_or(String::new(), |(_, b)| b.to_string());
    Ok((status, body))
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::io::Cursor;
    use std::sync::Mutex;

    struct Script {
        status: u16,
        body: Vec<u8>,
        seen: Mutex<Vec<Vec<u8>>>,
    }

    impl Forward for Script {
        fn forward(&self, body: &[u8]) -> Result<Reply, String> {
            self.seen.lock().unwrap().push(body.to_vec());
            Ok(Reply {
                status: self.status,
                content_type: "text/event-stream".into(),
                body: Box::new(Cursor::new(self.body.clone())),
            })
        }
    }

    struct Down;
    impl Forward for Down {
        fn forward(&self, _: &[u8]) -> Result<Reply, String> {
            Err("relay: could not reach Juno's bridge: ConnectionFailed".into())
        }
        fn probe(&self) -> Result<(), String> {
            Err("nothing answers at Juno's bridge".into())
        }
    }

    fn health(extra: &str) -> Vec<u8> {
        format!("GET {HEALTH_PATH} HTTP/1.1\r\nHost: 127.0.0.1:8790\r\n{extra}\r\n").into_bytes()
    }

    #[test]
    fn health_says_up_when_the_bridge_answers() {
        let s = script();
        let (log, out) = run(&s, health(""), &Limits::default());
        assert!(out.starts_with("HTTP/1.1 200 OK\r\n"), "{out}");
        assert!(out.contains("\"relay\":\"up\"") && out.contains("\"bridge\":\"up\""), "{out}");
        assert_eq!(log.status, 200);
        assert!(s.seen.lock().unwrap().is_empty(), "health must not call the model");
    }

    #[test]
    fn health_says_which_part_is_down() {
        let (log, out) = run(&Down, health(""), &Limits::default());
        assert!(out.starts_with("HTTP/1.1 503 Service Unavailable\r\n"), "{out}");
        assert!(out.contains("\"bridge\":\"down\""), "{out}");
        assert!(out.contains("nothing answers at Juno's bridge"), "{out}");
        assert_eq!(log.status, 503);
    }

    #[test]
    fn health_refuses_web_pages_and_odd_hosts() {
        let (log, _) = run(&script(), health("Origin: http://evil.example\r\n"), &Limits::default());
        assert_eq!(log.status, 403);
        let raw = format!("GET {HEALTH_PATH} HTTP/1.1\r\nHost: evil.example\r\n\r\n").into_bytes();
        let (log, _) = run(&script(), raw, &Limits::default());
        assert_eq!(log.status, 403);
    }

    #[test]
    fn a_model_call_with_the_bridge_down_says_so() {
        let (log, out) = run(&Down, request("", "{}"), &Limits::default());
        assert_eq!(log.status, 502);
        assert!(out.contains("could not reach Juno's bridge"), "{out}");
    }

    fn sse() -> Vec<u8> {
        b"data: {\"choices\":[{\"delta\":{\"content\":\"open \\\"Calculator\\\"\\n\"}}]}\n\ndata: [DONE]\n\n".to_vec()
    }

    fn request(extra: &str, body: &str) -> Vec<u8> {
        format!(
            "POST {PATH} HTTP/1.1\r\nHost: 127.0.0.1:8790\r\nContent-Type: application/json\r\nAuthorization: Bearer brain-key\r\n{extra}Content-Length: {}\r\n\r\n{body}",
            body.len()
        )
        .into_bytes()
    }

    struct Conn {
        input: Cursor<Vec<u8>>,
        output: Vec<u8>,
    }
    impl Read for Conn {
        fn read(&mut self, b: &mut [u8]) -> io::Result<usize> {
            self.input.read(b)
        }
    }
    impl Write for Conn {
        fn write(&mut self, b: &[u8]) -> io::Result<usize> {
            self.output.write(b)
        }
        fn flush(&mut self) -> io::Result<()> {
            Ok(())
        }
    }

    fn run(fwd: &dyn Forward, raw: Vec<u8>, limits: &Limits) -> (LogLine, String) {
        let mut c = Conn {
            input: Cursor::new(raw),
            output: Vec::new(),
        };
        let log = handle(&mut c, fwd, limits);
        (log, String::from_utf8_lossy(&c.output).to_string())
    }

    fn script() -> Script {
        Script {
            status: 200,
            body: sse(),
            seen: Mutex::new(Vec::new()),
        }
    }

    #[test]
    fn forwards_the_body_and_streams_the_reply_back() {
        let s = script();
        let (log, out) = run(&s, request("", "{\"model\":\"juno\"}"), &Limits::default());
        assert!(out.starts_with("HTTP/1.1 200 OK\r\n"), "{out}");
        assert!(out.contains("text/event-stream"));
        assert!(out.ends_with("data: [DONE]\n\n"));
        assert_eq!(s.seen.lock().unwrap()[0], b"{\"model\":\"juno\"}");
        assert_eq!((log.status, log.up, log.down), (200, 16, sse().len()));
    }

    #[test]
    fn accepts_the_request_the_brains_httpx_client_sends() {
        // Captured from Freefall's OpenAI-compatible provider (httpx) pointed at
        // a local port, with no key set.
        let body = r#"{"model":"juno","messages":[{"role":"user","content":"open Calculator"}],"stream":true}"#;
        let raw = format!(
            "POST /v1/chat/completions HTTP/1.1\r\nHost: 127.0.0.1:8790\r\nAccept: */*\r\nAccept-Encoding: gzip, deflate\r\nConnection: keep-alive\r\nuser-agent: freefall/0.1\r\ncontent-type: application/json\r\nContent-Length: {}\r\n\r\n{body}",
            body.len()
        );
        let s = script();
        let (log, _) = run(&s, raw.into_bytes(), &Limits::default());
        assert_eq!(log.status, 200);
        assert_eq!(s.seen.lock().unwrap()[0], body.as_bytes());
    }

    #[test]
    fn the_brains_authorization_never_goes_upstream() {
        // Only the body is forwarded; HttpsForward sets its own header.
        let s = script();
        run(&s, request("", "{}"), &Limits::default());
        let seen = s.seen.lock().unwrap();
        assert!(!String::from_utf8_lossy(&seen[0]).contains("brain-key"));
    }

    #[test]
    fn refuses_what_is_not_a_model_call_from_the_brain() {
        let s = script();
        let l = Limits::default();
        let cases: Vec<(Vec<u8>, u16)> = vec![
            (b"GET /v1/chat/completions HTTP/1.1\r\nHost: 127.0.0.1\r\n\r\n".to_vec(), 405),
            (b"POST /v1/models HTTP/1.1\r\nHost: 127.0.0.1\r\nContent-Length: 0\r\n\r\n".to_vec(), 404),
            (request("Origin: https://evil.example\r\n", "{}"), 403),
            (
                format!("POST {PATH} HTTP/1.1\r\nHost: evil.example\r\nContent-Type: application/json\r\nContent-Length: 2\r\n\r\n{{}}").into_bytes(),
                403,
            ),
            (
                format!("POST {PATH} HTTP/1.1\r\nHost: 127.0.0.1\r\nContent-Type: text/plain\r\nContent-Length: 2\r\n\r\n{{}}").into_bytes(),
                415,
            ),
            (
                format!("POST {PATH} HTTP/1.1\r\nHost: 127.0.0.1\r\nContent-Type: application/json\r\nTransfer-Encoding: chunked\r\n\r\n").into_bytes(),
                411,
            ),
        ];
        for (raw, want) in cases {
            let (log, out) = run(&s, raw, &l);
            assert_eq!(log.status, want, "{out}");
            assert!(out.contains("\"error\""));
        }
        assert!(s.seen.lock().unwrap().is_empty(), "a refused request went upstream");
    }

    #[test]
    fn caps_request_and_reply_sizes() {
        let l = Limits {
            max_request: 10,
            max_reply: 40,
            ..Limits::default()
        };
        let s = script();
        let (log, _) = run(&s, request("", "{\"x\":\"0123456789\"}"), &l);
        assert_eq!(log.status, 413);
        assert!(s.seen.lock().unwrap().is_empty());

        let big = Script {
            status: 200,
            body: vec![b'a'; 100_000],
            seen: Mutex::new(Vec::new()),
        };
        let l = Limits {
            max_reply: 16 * 1024,
            ..Limits::default()
        };
        let (log, out) = run(&big, request("", "{}"), &l);
        assert!(log.down <= 16 * 1024);
        assert!(out.contains("cut off"));
    }

    #[test]
    fn an_unreachable_bridge_is_a_502_the_brain_can_read() {
        let (log, out) = run(&Down, request("", "{}"), &Limits::default());
        assert_eq!(log.status, 502);
        assert!(out.contains("could not reach Juno"), "{out}");
    }

    #[test]
    fn upstream_errors_pass_through_with_their_status() {
        let s = Script {
            status: 401,
            body: b"{\"error\":{\"message\":\"bad token\"}}".to_vec(),
            seen: Mutex::new(Vec::new()),
        };
        let (log, out) = run(&s, request("", "{}"), &Limits::default());
        assert_eq!(log.status, 401);
        assert!(out.contains("bad token"));
    }

    #[test]
    fn upstream_urls_must_be_plain_https() {
        let u = Upstream::parse("https://Muse.tailexample.ts.net/v1/").unwrap();
        assert_eq!(
            (u.host.as_str(), u.port, u.base_path.as_str()),
            ("muse.tailexample.ts.net", 443, "/v1")
        );
        assert_eq!(u.url(), "https://muse.tailexample.ts.net:443/v1/chat/completions");
        assert_eq!(Upstream::parse("https://100.64.0.1:8443").unwrap().port, 8443);
        let local = Upstream::parse("http://127.0.0.1:8791/v1").unwrap();
        assert!(!local.tls);
        assert_eq!(local.url(), "http://127.0.0.1:8791/v1/chat/completions");
        assert!(Upstream::parse("http://[::1]:8791/v1").is_ok());
        assert!(u.tls);
        for bad in [
            "http://muse.ts.net/v1",
            "http://100.64.0.1:8791/v1",
            "http://127.0.0.1/v1",
            "http://localhost.evil.example:8791/v1",
            "https://user:pw@muse.ts.net/v1",
            "https://muse.ts.net/v1?x=1",
            "https:///v1",
            "ftp://x",
        ] {
            assert!(Upstream::parse(bad).is_err(), "{bad} accepted");
        }
    }

    #[test]
    fn config_needs_an_upstream_and_a_tailnet_allowlist() {
        let c = Config::parse(
            "# Juno's bridge\nupstream = \"https://muse.tailexample.ts.net/v1\"\nallow = [\"100.64.0.1\", \"fd7a:115c:a1e0::1\"]\n",
        )
        .unwrap();
        assert_eq!(c.allow.len(), 2);
        assert!(Config::parse("upstream = \"https://a.ts.net\"").is_err());
        assert!(Config::parse("upstream = \"https://a.ts.net\"\nallow = []").is_err());
        assert!(Config::parse("upstream = \"https://a.ts.net\"\nallow = [\"8.8.8.8\"]").is_err());
        assert!(
            Config::parse("upstream = \"https://a.ts.net\"\nallow = [\"100.1.2.3\"]").is_err(),
            "100.1 is not CGNAT"
        );
        assert!(Config::parse("upstream = \"https://a.ts.net\"\nallow = [\"100.64.0.1\"]\ntoken = \"x\"").is_err());
    }

    #[test]
    fn plain_http_stays_on_this_machine() {
        let c = Config::parse("upstream = \"http://127.0.0.1:8791/v1\"\nallow = [\"127.0.0.1\"]\n").unwrap();
        assert!(!c.upstream.tls);
        // http upstream with a tailnet address, or https with loopback: refused.
        assert!(Config::parse("upstream = \"http://127.0.0.1:8791/v1\"\nallow = [\"100.64.0.1\"]").is_err());
        assert!(Config::parse("upstream = \"https://a.ts.net\"\nallow = [\"127.0.0.1\"]").is_err());
        let lo: SocketAddr = "127.0.0.1:8791".parse().unwrap();
        let lan: SocketAddr = "192.168.1.5:8791".parse().unwrap();
        assert_eq!(pin(&[lo], &c.allow).unwrap(), lo);
        assert!(pin(&[lo, lan], &c.allow).is_err());
    }

    #[test]
    fn pinning_refuses_any_address_off_the_list() {
        let allow: Vec<IpAddr> = vec!["100.64.0.1".parse().unwrap()];
        let ok: SocketAddr = "100.64.0.1:443".parse().unwrap();
        let other: SocketAddr = "100.80.219.1:443".parse().unwrap();
        let public: SocketAddr = "93.184.216.34:443".parse().unwrap();
        assert_eq!(pin(&[ok], &allow).unwrap(), ok);
        assert!(pin(&[ok, other], &allow).is_err(), "a mixed answer must be refused");
        assert!(
            pin(&[public], &[public.ip()]).is_err(),
            "outside the tailnet even if listed"
        );
        assert!(pin(&[], &allow).is_err());
    }

    #[test]
    fn tokens_decode_from_cmdkey_or_utf8() {
        let utf16: Vec<u8> = "abc-123".encode_utf16().flat_map(|u| u.to_le_bytes()).collect();
        assert_eq!(decode_token(&utf16).unwrap(), "abc-123");
        assert_eq!(decode_token(b" xyz.789\n").unwrap(), "xyz.789");
        assert!(decode_token(b"").is_err());
        assert!(decode_token(b"has space").is_err());
        assert!(decode_token(&[0xff, 0xfe, 0x00]).is_err());
    }

    #[test]
    fn log_lines_hold_sizes_and_times_only() {
        let l = LogLine {
            status: 200,
            up: 123,
            down: 45,
            ms: 678,
        };
        assert_eq!(l.render(1_700_000_000), "t=1700000000 status=200 up=123 down=45 ms=678");
    }

    #[test]
    fn serves_over_a_real_loopback_socket_and_stops_on_drop() {
        let listener = bind(0).unwrap();
        let port = listener.local_addr().unwrap().port();
        let lines = Arc::new(Mutex::new(Vec::new()));
        let l2 = lines.clone();
        let guard = RelayGuard::start(listener, Arc::new(script()), Limits::default(), move |l| {
            l2.lock().unwrap().push(l)
        });
        let mut s = TcpStream::connect(("127.0.0.1", port)).unwrap();
        s.write_all(&request("", "{}")).unwrap();
        let (status, body) = read_status_and_body(s).unwrap();
        assert_eq!(status, 200);
        assert!(body.contains("[DONE]"));
        drop(guard);
        assert_eq!(lines.lock().unwrap().len(), 1);
        assert!(
            TcpStream::connect(("127.0.0.1", port)).is_err(),
            "still listening after drop"
        );
    }
}
