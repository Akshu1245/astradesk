use super::*;
use crate::reference as orig;

/// Small deterministic PRNG (xorshift), so tests need no crates.
pub struct Rng(u64);
impl Rng {
    pub fn new(seed: u64) -> Rng {
        Rng(seed | 1)
    }
    pub fn next(&mut self) -> u64 {
        self.0 ^= self.0 << 13;
        self.0 ^= self.0 >> 7;
        self.0 ^= self.0 << 17;
        self.0
    }
    pub fn below(&mut self, n: u64) -> u64 {
        self.next() % n.max(1)
    }
}

fn padded(rng: &mut Rng, w: u32, h: u32, pad: usize) -> (Vec<u8>, usize) {
    let pitch = w as usize * 4 + pad;
    let mut v = vec![0u8; pitch * h as usize];
    for b in v.iter_mut() {
        *b = rng.next() as u8;
    }
    (v, pitch)
}

/// Freefall's full-screen path, verbatim functions.
fn freefall(data: &[u8], w: u32, h: u32, pitch: usize, origin: [f64; 2], region: [f64; 4], max_w: u32) -> Bgr24 {
    let img = orig::Bgra::from_rows(w, h, pitch, data).unwrap();
    let img = orig::crop(&img, origin, region).unwrap();
    let img = orig::downscale(img, max_w);
    let (stride, data) = orig::to_bgr24(&img);
    Bgr24 {
        width: img.width,
        height: img.height,
        stride,
        data,
    }
}

#[test]
fn identical_to_freefall_on_random_frames_and_crops() {
    let mut rng = Rng::new(7);
    for case in 0..300 {
        let w = 1 + rng.below(300) as u32;
        let h = 1 + rng.below(200) as u32;
        let pad = (rng.below(3) * 16) as usize;
        let (data, pitch) = padded(&mut rng, w, h, pad);
        let origin = [rng.below(50) as f64 - 25.0, rng.below(50) as f64 - 25.0];
        let rx = origin[0] + rng.below(w as u64) as f64 + if case % 3 == 0 { 0.37 } else { 0.0 };
        let ry = origin[1] + rng.below(h as u64) as f64;
        let region = [rx, ry, 1.0 + rng.below(w as u64) as f64, 1.0 + rng.below(h as u64) as f64];
        let Some(rect) = crop_rect(origin, region, w, h) else { continue };
        let max_w = 1 + rng.below(320) as u32;
        let want = freefall(&data, w, h, pitch, origin, region, max_w);
        let rows = Rows::new(&data, w, h, pitch).unwrap();
        for threads in [1, 3] {
            let got = shrink_bgr24(rows, rect, max_w, threads).unwrap();
            assert_eq!(got, want, "case {case} {w}x{h} rect {rect:?} max {max_w} threads {threads}");
        }
    }
}

#[test]
fn identical_at_real_screen_sizes() {
    let mut rng = Rng::new(99);
    for (w, h) in [(1920u32, 1080u32), (2560, 1440), (3840, 2160)] {
        let (data, pitch) = padded(&mut rng, w, h, 64);
        let region = [0.0, 0.0, w as f64, h as f64];
        let want = freefall(&data, w, h, pitch, [0.0, 0.0], region, 1920);
        let rows = Rows::new(&data, w, h, pitch).unwrap();
        let got = shrink_bgr24(rows, [0, 0, w, h], 1920, 4).unwrap();
        assert_eq!(got, want, "{w}x{h}");
    }
}

#[test]
fn short_readback_and_bad_rect_are_refused() {
    let data = vec![0u8; 15];
    assert!(Rows::new(&data, 2, 2, 8).is_err());
    let data = vec![0u8; 16];
    let rows = Rows::new(&data, 2, 2, 8).unwrap();
    assert!(shrink_bgr24(rows, [1, 0, 2, 2], 10, 1).is_err());
    assert!(shrink_bgr24(rows, [0, 0, 0, 2], 10, 1).is_err());
}

#[test]
fn fit_width_keeps_longest_edge() {
    assert_eq!(fit_width(3840, 2160, 1280), 1280);
    assert_eq!(fit_width(1080, 1920, 1280), 720); // portrait monitor
    assert_eq!(fit_width(1024, 768, 1280), 1024);
}

fn solid(w: u32, h: u32, v: u8) -> Bgr24 {
    let stride = (w * 3).div_ceil(4) * 4;
    Bgr24 {
        width: w,
        height: h,
        stride,
        data: vec![v; (stride * h) as usize],
    }
}

#[test]
fn gate_matches_macos_behaviour() {
    let mut g = FrameGate::default();
    let a = solid(1280, 720, 100);
    assert_eq!(g.feed(FrameGate::grid(&a), 1280, 720), Some([0, 0, 1280, 720])); // first frame
    assert_eq!(g.feed(FrameGate::grid(&a), 1280, 720), None); // same
    // A change below the threshold is not a change.
    assert_eq!(g.feed(FrameGate::grid(&solid(1280, 720, 105)), 1280, 720), None);
    // A small square near (640, 360) reports a small rect around it.
    let mut b = a.clone();
    for y in 355..365usize {
        for x in 635..645usize {
            let i = y * b.stride as usize + x * 3;
            b.data[i..i + 3].copy_from_slice(&[255, 255, 255]);
        }
    }
    let r = g.feed(FrameGate::grid(&b), 1280, 720).unwrap();
    assert!(r[0] <= 640 && r[1] <= 360 && r[2] <= 20 && r[3] <= 20, "{r:?}");
    // Baseline moved: the same frame again is unchanged.
    assert_eq!(g.feed(FrameGate::grid(&b), 1280, 720), None);
}

#[test]
fn pacer_sends_changes_fast_and_heartbeats_when_idle() {
    let ms = Duration::from_millis;
    let mut p = Pacer::new(4.0, ms(1000));
    assert!(p.should_look(ms(0)));
    assert_eq!(p.decide(ms(0), Some([0, 0, 10, 10])), Send::Changed([0, 0, 10, 10]));
    assert!(!p.should_look(ms(100)));
    assert!(p.should_look(ms(250)));
    assert_eq!(p.decide(ms(250), None), Send::Skip);
    assert_eq!(p.decide(ms(500), Some([1, 1, 1, 1])), Send::Changed([1, 1, 1, 1]));
    assert_eq!(p.decide(ms(1250), None), Send::Skip);
    assert_eq!(p.decide(ms(1500), None), Send::Heartbeat);
    assert_eq!(p.next_look_in(ms(1600)), ms(150));
}
