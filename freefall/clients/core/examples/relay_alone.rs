//! The `--juno` relay on its own, for an end-to-end check with no client:
//! `FREEFALL_RELAY_TOKEN=... cargo run --example relay_alone --features relay -- relay.toml 8790`
//! The real exe reads the token from Credential Manager instead.
use freefall_client_core::relay;
use std::sync::Arc;

fn main() {
    let mut a = std::env::args().skip(1);
    let file = a.next().expect("usage: relay_alone RELAY.TOML [PORT]");
    let port: u16 = a.next().map_or(relay::DEFAULT_PORT, |p| p.parse().expect("port"));
    let cfg = relay::Config::parse(&std::fs::read_to_string(file).expect("read relay.toml")).unwrap();
    let token = std::env::var("FREEFALL_RELAY_TOKEN").expect("FREEFALL_RELAY_TOKEN");
    let limits = relay::Limits::default();
    let fwd = relay::HttpsForward::new(&cfg, token, &limits).unwrap();
    use relay::Forward as _;
    println!("probe: {:?}", fwd.probe());
    let listener = relay::bind(port).unwrap();
    let _guard = relay::RelayGuard::start(listener, Arc::new(fwd), limits, |line| {
        println!("{}", line.render(0));
    });
    println!("relay up on 127.0.0.1:{port}");
    loop {
        std::thread::park();
    }
}
