//! Frame cost: Freefall's full-screen CPU path vs framepipe, same machine.
//! cargo run --release --bin bench
use framepipe::reference as orig;
use framepipe::*;
use std::time::Instant;

fn ui_like(w: u32, h: u32, pitch: usize) -> Vec<u8> {
    // Flat panels, gradients and dense "text" noise, roughly like a desktop.
    let mut v = vec![0u8; pitch * h as usize];
    let mut s: u32 = 12345;
    for y in 0..h as usize {
        for x in 0..w as usize {
            let i = y * pitch + x * 4;
            let panel = ((x / 300) + (y / 200)) % 3;
            let base = [240u8, 230, 220][panel] as u32;
            s = s.wrapping_mul(1664525).wrapping_add(1013904223);
            let text = if (y / 18) % 3 == 1 && (x % 300) < 220 && (s >> 28) < 5 { 180 } else { 0 };
            let g = (x * 40 / w as usize) as u32;
            let val = base.saturating_sub(text + g) as u8;
            v[i..i + 4].copy_from_slice(&[val, val.saturating_sub(5), val.saturating_sub(10), 255]);
        }
    }
    v
}

fn median(mut f: impl FnMut(), runs: usize) -> f64 {
    f();
    let mut t: Vec<f64> = (0..runs)
        .map(|_| {
            let s = Instant::now();
            f();
            s.elapsed().as_secs_f64() * 1000.0
        })
        .collect();
    t.sort_by(|a, b| a.partial_cmp(b).unwrap());
    t[runs / 2]
}

fn main() {
    let threads = std::thread::available_parallelism().map(|n| n.get()).unwrap_or(1);
    println!("cores: {threads}");
    println!("| screen | Freefall (1920 wide) | framepipe 1 thread, 1920 | framepipe {threads} threads, 1920 | framepipe {threads} threads, 1280 edge | gate |");
    println!("|---|---|---|---|---|---|");
    for (w, h) in [(1920u32, 1080u32), (2560, 1440), (3840, 2160)] {
        let pitch = (w as usize * 4).div_ceil(256) * 256;
        let data = ui_like(w, h, pitch);
        let region = [0.0, 0.0, w as f64, h as f64];
        let runs = 21;
        let ff = median(
            || {
                let img = orig::Bgra::from_rows(w, h, pitch, &data).unwrap();
                let img = orig::crop(&img, [0.0, 0.0], region).unwrap();
                let img = orig::downscale(img, orig::MAX_WIDTH);
                std::hint::black_box(orig::to_bgr24(&img));
            },
            runs,
        );
        let rows = Rows::new(&data, w, h, pitch).unwrap();
        let rect = [0, 0, w, h];
        let one = median(|| { std::hint::black_box(shrink_bgr24(rows, rect, 1920, 1).unwrap()); }, runs);
        let many = median(|| { std::hint::black_box(shrink_bgr24(rows, rect, 1920, threads).unwrap()); }, runs);
        let fw = fit_width(w, h, 1280);
        let small = median(|| { std::hint::black_box(shrink_bgr24(rows, rect, fw, threads).unwrap()); }, runs);
        let out = shrink_bgr24(rows, rect, fw, threads).unwrap();
        let mut g = FrameGate::default();
        let gate = median(|| { std::hint::black_box(g.feed(FrameGate::grid(&out), out.width, out.height)); }, runs);
        println!(
            "| {w}x{h} | {ff:.1} ms | {one:.1} ms ({:.1}x) | {many:.1} ms ({:.1}x) | {small:.1} ms ({:.1}x) | {gate:.2} ms |",
            ff / one, ff / many, ff / small
        );
    }
}
