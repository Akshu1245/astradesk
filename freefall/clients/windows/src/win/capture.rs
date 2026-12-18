//! Windows.Graphics.Capture. Full screen (the default): one capture item for
//! the chosen monitor. Private mode (opt-in): one item per top-level window of
//! the bound app instance, composited on black; no window means no frame,
//! and a failed window capture means no frame (never a fallback to the
//! monitor). D3D11 staging readback, then JPEG through WIC.
//!
//! Per frame, the full-screen path maps one reused staging texture and goes
//! from its rows to scaled 24-bit BGR in one pass (`frame::shrink_bgr24`),
//! longest edge at most `frame::MAX_EDGE`. A change gate (the macOS client's,
//! `freefall_client_core::gate`) gives each frame its `changed_rect`; an
//! unchanged screen reuses the last JPEG, and when Windows delivered no new
//! frame at all nothing is read back, scaled or encoded.
//!
//! Capture sessions stay open between frames, so Windows keeps its yellow
//! capture border around what is being shared for the whole run: the
//! system's own live indicator, next to the client's disclosure line.

use std::collections::HashMap;
use std::time::{Duration, Instant};

use freefall_client_core::backend::{Capture, Frame};
use freefall_client_core::gate::FrameGate;
use freefall_client_core::privacy::{CapturePlan, TargetBinding, WindowInfo};
use freefall_client_core::protocol::DisplayInfo;
use windows::Graphics::Capture::{Direct3D11CaptureFramePool, GraphicsCaptureItem, GraphicsCaptureSession};
use windows::Graphics::DirectX::Direct3D11::IDirect3DDevice;
use windows::Graphics::DirectX::DirectXPixelFormat;
use windows::Graphics::SizeInt32;
use windows::Win32::Foundation::{HMODULE, LPARAM, RECT};
use windows::Win32::Graphics::Direct3D::D3D_DRIVER_TYPE_HARDWARE;
use windows::Win32::Graphics::Direct3D11::{
    D3D11_CPU_ACCESS_READ, D3D11_CREATE_DEVICE_BGRA_SUPPORT, D3D11_MAP_READ, D3D11_MAPPED_SUBRESOURCE,
    D3D11_SDK_VERSION, D3D11_TEXTURE2D_DESC, D3D11_USAGE_STAGING, D3D11CreateDevice, ID3D11Device, ID3D11DeviceContext,
    ID3D11Multithread, ID3D11Texture2D,
};
use windows::Win32::Graphics::Dxgi::IDXGIDevice;
use windows::Win32::Graphics::Gdi::{EnumDisplayMonitors, GetMonitorInfoW, HDC, HMONITOR, MONITORINFO};
use windows::Win32::System::WinRT::Direct3D11::{CreateDirect3D11DeviceFromDXGIDevice, IDirect3DDxgiInterfaceAccess};
use windows::Win32::System::WinRT::Graphics::Capture::IGraphicsCaptureItemInterop;
use windows::Win32::UI::WindowsAndMessaging::MONITORINFOF_PRIMARY;
use windows::core::{BOOL, Interface};

use super::jpeg::Jpeg;
use super::probe;
use crate::frame::{self, Bgr24, Bgra, Layer, MAX_EDGE, Rows};
use crate::winlist;

const FORMAT: DirectXPixelFormat = DirectXPixelFormat::B8G8R8A8UIntNormalized;
const FIRST_FRAME_WAIT: Duration = Duration::from_secs(2);

fn err(what: &'static str) -> impl Fn(windows::core::Error) -> String {
    move |e| format!("capture: {what}: {e}")
}

struct D3d {
    device: ID3D11Device,
    context: ID3D11DeviceContext,
    winrt: IDirect3DDevice,
    /// The CPU-readable copy of the last captured texture, reused while its
    /// size and format stay the same (one allocation, not one per frame).
    staging: Option<(u32, u32, i32, ID3D11Texture2D)>,
}

impl D3d {
    fn new() -> Result<D3d, String> {
        let mut device: Option<ID3D11Device> = None;
        let mut context: Option<ID3D11DeviceContext> = None;
        // SAFETY: out pointers are valid for the call.
        unsafe {
            D3D11CreateDevice(
                None,
                D3D_DRIVER_TYPE_HARDWARE,
                HMODULE::default(),
                D3D11_CREATE_DEVICE_BGRA_SUPPORT,
                None,
                D3D11_SDK_VERSION,
                Some(&mut device),
                None,
                Some(&mut context),
            )
        }
        .map_err(err("D3D11 device"))?;
        let device = device.ok_or("capture: no D3D11 device")?;
        let context = context.ok_or("capture: no D3D11 context")?;
        // The frame pools are free-threaded: Windows uses this device from its
        // capture thread while ours copies and maps on the immediate context.
        // The immediate context is not thread-safe on its own.
        let guard: ID3D11Multithread = context.cast().map_err(err("D3D11 multithread"))?;
        // SAFETY: a valid context; the call only sets a flag.
        let _ = unsafe { guard.SetMultithreadProtected(true) };
        let dxgi: IDXGIDevice = device.cast().map_err(err("DXGI device"))?;
        // SAFETY: a valid DXGI device.
        let winrt: IDirect3DDevice = unsafe { CreateDirect3D11DeviceFromDXGIDevice(&dxgi) }
            .and_then(|i| i.cast())
            .map_err(err("WinRT device"))?;
        Ok(D3d {
            device,
            context,
            winrt,
            staging: None,
        })
    }

    /// Copy `texture` into the staging texture (made again only when its
    /// size or format changes).
    fn stage(&mut self, texture: &ID3D11Texture2D) -> Result<(), String> {
        let mut desc = D3D11_TEXTURE2D_DESC::default();
        // SAFETY: valid out pointer; the staging texture is created and
        // copied into on this thread.
        unsafe { texture.GetDesc(&mut desc) };
        let key = (desc.Width, desc.Height, desc.Format.0);
        if self.staging.as_ref().is_none_or(|(w, h, f, _)| (*w, *h, *f) != key) {
            desc.Usage = D3D11_USAGE_STAGING;
            desc.BindFlags = 0;
            desc.CPUAccessFlags = D3D11_CPU_ACCESS_READ.0 as u32;
            desc.MiscFlags = 0;
            let mut staging: Option<ID3D11Texture2D> = None;
            // SAFETY: a valid description and out pointer.
            unsafe { self.device.CreateTexture2D(&desc, None, Some(&mut staging)) }.map_err(err("staging texture"))?;
            let staging = staging.ok_or("capture: no staging texture")?;
            self.staging = Some((key.0, key.1, key.2, staging));
        }
        let (_, _, _, staging) = self.staging.as_ref().unwrap();
        // SAFETY: both textures belong to this device and have the same size and format.
        unsafe { self.context.CopyResource(staging, texture) };
        Ok(())
    }

    /// Map the staged copy and hand its rows (cut to `size`, the frame's
    /// content size) to `f`, then unmap.
    fn map<R>(&self, size: SizeInt32, f: impl FnOnce(Rows) -> Result<R, String>) -> Result<R, String> {
        let (tw, th, _, staging) = self.staging.as_ref().ok_or("capture: nothing staged")?;
        let mut mapped = D3D11_MAPPED_SUBRESOURCE::default();
        // SAFETY: the staging texture is mapped, read only while mapped, and
        // unmapped on this thread before returning.
        unsafe {
            self.context
                .Map(staging, 0, D3D11_MAP_READ, 0, Some(&mut mapped))
                .map_err(err("map"))?;
            let w = (size.Width.max(1) as u32).min(*tw);
            let h = (size.Height.max(1) as u32).min(*th);
            let pitch = mapped.RowPitch as usize;
            let row = w as usize * 4;
            // D3D11 guarantees `pitch` bytes per row except the last, which
            // may end right after its pixels: never claim more than that.
            let out = if mapped.pData.is_null() || h == 0 || row == 0 || pitch < row {
                Err("capture: short texture readback".into())
            } else {
                let len = pitch * (h as usize - 1) + row;
                let bytes = std::slice::from_raw_parts(mapped.pData as *const u8, len);
                Rows::new(bytes, w, h, pitch).and_then(f)
            };
            self.context.Unmap(staging, 0);
            out
        }
    }
}

/// One open capture: an item (monitor or window), its frame pool and session,
/// and the last frame (Windows only sends a frame when something changed).
struct Stream {
    pool: Direct3D11CaptureFramePool,
    session: GraphicsCaptureSession,
    size: SizeInt32,
    last: Option<Bgra>,
}

impl Stream {
    fn open(d3d: &D3d, item: GraphicsCaptureItem) -> Result<Stream, String> {
        let size = item.Size().map_err(err("item size"))?;
        let pool =
            Direct3D11CaptureFramePool::CreateFreeThreaded(&d3d.winrt, FORMAT, 2, size).map_err(err("frame pool"))?;
        let session = pool.CreateCaptureSession(&item).map_err(err("session"))?;
        session.StartCapture().map_err(err("start"))?;
        Ok(Stream {
            pool,
            session,
            size,
            last: None,
        })
    }

    /// Drain what Windows queued and stage the newest frame. Returns its
    /// content size, or None when Windows sent nothing new (the screen did
    /// not change): then nothing is copied.
    fn poll(&mut self, d3d: &mut D3d) -> Result<Option<SizeInt32>, String> {
        let mut newest = None;
        while let Ok(f) = self.pool.TryGetNextFrame() {
            if let Some(old) = newest.replace(f) {
                let _ = old.Close();
            }
        }
        let Some(f) = newest else { return Ok(None) };
        let content = f.ContentSize().map_err(err("content size"))?;
        let surface = f.Surface().map_err(err("surface"))?;
        let access: IDirect3DDxgiInterfaceAccess = surface.cast().map_err(err("surface access"))?;
        // SAFETY: the surface wraps a D3D11 texture on our device.
        let texture: ID3D11Texture2D = unsafe { access.GetInterface() }.map_err(err("texture"))?;
        let staged = d3d.stage(&texture);
        let _ = f.Close();
        staged?;
        if content.Width != self.size.Width || content.Height != self.size.Height {
            // The window or monitor changed size: new buffers for the next frames.
            self.pool
                .Recreate(&d3d.winrt, FORMAT, 2, content)
                .map_err(err("recreate"))?;
            self.size = content;
        }
        Ok(Some(content))
    }

    /// The first frame of a new stream: waits up to `FIRST_FRAME_WAIT`.
    fn first(&mut self, d3d: &mut D3d) -> Result<SizeInt32, String> {
        let deadline = Instant::now() + FIRST_FRAME_WAIT;
        loop {
            if let Some(size) = self.poll(d3d)? {
                return Ok(size);
            }
            if Instant::now() >= deadline {
                return Err("capture: Windows.Graphics.Capture sent no frame".into());
            }
            std::thread::sleep(Duration::from_millis(10));
        }
    }

    /// The newest frame as packed BGRA (Private mode composites these).
    /// Waits for the first frame; later, an unchanged window reuses the
    /// previous one.
    fn latest(&mut self, d3d: &mut D3d) -> Result<&Bgra, String> {
        let fresh = if self.last.is_none() {
            Some(self.first(d3d)?)
        } else {
            self.poll(d3d)?
        };
        if let Some(size) = fresh {
            self.last = Some(d3d.map(size, |r| Bgra::from_rows(r.width, r.height, r.pitch, r.data))?);
        }
        self.last
            .as_ref()
            .ok_or_else(|| "capture: Windows.Graphics.Capture sent no frame".into())
    }
}

impl Drop for Stream {
    fn drop(&mut self) {
        let _ = self.session.Close();
        let _ = self.pool.Close();
    }
}

#[derive(Clone, Copy)]
struct Monitor {
    handle: HMONITOR,
    /// `[left, top, right, bottom]`, physical pixels.
    rect: [i32; 4],
}

unsafe extern "system" fn collect_monitor(m: HMONITOR, _: HDC, _: *mut RECT, lparam: LPARAM) -> BOOL {
    // SAFETY: lparam is the &mut Vec<(HMONITOR, bool, RECT)> passed below.
    let out = unsafe { &mut *(lparam.0 as *mut Vec<(HMONITOR, bool, RECT)>) };
    let mut info = MONITORINFO {
        cbSize: size_of::<MONITORINFO>() as u32,
        ..Default::default()
    };
    // SAFETY: valid monitor handle from the enumeration and a sized struct.
    if unsafe { GetMonitorInfoW(m, &mut info) }.as_bool() {
        out.push((m, info.dwFlags & MONITORINFOF_PRIMARY != 0, info.rcMonitor));
    }
    BOOL(1)
}

/// Monitors, the primary first: display 1 is the primary monitor.
fn monitors() -> Vec<Monitor> {
    let mut found: Vec<(HMONITOR, bool, RECT)> = Vec::new();
    // SAFETY: the callback only pushes into `found`, which outlives the call.
    let _ = unsafe { EnumDisplayMonitors(None, None, Some(collect_monitor), LPARAM(&mut found as *mut _ as isize)) };
    found.sort_by_key(|(_, primary, r)| (!primary, r.left, r.top));
    found
        .into_iter()
        .map(|(handle, _, r)| Monitor {
            handle,
            rect: [r.left, r.top, r.right, r.bottom],
        })
        .collect()
}

pub struct WinCapture {
    d3d: D3d,
    jpeg: Jpeg,
    monitors: Vec<Monitor>,
    /// Open streams: monitors keyed by -(display id), windows by HWND.
    streams: HashMap<isize, Stream>,
    /// Private mode: the bound app instance. None: full screen only.
    target: Option<TargetBinding>,
    gate: FrameGate,
    /// The last frame returned, reused while nothing changes.
    last: Option<Sent>,
    /// Threads for scaling (row bands; the result does not depend on it).
    threads: usize,
}

/// The last frame returned and what it showed.
struct Sent {
    jpeg: Vec<u8>,
    width: u32,
    height: u32,
    region: [f64; 4],
    private: bool,
}

impl WinCapture {
    pub fn new(target: Option<TargetBinding>) -> Result<WinCapture, String> {
        if !GraphicsCaptureSession::IsSupported().unwrap_or(false) {
            return Err("capture: Windows.Graphics.Capture is not supported here (Windows 10 1903 or later)".into());
        }
        let monitors = monitors();
        if monitors.is_empty() {
            return Err("capture: no monitor".into());
        }
        Ok(WinCapture {
            d3d: D3d::new()?,
            jpeg: Jpeg::new()?,
            monitors,
            streams: HashMap::new(),
            target,
            gate: FrameGate::default(),
            last: None,
            threads: std::thread::available_parallelism().map_or(1, |n| n.get().min(4)),
        })
    }

    fn interop() -> Result<IGraphicsCaptureItemInterop, String> {
        windows::core::factory::<GraphicsCaptureItem, IGraphicsCaptureItemInterop>().map_err(err("interop"))
    }

    /// Full screen: the monitor's newest frame, cropped to `region` and
    /// scaled, straight from the mapped rows. When Windows delivered nothing
    /// new since the last frame of the same region, that frame again, with
    /// no readback and no encode.
    fn monitor_frame(&mut self, display: u32, region: [f64; 4]) -> Result<Frame, String> {
        let m = *self
            .monitors
            .get(display.wrapping_sub(1) as usize)
            .ok_or("capture: unknown display")?;
        let key = -(display as isize);
        let reusable = self.last.as_ref().is_some_and(|l| !l.private && l.region == region);
        if !reusable {
            // A new region (or the first frame): start the stream again so a
            // fresh frame arrives, rather than reusing older staged pixels.
            self.streams.remove(&key);
        }
        let fresh = match self.streams.get_mut(&key) {
            Some(stream) => stream.poll(&mut self.d3d)?,
            None => {
                // SAFETY: a monitor handle from EnumDisplayMonitors.
                let item: GraphicsCaptureItem =
                    unsafe { Self::interop()?.CreateForMonitor(m.handle) }.map_err(err("monitor item"))?;
                let mut stream = Stream::open(&self.d3d, item)?;
                let size = stream.first(&mut self.d3d)?;
                self.streams.insert(key, stream);
                Some(size)
            }
        };
        let Some(size) = fresh else {
            return self.again(None);
        };
        let threads = self.threads;
        let origin = [m.rect[0] as f64, m.rect[1] as f64];
        let img = self.d3d.map(size, |rows| {
            let rect = frame::crop_rect(origin, region, rows.width, rows.height)
                .ok_or("capture: region outside the display")?;
            frame::shrink_bgr24(rows, rect, frame::fit_width(rect[2], rect[3], MAX_EDGE), threads)
        })?;
        self.finish(img, region, false, None)
    }

    fn window_image(&mut self, hwnd: isize) -> Result<&Bgra, String> {
        if !self.streams.contains_key(&hwnd) {
            // SAFETY: a top-level window handle of the bound target, checked by the caller.
            let item: GraphicsCaptureItem =
                unsafe { Self::interop()?.CreateForWindow(probe::hwnd(hwnd)) }.map_err(err("window item"))?;
            self.streams.insert(hwnd, Stream::open(&self.d3d, item)?);
        }
        let d3d = &mut self.d3d;
        self.streams.get_mut(&hwnd).unwrap().latest(d3d)
    }

    /// The last frame again: nothing changed (`changed: []`).
    fn again(&self, owner: Option<TargetBinding>) -> Result<Frame, String> {
        let l = self.last.as_ref().ok_or("capture: no frame yet")?;
        Ok(Frame {
            jpeg: l.jpeg.clone(),
            width: l.width,
            height: l.height,
            owner,
            changed: Some(Vec::new()),
        })
    }

    /// Gate a scaled frame: unchanged reuses the last JPEG, changed encodes.
    fn finish(
        &mut self,
        img: Bgr24,
        region: [f64; 4],
        private: bool,
        owner: Option<TargetBinding>,
    ) -> Result<Frame, String> {
        let same_scope = self
            .last
            .as_ref()
            .is_some_and(|l| l.private == private && l.region == region);
        if !same_scope {
            self.gate.reset();
        }
        let grid = FrameGate::grid(img.width, img.height, img.stride as usize, &img.data);
        let Some(changed) = self.gate.feed(grid, img.width, img.height) else {
            return self.again(owner);
        };
        let jpeg = self.jpeg.encode(&img)?;
        self.last = Some(Sent {
            jpeg: jpeg.clone(),
            width: img.width,
            height: img.height,
            region,
            private,
        });
        Ok(Frame {
            jpeg,
            width: img.width,
            height: img.height,
            owner,
            changed: Some(changed),
        })
    }
}

fn intersect(a: [f64; 4], b: [f64; 4]) -> Option<[f64; 4]> {
    let x1 = a[0].max(b[0]);
    let y1 = a[1].max(b[1]);
    let x2 = (a[0] + a[2]).min(b[0] + b[2]);
    let y2 = (a[1] + a[3]).min(b[1] + b[3]);
    (x2 > x1 && y2 > y1).then_some([x1, y1, x2 - x1, y2 - y1])
}

impl Capture for WinCapture {
    fn displays(&self) -> Vec<DisplayInfo> {
        // Per-monitor DPI aware: points are physical pixels on Windows.
        self.monitors
            .iter()
            .enumerate()
            .map(|(i, m)| DisplayInfo {
                id: i as u32 + 1,
                width_pt: (m.rect[2] - m.rect[0]) as f64,
                height_pt: (m.rect[3] - m.rect[1]) as f64,
                scale: 1.0,
                origin: [m.rect[0] as f64, m.rect[1] as f64],
            })
            .collect()
    }

    fn display_bounds(&self, display: u32) -> Option<[f64; 4]> {
        let m = self.monitors.get(display.checked_sub(1)? as usize)?;
        Some([
            m.rect[0] as f64,
            m.rect[1] as f64,
            (m.rect[2] - m.rect[0]) as f64,
            (m.rect[3] - m.rect[1]) as f64,
        ])
    }

    fn windows(&self) -> Vec<WindowInfo> {
        probe::windows().into_iter().map(|(_, w)| w).collect()
    }

    fn tracks_changes(&self) -> bool {
        true
    }

    fn windows_front_first(&self) -> bool {
        true // EnumWindows order: probe::windows is topmost first
    }

    fn grab(&mut self, display: u32, plan: &CapturePlan) -> Result<Frame, String> {
        let Some(keep) = &plan.keep else {
            // Full screen: the monitor, cropped to the plan's region.
            return self.monitor_frame(display, plan.region);
        };
        // Private mode: only the bound instance's own windows, each from its
        // own capture item. Anything missing fails closed.
        let target = self.target.ok_or("capture: Private mode without a bound target")?;
        let windows = probe::windows();
        let order = winlist::paint_order(&windows, target);
        let mut wanted: Vec<(isize, [f64; 4], [f64; 4])> = Vec::new();
        for (hwnd, rect) in order {
            // The app the window belongs to (a Store app frame: the app, not the frame host).
            let (pid, _) = probe::owner_of(probe::hwnd(hwnd));
            if pid != target.pid || probe::start_time(pid) != Some(target.start_time) {
                return Err("capture: a window changed owner".into());
            }
            for k in keep {
                if let Some(part) = intersect(rect, *k) {
                    wanted.push((hwnd, rect, part));
                }
            }
        }
        if wanted.is_empty() {
            return Err("capture: no window of the target app on screen".into());
        }
        // Close streams of windows that are gone; the monitor streams stay.
        let live: Vec<isize> = wanted.iter().map(|(h, _, _)| *h).collect();
        self.streams.retain(|k, _| *k < 0 || live.contains(k));
        let mut images: Vec<(Bgra, [f64; 4], [f64; 4])> = Vec::new();
        for (hwnd, rect, part) in wanted {
            let img = self.window_image(hwnd)?.clone();
            // Checked again after the read: a Store frame can be handed to
            // another app between the check above and the capture. Its pixels
            // are dropped, never composited.
            let (pid, _) = probe::owner_of(probe::hwnd(hwnd));
            if pid != target.pid || probe::start_time(pid) != Some(target.start_time) {
                self.streams.remove(&hwnd);
                continue;
            }
            images.push((img, rect, part));
        }
        if images.is_empty() {
            return Err("capture: no window of the target app on screen".into());
        }
        let layers: Vec<Layer> = images
            .iter()
            .map(|(image, rect, part)| Layer {
                image,
                origin: [rect[0], rect[1]],
                keep: *part,
            })
            .collect();
        let img = frame::composite(plan.region, &layers);
        let rows = Rows::new(&img.data, img.width, img.height, img.width as usize * 4)?;
        let out = frame::shrink_bgr24(
            rows,
            [0, 0, img.width, img.height],
            frame::fit_width(img.width, img.height, MAX_EDGE),
            self.threads,
        )?;
        self.finish(out, plan.region, true, Some(target))
    }
}
