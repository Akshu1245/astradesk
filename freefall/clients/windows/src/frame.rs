//! Captured pixels to the frame that is sent, pure: D3D11 readback rows to a
//! packed BGRA image, the full-screen crop, the Private-mode composite (only
//! the target's own window captures on black, nothing else), downscaling,
//! and the 24-bit BGR rows the JPEG encoder takes.

/// Packed 8-bit BGRA, `width * 4` bytes per row.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Bgra {
    pub width: u32,
    pub height: u32,
    pub data: Vec<u8>,
}

/// Frames wider than this are scaled down before encoding (the brain refuses
/// frames over 16 MP, and models see less detail than this anyway).
pub const MAX_WIDTH: u32 = 1920;

impl Bgra {
    pub fn black(width: u32, height: u32) -> Bgra {
        let mut data = vec![0u8; width as usize * height as usize * 4];
        for px in data.chunks_exact_mut(4) {
            px[3] = 255;
        }
        Bgra { width, height, data }
    }

    /// Rows of a mapped staging texture (`row_pitch` bytes apart, padded).
    pub fn from_rows(width: u32, height: u32, row_pitch: usize, src: &[u8]) -> Result<Bgra, String> {
        let row = width as usize * 4;
        if row_pitch < row || src.len() < row_pitch * (height as usize).saturating_sub(1) + row {
            return Err("capture: short texture readback".into());
        }
        let mut data = Vec::with_capacity(row * height as usize);
        for y in 0..height as usize {
            data.extend_from_slice(&src[y * row_pitch..y * row_pitch + row]);
        }
        Ok(Bgra { width, height, data })
    }

    fn px(&self, x: u32, y: u32) -> &[u8] {
        let i = (y as usize * self.width as usize + x as usize) * 4;
        &self.data[i..i + 4]
    }
}

fn clamp_rect(r: [f64; 4], w: u32, h: u32) -> Option<[u32; 4]> {
    let x0 = r[0].floor().max(0.0) as i64;
    let y0 = r[1].floor().max(0.0) as i64;
    let x1 = ((r[0] + r[2]).ceil() as i64).min(w as i64);
    let y1 = ((r[1] + r[3]).ceil() as i64).min(h as i64);
    (x1 > x0 && y1 > y0).then_some([x0 as u32, y0 as u32, (x1 - x0) as u32, (y1 - y0) as u32])
}

/// The part of `src` (whose top-left pixel is at global `origin`) inside
/// `region` (global pixels).
pub fn crop(src: &Bgra, origin: [f64; 2], region: [f64; 4]) -> Result<Bgra, String> {
    let local = [region[0] - origin[0], region[1] - origin[1], region[2], region[3]];
    let [x, y, w, h] = clamp_rect(local, src.width, src.height).ok_or("capture: region outside the display")?;
    let mut data = Vec::with_capacity(w as usize * h as usize * 4);
    for row in y..y + h {
        let start = (row as usize * src.width as usize + x as usize) * 4;
        data.extend_from_slice(&src.data[start..start + w as usize * 4]);
    }
    Ok(Bgra {
        width: w,
        height: h,
        data,
    })
}

/// One captured window of the target: its pixels and where they sit
/// (global pixels, top-left), and the parts of it the plan keeps.
pub struct Layer<'a> {
    pub image: &'a Bgra,
    pub origin: [f64; 2],
    pub keep: [f64; 4],
}

/// Private mode: a black frame of `region`, with each layer's own pixels
/// painted inside its `keep` rect, bottom layer first. Pixels from anything
/// but these per-window captures never enter it.
pub fn composite(region: [f64; 4], layers: &[Layer]) -> Bgra {
    let w = region[2].round().max(1.0) as u32;
    let h = region[3].round().max(1.0) as u32;
    let mut out = Bgra::black(w, h);
    for l in layers {
        let local = [l.keep[0] - region[0], l.keep[1] - region[1], l.keep[2], l.keep[3]];
        let Some([x, y, kw, kh]) = clamp_rect(local, w, h) else {
            continue;
        };
        // Find contiguous source columns, then reuse each span across rows.
        let src_x = |ox: u32| region[0] + ox as f64 - l.origin[0];
        let mut ox = x;
        while ox < x + kw {
            let gx = src_x(ox);
            if !(0.0..l.image.width as f64).contains(&gx) {
                ox += 1;
                continue;
            }
            let sx = gx as u32;
            // Usually one run. With fractional origins the global-to-window
            // calculation can repeat or skip a column at a rounding boundary.
            let limit = (x + kw - ox).min(l.image.width - sx);
            let len = (1..limit).find(|&i| src_x(ox + i) as u32 != sx + i).unwrap_or(limit);
            let bytes = len as usize * 4;
            for oy in y..y + kh {
                let gy = region[1] + oy as f64 - l.origin[1];
                if !(0.0..l.image.height as f64).contains(&gy) {
                    continue;
                }
                let s = (gy as usize * l.image.width as usize + sx as usize) * 4;
                let d = (oy as usize * w as usize + ox as usize) * 4;
                let src = &l.image.data[s..s + bytes];
                let dst = &mut out.data[d..d + bytes];
                for (to, from) in dst.chunks_exact_mut(4).zip(src.chunks_exact(4)) {
                    to[..3].copy_from_slice(&from[..3]); // keep the frame opaque
                }
            }
            ox += len;
        }
    }
    out
}

/// Scale down to at most `max_width` wide (box filter), keeping the aspect.
pub fn downscale(src: Bgra, max_width: u32) -> Bgra {
    if src.width <= max_width {
        return src;
    }
    let w = max_width;
    let h = ((src.height as u64 * w as u64) / src.width as u64).max(1) as u32;
    let mut data = vec![0u8; w as usize * h as usize * 4];
    for y in 0..h {
        let y0 = y as u64 * src.height as u64 / h as u64;
        let y1 = ((y as u64 + 1) * src.height as u64 / h as u64).max(y0 + 1);
        for x in 0..w {
            let x0 = x as u64 * src.width as u64 / w as u64;
            let x1 = ((x as u64 + 1) * src.width as u64 / w as u64).max(x0 + 1);
            let mut acc = [0u64; 4];
            for sy in y0..y1 {
                for sx in x0..x1 {
                    let p = src.px(sx as u32, sy as u32);
                    for c in 0..4 {
                        acc[c] += p[c] as u64;
                    }
                }
            }
            let n = (y1 - y0) * (x1 - x0);
            let i = (y as usize * w as usize + x as usize) * 4;
            for c in 0..4 {
                data[i + c] = (acc[c] / n) as u8;
            }
        }
    }
    Bgra {
        width: w,
        height: h,
        data,
    }
}

/// 24-bit BGR rows (GUID_WICPixelFormat24bppBGR), each padded to 4 bytes.
/// Returns the stride and the buffer.
pub fn to_bgr24(src: &Bgra) -> (u32, Vec<u8>) {
    let stride = (src.width as usize * 3).div_ceil(4) * 4;
    let mut out = vec![0u8; stride * src.height as usize];
    for y in 0..src.height as usize {
        for x in 0..src.width as usize {
            let s = (y * src.width as usize + x) * 4;
            let d = y * stride + x * 3;
            out[d..d + 3].copy_from_slice(&src.data[s..s + 3]);
        }
    }
    (stride as u32, out)
}

/// Frames are scaled so their longest edge is at most this, like the macOS
/// client's frames (`CaptureOptions.maxEdge`): fewer pixels to read back,
/// encode and upload, and fewer image tokens for the model.
pub const MAX_EDGE: u32 = 1280;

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

#[cfg(test)]
mod tests {
    use super::*;

    fn solid(w: u32, h: u32, bgr: [u8; 3]) -> Bgra {
        let mut b = Bgra::black(w, h);
        for px in b.data.chunks_exact_mut(4) {
            px[..3].copy_from_slice(&bgr);
        }
        b
    }

    #[test]
    fn readback_strips_row_padding() {
        let mut rows = vec![0u8; 2 * 16];
        rows[..8].copy_from_slice(&[1, 2, 3, 4, 5, 6, 7, 8]);
        rows[16..24].copy_from_slice(&[9, 10, 11, 12, 13, 14, 15, 16]);
        let b = Bgra::from_rows(2, 2, 16, &rows).unwrap();
        assert_eq!(b.data, (1..=16).collect::<Vec<u8>>());
        assert!(Bgra::from_rows(2, 2, 4, &rows).is_err());
        assert!(Bgra::from_rows(2, 3, 16, &rows).is_err());
    }

    #[test]
    fn crop_takes_the_region_from_a_display_with_an_origin() {
        let mut d = solid(4, 2, [0, 0, 0]);
        let (x, y, width) = (3, 1, 4);
        d.data[(y * width + x) * 4] = 77; // pixel (3, 1)
        let c = crop(&d, [-4.0, 0.0], [-1.0, 1.0, 1.0, 1.0]).unwrap();
        assert_eq!((c.width, c.height, c.data[0]), (1, 1, 77));
        assert!(crop(&d, [0.0, 0.0], [10.0, 10.0, 5.0, 5.0]).is_err());
    }

    #[test]
    fn composite_holds_only_the_target_windows_on_black() {
        let red = solid(4, 4, [0, 0, 255]);
        let blue = solid(4, 4, [255, 0, 0]);
        // Region 10x6 at (100, 100). Red window at (101, 101), blue at (104, 102) on top of it.
        let layers = [
            Layer {
                image: &red,
                origin: [101.0, 101.0],
                keep: [101.0, 101.0, 4.0, 4.0],
            },
            Layer {
                image: &blue,
                origin: [104.0, 102.0],
                keep: [104.0, 102.0, 4.0, 4.0],
            },
        ];
        let out = composite([100.0, 100.0, 10.0, 6.0], &layers);
        let at = |x: usize, y: usize| out.data[(y * 10 + x) * 4..(y * 10 + x) * 4 + 3].to_vec();
        assert_eq!((out.width, out.height), (10, 6));
        assert_eq!(at(0, 0), vec![0, 0, 0], "padding is black");
        assert_eq!(at(1, 1), vec![0, 0, 255]);
        assert_eq!(at(4, 2), vec![255, 0, 0], "upper window wins");
        assert_eq!(at(9, 0), vec![0, 0, 0]);
        // A keep rect larger than the capture: the uncaptured part stays black.
        let small = solid(1, 1, [9, 9, 9]);
        let out = composite(
            [0.0, 0.0, 3.0, 1.0],
            &[Layer {
                image: &small,
                origin: [0.0, 0.0],
                keep: [0.0, 0.0, 3.0, 1.0],
            }],
        );
        assert_eq!(&out.data[..3], &[9, 9, 9]);
        assert_eq!(&out.data[4..7], &[0, 0, 0]);
    }

    #[test]
    fn composite_keeps_lower_pixels_outside_the_upper_capture() {
        let region = [-3.0, -1.0, 5.0, 3.0];
        let lower = solid(5, 3, [9, 7, 8]);
        let mut upper = solid(3, 2, [0, 7, 8]);
        for (i, pixel) in upper.data.chunks_exact_mut(4).enumerate() {
            pixel[0] = i as u8 + 1;
            pixel[3] = 0;
        }
        // The upper window's keep rect is larger than its captured pixels.
        let layers = [
            Layer {
                image: &lower,
                origin: [-3.0, -1.0],
                keep: region,
            },
            Layer {
                image: &upper,
                origin: [-2.0, -1.0],
                keep: region,
            },
        ];
        let out = composite(region, &layers);
        let expected = [9, 1, 2, 3, 9, 9, 4, 5, 6, 9, 9, 9, 9, 9, 9];
        let pixels: Vec<_> = expected.into_iter().flat_map(|blue| [blue, 7, 8, 255]).collect();
        assert_eq!(out.data, pixels);
    }

    #[test]
    fn composite_keeps_the_pixel_mapping_at_fractional_origins() {
        let mut image = solid(7, 1, [0, 0, 0]);
        for (i, pixel) in image.data.chunks_exact_mut(4).enumerate() {
            pixel[0] = i as u8 + 1;
        }
        let layer = Layer {
            image: &image,
            origin: [0.1, 0.0],
            keep: [1.1, 0.0, 5.0, 1.0],
        };
        // At x=4, (0.1 + 4) - 0.1 rounds just below 4, repeating column 3.
        let out = composite([0.1, 0.0, 7.0, 1.0], &[layer]);
        let blue: Vec<_> = out.data.chunks_exact(4).map(|p| p[0]).collect();
        assert_eq!(blue, [0, 2, 3, 4, 4, 6, 0]);
    }

    /// The per-pixel compositor `composite` replaced: one window lookup per
    /// pixel. The column runs must give the same bytes.
    fn composite_per_pixel(region: [f64; 4], layers: &[Layer]) -> Bgra {
        let w = region[2].round().max(1.0) as u32;
        let h = region[3].round().max(1.0) as u32;
        let mut out = Bgra::black(w, h);
        for l in layers {
            let local = [l.keep[0] - region[0], l.keep[1] - region[1], l.keep[2], l.keep[3]];
            let Some([x, y, kw, kh]) = clamp_rect(local, w, h) else {
                continue;
            };
            for oy in y..y + kh {
                for ox in x..x + kw {
                    let gx = region[0] + ox as f64 - l.origin[0];
                    let gy = region[1] + oy as f64 - l.origin[1];
                    if gx < 0.0 || gy < 0.0 || gx >= l.image.width as f64 || gy >= l.image.height as f64 {
                        continue;
                    }
                    let src = l.image.px(gx as u32, gy as u32);
                    let i = (oy as usize * w as usize + ox as usize) * 4;
                    out.data[i..i + 3].copy_from_slice(&src[..3]);
                }
            }
        }
        out
    }

    struct Rng(u64);

    impl Rng {
        fn next(&mut self) -> u64 {
            self.0 ^= self.0 << 13;
            self.0 ^= self.0 >> 7;
            self.0 ^= self.0 << 17;
            self.0
        }

        fn below(&mut self, n: u64) -> u64 {
            self.next() % n.max(1)
        }

        /// A whole number in [-span, span] plus a fraction. Region and
        /// origins share these fractions, so global-to-window positions land
        /// just below or above whole columns as often as they do on screen.
        fn coord(&mut self, span: u64) -> f64 {
            const FRACTIONS: [f64; 8] = [0.0, 0.0, 0.1, 0.2, 0.25, 0.3, 0.7, 0.9];
            let whole = (self.next() % (2 * span + 1)) as f64 - span as f64;
            whole + FRACTIONS[(self.next() % 8) as usize]
        }
    }

    #[test]
    fn composite_matches_the_per_pixel_mapping_on_random_layouts() {
        let mut r = Rng(0x9e37_79b9_7f4a_7c15);
        for _ in 0..2_000 {
            let region = [
                r.coord(50),
                r.coord(50),
                r.coord(30).abs() + 1.0,
                r.coord(20).abs() + 1.0,
            ];
            let images: Vec<Bgra> = (0..1 + r.next() % 3)
                .map(|_| {
                    let (w, h) = (1 + r.next() % 40, 1 + r.next() % 30);
                    let data = (0..w * h * 4).map(|_| r.next() as u8).collect();
                    Bgra {
                        width: w as u32,
                        height: h as u32,
                        data,
                    }
                })
                .collect();
            let layers: Vec<Layer> = images
                .iter()
                .map(|image| Layer {
                    image,
                    origin: [r.coord(60), r.coord(60)],
                    keep: [r.coord(60), r.coord(60), r.coord(45).abs(), r.coord(45).abs()],
                })
                .collect();
            assert_eq!(
                composite(region, &layers).data,
                composite_per_pixel(region, &layers).data,
                "region {region:?}"
            );
        }
    }

    #[test]
    fn downscale_keeps_aspect_and_averages() {
        let mut b = solid(4, 2, [0, 0, 0]);
        b.data[0] = 200; // (0,0) blue 200
        let d = downscale(b.clone(), 2);
        assert_eq!((d.width, d.height), (2, 1));
        assert_eq!(d.data[0], 50, "four pixels averaged");
        assert_eq!(downscale(b.clone(), 1920), b, "small frames untouched");
    }

    #[test]
    fn bgr24_rows_are_padded_to_four_bytes() {
        let (stride, buf) = to_bgr24(&solid(3, 2, [1, 2, 3]));
        assert_eq!(stride, 12);
        assert_eq!(&buf[..9], &[1, 2, 3, 1, 2, 3, 1, 2, 3]);
        assert_eq!(buf.len(), 24);
    }

    /// The original path: copy rows, crop, downscale, convert.
    fn original(data: &[u8], w: u32, h: u32, pitch: usize, origin: [f64; 2], region: [f64; 4], max_w: u32) -> Bgr24 {
        let img = Bgra::from_rows(w, h, pitch, data).unwrap();
        let img = downscale(crop(&img, origin, region).unwrap(), max_w);
        let (stride, data) = to_bgr24(&img);
        Bgr24 {
            width: img.width,
            height: img.height,
            stride,
            data,
        }
    }

    #[test]
    fn one_pass_shrink_is_byte_identical_to_the_original_path() {
        let mut rng = Rng(7);
        for case in 0..300 {
            let w = 1 + rng.below(300) as u32;
            let h = 1 + rng.below(200) as u32;
            let pitch = w as usize * 4 + (rng.below(3) * 16) as usize;
            let data: Vec<u8> = (0..pitch * h as usize).map(|_| rng.next() as u8).collect();
            let origin = [rng.below(50) as f64 - 25.0, rng.below(50) as f64 - 25.0];
            let frac = if case % 3 == 0 { 0.37 } else { 0.0 };
            let region = [
                origin[0] + rng.below(w as u64) as f64 + frac,
                origin[1] + rng.below(h as u64) as f64,
                1.0 + rng.below(w as u64) as f64,
                1.0 + rng.below(h as u64) as f64,
            ];
            let Some(rect) = crop_rect(origin, region, w, h) else {
                continue;
            };
            let max_w = 1 + rng.below(320) as u32;
            let want = original(&data, w, h, pitch, origin, region, max_w);
            let rows = Rows::new(&data, w, h, pitch).unwrap();
            for threads in [1, 3] {
                assert_eq!(shrink_bgr24(rows, rect, max_w, threads).unwrap(), want, "case {case}");
            }
        }
    }

    #[test]
    fn one_pass_shrink_is_identical_at_screen_sizes() {
        let mut rng = Rng(99);
        for (w, h) in [(1920u32, 1080u32), (3840, 2160)] {
            let pitch = w as usize * 4 + 64;
            let data: Vec<u8> = (0..pitch * h as usize).map(|_| rng.next() as u8).collect();
            let region = [0.0, 0.0, w as f64, h as f64];
            let want = original(&data, w, h, pitch, [0.0, 0.0], region, 1920);
            let rows = Rows::new(&data, w, h, pitch).unwrap();
            assert_eq!(shrink_bgr24(rows, [0, 0, w, h], 1920, 4).unwrap(), want);
        }
    }

    #[test]
    fn fit_width_keeps_the_longest_edge() {
        assert_eq!(fit_width(3840, 2160, MAX_EDGE), 1280);
        assert_eq!(fit_width(1080, 1920, MAX_EDGE), 720);
        assert_eq!(fit_width(1024, 768, MAX_EDGE), 1024);
    }
}
