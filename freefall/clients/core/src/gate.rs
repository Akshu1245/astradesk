//! Change detection for screen frames, ported from the macOS client's
//! `FrameGate` (app/Sources/FreefallClient/FrameGate.swift): a 256 x 160
//! luma sample grid; a frame counts as changed when any point moves by more
//! than `threshold`. The changed rect goes to the brain as `changed_rect`,
//! so a caret or a counter is not taken for a new screen, and an unchanged
//! frame needs no JPEG and no upload. Pure, tested on any OS.

pub struct FrameGate {
    pub threshold: i32,
    last: Option<(Vec<u8>, u32, u32)>,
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

    /// Sample the grid from 24-bit BGR rows, `stride` bytes apart.
    pub fn grid(width: u32, height: u32, stride: usize, bgr: &[u8]) -> Vec<u8> {
        let (w, h) = (width.max(1) as usize, height.max(1) as usize);
        let xs: Vec<usize> = (0..Self::COLS)
            .map(|c| ((c * w + w / 2) / Self::COLS).min(w - 1) * 3)
            .collect();
        let mut out = vec![0u8; Self::COLS * Self::ROWS];
        for r in 0..Self::ROWS {
            let y = ((r * h + h / 2) / Self::ROWS).min(h - 1);
            let row = &bgr[y * stride..];
            for (c, &o) in xs.iter().enumerate() {
                let v = (row[o] as u32 * 29 + row[o + 1] as u32 * 150 + row[o + 2] as u32 * 77) >> 8;
                out[r * Self::COLS + c] = v as u8;
            }
        }
        out
    }

    /// None when unchanged, else `[x, y, w, h]` of what changed in a
    /// `width` x `height` frame. The first frame, or one of a new size,
    /// counts as fully changed. The baseline moves only when a change is
    /// reported, so small changes add up instead of slipping past.
    pub fn feed(&mut self, grid: Vec<u8>, width: u32, height: u32) -> Option<Vec<i64>> {
        let Some((prev, _, _)) = self
            .last
            .as_ref()
            .filter(|(p, w, h)| p.len() == grid.len() && (*w, *h) == (width, height))
        else {
            self.last = Some((grid, width, height));
            return Some(vec![0, 0, width as i64, height as i64]);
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
        self.last = Some((grid, width, height));
        let cw = width as f64 / Self::COLS as f64;
        let rh = height as f64 / Self::ROWS as f64;
        let x = (c0 as f64 * cw) as i64;
        let y = (r0 as f64 * rh) as i64;
        Some(vec![
            x,
            y,
            ((c1 + 1) as f64 * cw) as i64 - x,
            ((r1 + 1) as f64 * rh) as i64 - y,
        ])
    }

    pub fn reset(&mut self) {
        self.last = None;
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn solid(w: u32, h: u32, v: u8) -> (usize, Vec<u8>) {
        let stride = (w as usize * 3).div_ceil(4) * 4;
        (stride, vec![v; stride * h as usize])
    }

    #[test]
    fn matches_the_macos_gate() {
        let mut g = FrameGate::default();
        let (s, a) = solid(1280, 720, 100);
        let grid = |d: &[u8]| FrameGate::grid(1280, 720, s, d);
        assert_eq!(g.feed(grid(&a), 1280, 720), Some(vec![0, 0, 1280, 720]));
        assert_eq!(g.feed(grid(&a), 1280, 720), None);
        let (_, dim) = solid(1280, 720, 105); // under the threshold
        assert_eq!(g.feed(grid(&dim), 1280, 720), None);
        let mut b = a.clone();
        for y in 355..365usize {
            for x in 635..645usize {
                b[y * s + x * 3..y * s + x * 3 + 3].copy_from_slice(&[255, 255, 255]);
            }
        }
        let r = g.feed(grid(&b), 1280, 720).unwrap();
        assert!(r[0] <= 640 && r[1] <= 360 && r[2] <= 20 && r[3] <= 20, "{r:?}");
        assert_eq!(g.feed(grid(&b), 1280, 720), None, "baseline moved");
        // A new size is a new screen.
        let (s2, c) = solid(640, 360, 100);
        assert_eq!(
            g.feed(FrameGate::grid(640, 360, s2, &c), 640, 360),
            Some(vec![0, 0, 640, 360])
        );
    }
}
