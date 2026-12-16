//! The default microphone through WASAPI (shared mode), as 24 kHz mono PCM16:
//! Windows converts from the device's own format (AUTOCONVERTPCM with its
//! default-quality resampler), so no resampling happens here.
//!
//! Windows asks the user once whether desktop apps may use the microphone
//! (Settings > Privacy & security > Microphone); while that is off the
//! device delivers silence and `--listen` ends with "no speech heard".

use std::time::{Duration, Instant};

use freefall_client_core::audio::{Mic, RATE};
use windows::Win32::Media::Audio::{
    AUDCLNT_BUFFERFLAGS_SILENT, AUDCLNT_SHAREMODE_SHARED, AUDCLNT_STREAMFLAGS_AUTOCONVERTPCM,
    AUDCLNT_STREAMFLAGS_SRC_DEFAULT_QUALITY, IAudioCaptureClient, IAudioClient, IMMDeviceEnumerator,
    MMDeviceEnumerator, WAVE_FORMAT_PCM, WAVEFORMATEX, eCapture, eConsole,
};
use windows::Win32::System::Com::{CLSCTX_ALL, CoCreateInstance};

fn err(what: &'static str) -> impl Fn(windows::core::Error) -> String {
    move |e| format!("microphone: {what}: {e}")
}

pub struct WinMic {
    client: IAudioClient,
    capture: IAudioCaptureClient,
}

impl WinMic {
    /// Open and start the default capture device. Call on the thread that
    /// ran `win::init` (COM).
    pub fn open() -> Result<WinMic, String> {
        let format = WAVEFORMATEX {
            wFormatTag: WAVE_FORMAT_PCM as u16,
            nChannels: 1,
            nSamplesPerSec: RATE,
            nAvgBytesPerSec: RATE * 2,
            nBlockAlign: 2,
            wBitsPerSample: 16,
            cbSize: 0,
        };
        // SAFETY: COM calls on an initialized apartment; `format` outlives Initialize.
        unsafe {
            let devices: IMMDeviceEnumerator =
                CoCreateInstance(&MMDeviceEnumerator, None, CLSCTX_ALL).map_err(err("device list"))?;
            let device = devices
                .GetDefaultAudioEndpoint(eCapture, eConsole)
                .map_err(|_| "no microphone: Windows reports no default recording device".to_string())?;
            let client: IAudioClient = device.Activate(CLSCTX_ALL, None).map_err(err("activate"))?;
            client
                .Initialize(
                    AUDCLNT_SHAREMODE_SHARED,
                    AUDCLNT_STREAMFLAGS_AUTOCONVERTPCM | AUDCLNT_STREAMFLAGS_SRC_DEFAULT_QUALITY,
                    2_000_000, // 200 ms buffer, in 100 ns units
                    0,
                    &format,
                    None,
                )
                .map_err(err("open"))?;
            let capture: IAudioCaptureClient = client.GetService().map_err(err("capture service"))?;
            client.Start().map_err(err("start"))?;
            Ok(WinMic { client, capture })
        }
    }

    /// Everything queued now, in packets.
    fn drain(&mut self, out: &mut Vec<i16>) -> Result<(), String> {
        // SAFETY: each buffer is read only between its GetBuffer and
        // ReleaseBuffer, for the frame count Windows gave.
        unsafe {
            while self.capture.GetNextPacketSize().map_err(err("packet size"))? > 0 {
                let mut data: *mut u8 = std::ptr::null_mut();
                let (mut frames, mut flags) = (0u32, 0u32);
                self.capture
                    .GetBuffer(&mut data, &mut frames, &mut flags, None, None)
                    .map_err(err("read"))?;
                let n = frames as usize;
                if flags & AUDCLNT_BUFFERFLAGS_SILENT.0 as u32 != 0 || data.is_null() {
                    out.resize(out.len() + n, 0);
                } else {
                    out.extend_from_slice(std::slice::from_raw_parts(data as *const i16, n));
                }
                self.capture.ReleaseBuffer(frames).map_err(err("release"))?;
            }
        }
        Ok(())
    }
}

impl Mic for WinMic {
    fn read(&mut self, wait: Duration) -> Result<Vec<i16>, String> {
        let deadline = Instant::now() + wait;
        let mut out = Vec::new();
        loop {
            self.drain(&mut out)?;
            if !out.is_empty() || Instant::now() >= deadline {
                return Ok(out);
            }
            std::thread::sleep(Duration::from_millis(5));
        }
    }
}

impl Drop for WinMic {
    fn drop(&mut self) {
        // SAFETY: stopping a started client; errors are moot at exit.
        unsafe {
            let _ = self.client.Stop();
        }
    }
}
