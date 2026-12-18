//! framepipe: the CPU half of a Windows screen-frame pipeline, written to
//! replace the per-frame path in Freefall's Windows client
//! (clients/windows/src/frame.rs + win/capture.rs), std only.
//!
//! What it changes, and why:
//! - `shrink_bgr24`: one pass from the mapped D3D11 staging rows straight to
//!   the 24-bit BGR rows the WIC JPEG encoder takes. Freefall copies the full
//!   frame twice (`Bgra::from_rows`, then `crop`), box-filters it pixel by
//!   pixel, then converts BGRA to BGR24 in a fourth pass. At the same output
//!   width the result here is byte-for-byte identical (tested against a
//!   verbatim copy of Freefall's functions in `reference`).
//! - Optional row bands on several threads (output stays identical).
//! - `fit_width`: frames sized by their longest edge, like Freefall's macOS
//!   client (1280 there), not 1920 wide as on Windows.
//! - `FrameGate`: a port of the macOS client's change detector, so Windows
//!   frames carry `changed_rect` and an unchanged frame needs no JPEG at all.
//! - `Pacer`: frames on change up to `max_fps`, with a heartbeat, instead of a
//!   fixed one frame per second.

pub mod reference;

use std::time::Duration;

/// A read-only view of mapped texture rows: packed 8-bit BGRA pixels,
/// `pitch` bytes from one row start to the next (the last row may be short).
#[derive(Clone, Copy)]
pub struct Rows<'a> {
    pub data: &'a [u8],
    pub width: u32,
    pub height: u32,
    pub pitch: usize,
}

impl<'a> Rows<'a> {
    pub fn new(data: &'a [u8], width: u32, height: u32, pitch: usize) -> Result<Rows<'a>, String> {
        let row = width as usize * 4;
        if width == 0 || height == 0 || pitch < row || data.len() < pitch * (height as usize - 1) + row {
            return Err("capture: short texture readback".into());
        }
        Ok(Rows {
            data,
            width,
            height,
            pitch,
        })
    }
}

/// 24-bit BGR rows, each `stride` bytes (padded to 4), as WIC takes them.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Bgr24 {
    pub width: u32,
    pub height: u32,
    pub stride: u32,
    pub data: Vec<u8>,
}

/// The pixel rect `[x, y, w, h]` of `region` (global pixels) inside a
/// `w` x `h` source whose top-left is at global `origin`. Same rounding as
/// Freefall's `crop` (floor the start, ceil the end, clamp to the source).
pub fn crop_rect(origin: [f64; 2], region: [f64; 4], w: u32, h: u32) -> Option<[u32; 4]> {
    let r = [region[0] - origin[0], region[1] - origin[1], region[2], region[3]];
    let x0 = r[0].floor().max(0.0) as i64;
    let y0 = r[1].floor().max(0.0) as i64;
    let x1 = ((r[0] + r[2]).ceil() as i64).min(w as i64);
    let y1 = ((r[1] + r[3]).ceil() as i64).min(h as i64);
    (x1 > x0 && y1 > y0).then_some([x0 as u32, y0 as u32, (x1 - x0) as u32, (y1 - y0) as u32])
}

/// The output width that keeps the longest edge of a `w` x `h` image at
/// most `max_edge` (never wider than `w`).
pub fn fit_width(w: u32, h: u32, max_edge: u32) -> u32 {
    if w.max(h) <= max_edge {
        return w;
    }
    if w >= h {
        max_edge
    } else {
        ((w as u64 * max_edge as u64) / h as u64).max(1) as u32
    }
}

/// Crop `src` to `rect`, box-filter it down to at most `max_width` wide
/// (keeping the aspect), and write BGR24 rows, in one pass over the source.
/// `threads` splits the output rows into bands (1 = this thread only).
///
/// Byte-identical to Freefall's `to_bgr24(&downscale(crop(from_rows(..)), max_width))`.
pub fn shrink_bgr24(src: Rows, rect: [u32; 4], max_width: u32, threads: usize) -> Result<Bgr24, String> {
    let [cx, cy, cw, ch] = rect;
    if cw == 0 || ch == 0 || cx + cw > src.width || cy + ch > src.height {
        return Err("capture: region outside the display".into());
    }
    let (w, h) = if cw <= max_width {
        (cw, ch)
    } else {
        let w = max_width.max(1);
        (w, ((ch as u64 * w as u64) / cw as u64).max(1) as u32)
    };
    let stride = (w as usize * 3).div_ceil(4) * 4;
    let mut data = vec![0u8; stride * h as usize];
    // Source columns of each output column (identical to Freefall's spans).
    let spans: Vec<(u32, u32)> = (0..w as u64)
        .map(|x| {
            let x0 = x * cw as u64 / w as u64;
            let x1 = ((x + 1) * cw as u64 / w as u64).max(x0 + 1);
            (x0 as u32, x1 as u32)
        })
        .collect();
    let threads = threads.clamp(1, h as usize);
    let band = (h as usize).div_ceil(threads);
    let job = |first: usize, out: &mut [u8]| {
        let mut colsum = vec![0u32; cw as usize * 3];
        for (i, dst) in out.chunks_exact_mut(stride).enumerate() {
            let y = (first + i) as u64;
            if w == cw {
                // No scaling: copy the three colour bytes of each pixel.
                let s = (cy as usize + y as usize) * src.pitch + cx as usize * 4;
                let row = &src.data[s..s + cw as usize * 4];
                for (d, p) in dst[..w as usize * 3].chunks_exact_mut(3).zip(row.chunks_exact(4)) {
                    d.copy_from_slice(&p[..3]);
                }
                continue;
            }
            let y0 = y * ch as u64 / h as u64;
            let y1 = ((y + 1) * ch as u64 / h as u64).max(y0 + 1);
            colsum.iter_mut().for_each(|v| *v = 0);
            for sy in y0..y1 {
                let s = (cy as usize + sy as usize) * src.pitch + cx as usize * 4;
                let row = &src.data[s..s + cw as usize * 4];
                for (acc, p) in colsum.chunks_exact_mut(3).zip(row.chunks_exact(4)) {
                    acc[0] += p[0] as u32;
                    acc[1] += p[1] as u32;
                    acc[2] += p[2] as u32;
                }
            }
            let rows = (y1 - y0) as u32;
            for (d, &(x0, x1)) in dst[..w as usize * 3].chunks_exact_mut(3).zip(&spans) {
                let mut a = [0u32; 3];
                for c in colsum[x0 as usize * 3..x1 as usize * 3].chunks_exact(3) {
                    a[0] += c[0];
                    a[1] += c[1];
                    a[2] += c[2];
                }
                let n = rows * (x1 - x0);
                d[0] = (a[0] / n) as u8;
                d[1] = (a[1] / n) as u8;
                d[2] = (a[2] / n) as u8;
            }
        }
    };
    if threads == 1 {
        job(0, &mut data);
    } else {
        std::thread::scope(|s| {
            for (k, out) in data.chunks_mut(band * stride).enumerate() {
                let job = &job;
                s.spawn(move || job(k * band, out));
            }
        });
    }
    Ok(Bgr24 {
        width: w,
        height: h,
        stride: stride as u32,
        data,
    })
}

/// Port of Freefall's macOS `FrameGate` (app/Sources/FreefallClient/FrameGate.swift):
/// a 256 x 160 luma sample grid; a frame counts as changed when any point
/// moves by more than `threshold`. Returns the changed rect in frame pixels.
pub struct FrameGate {
    pub threshold: i32,
    last: Option<Vec<u8>>,
}

impl Default for FrameGate {
    fn default() -> Self {
        FrameGate {
            threshold: 6,
            last: None,
        }
    }
}

impl FrameGate {
    pub const COLS: usize = 256;
    pub const ROWS: usize = 160;

    /// Sample the grid from BGR24 rows (luma weights as on macOS).
    pub fn grid(img: &Bgr24) -> Vec<u8> {
        let (w, h) = (img.width as usize, img.height as usize);
        let xs: Vec<usize> = (0..Self::COLS)
            .map(|c| ((c * w + w / 2) / Self::COLS).min(w - 1) * 3)
            .collect();
        let mut out = vec![0u8; Self::COLS * Self::ROWS];
        for r in 0..Self::ROWS {
            let y = ((r * h + h / 2) / Self::ROWS).min(h - 1);
            let row = &img.data[y * img.stride as usize..];
            for (c, &o) in xs.iter().enumerate() {
                let v = (row[o] as u32 * 29 + row[o + 1] as u32 * 150 + row[o + 2] as u32 * 77) >> 8;
                out[r * Self::COLS + c] = v as u8;
            }
        }
        out
    }

    /// None when unchanged, else `[x, y, w, h]` of what changed. The first
    /// frame (or one of a new size) counts as fully changed. The baseline
    /// only moves when a change is reported, so small changes accumulate.
    pub fn feed(&mut self, grid: Vec<u8>, width: u32, height: u32) -> Option<[i32; 4]> {
        let Some(prev) = self.last.as_ref().filter(|p| p.len() == grid.len()) else {
            self.last = Some(grid);
            return Some([0, 0, width as i32, height as i32]);
        };
        let (mut c0, mut r0, mut c1, mut r1) = (usize::MAX, usize::MAX, 0usize, 0usize);
        let mut any = false;
        for (i, (&a, &b)) in grid.iter().zip(prev).enumerate() {
            if (a as i32 - b as i32).abs() > self.threshold {
                let (r, c) = (i / Self::COLS, i % Self::COLS);
                c0 = c0.min(c);
                c1 = c1.max(c);
                r0 = r0.min(r);
                r1 = r1.max(r);
                any = true;
            }
        }
        if !any {
            return None;
        }
        self.last = Some(grid);
        let cw = width as f64 / Self::COLS as f64;
        let rh = height as f64 / Self::ROWS as f64;
        let x = (c0 as f64 * cw) as i32;
        let y = (r0 as f64 * rh) as i32;
        Some([x, y, ((c1 + 1) as f64 * cw) as i32 - x, ((r1 + 1) as f64 * rh) as i32 - y])
    }

    pub fn reset(&mut self) {
        self.last = None;
    }
}

/// When to look at the screen and when to send a frame. Pure: the caller
/// passes the time since the session started.
///
/// Freefall's Windows runner grabs, encodes and sends one frame every second
/// whatever happens. Here the client looks up to `max_fps` times a second
/// (on Windows that is a `TryGetNextFrame` that returns nothing when the
/// screen is idle), sends as soon as something changed, and otherwise sends
/// a heartbeat frame every `heartbeat`.
#[derive(Debug, Clone)]
pub struct Pacer {
    pub min_gap: Duration,
    pub heartbeat: Duration,
    last_look: Option<Duration>,
    last_sent: Option<Duration>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Send {
    /// Encode and send, with this `changed_rect`.
    Changed([i32; 4]),
    /// Nothing changed but the heartbeat is due: send, `changed_rect: []`.
    Heartbeat,
    /// Skip: no encode, no send.
    Skip,
}

impl Pacer {
    pub fn new(max_fps: f64, heartbeat: Duration) -> Pacer {
        Pacer {
            min_gap: Duration::from_secs_f64(1.0 / max_fps.max(0.1)),
            heartbeat,
            last_look: None,
            last_sent: None,
        }
    }

    /// Is it time to look at the screen?
    pub fn should_look(&self, now: Duration) -> bool {
        self.last_look.is_none_or(|t| now.saturating_sub(t) >= self.min_gap)
    }

    /// After looking: what the gate said (None = unchanged) decides.
    pub fn decide(&mut self, now: Duration, changed: Option<[i32; 4]>) -> Send {
        self.last_look = Some(now);
        let out = match changed {
            Some(r) => Send::Changed(r),
            None if self.last_sent.is_none_or(|t| now.saturating_sub(t) >= self.heartbeat) => Send::Heartbeat,
            None => Send::Skip,
        };
        if out != Send::Skip {
            self.last_sent = Some(now);
        }
        out
    }

    /// How long until the next look is due (for the session's poll timeout).
    pub fn next_look_in(&self, now: Duration) -> Duration {
        match self.last_look {
            None => Duration::ZERO,
            Some(t) => (t + self.min_gap).saturating_sub(now),
        }
    }
}

#[cfg(test)]
mod tests;
