//! Voice input for the headless clients: the microphone as 24 kHz mono PCM16,
//! the end of speech found on the client, then the whole utterance sent as
//! `AudioIn` media frames followed by `input.audio.end` (the brain
//! transcribes it and starts the task, as it does for the macOS app's talk keys).
//!
//! [`EnergyVad`] is a port of the brain's `audio/vad.py` (energy gate with an
//! adaptive noise floor, 500 ms hangover and the steady-noise escape), with
//! the same defaults, so the hands-free endpoint behaves the same on every client.
//!
//! A [`SpeechDetector`] (Silero through sherpa-onnx, with the `silero`
//! feature) can replace the energy test that decides whether a step is speech.
//! The same start, hangover and cap timing then applies, but fans, music and
//! steady hum no longer start an utterance.

use std::time::Duration;

/// The brain's audio rate.
pub const RATE: u32 = 24_000;
/// Samples per VAD step (20 ms).
pub const STEP: usize = RATE as usize / 50;
/// Samples per `AudioIn` media frame (40 ms, as the macOS app sends).
pub const FRAME: usize = RATE as usize / 25;

/// A microphone delivering 24 kHz mono PCM16.
pub trait Mic {
    /// Samples captured since the last call; may be empty. Waits at most `wait`.
    fn read(&mut self, wait: Duration) -> Result<Vec<i16>, String>;
}

/// Decides whether one `STEP` of 24 kHz audio is speech. Called once per
/// step, in order, so it may keep state across steps.
pub trait SpeechDetector {
    fn is_speech(&mut self, step: &[i16]) -> bool;
    /// Shown once when listening starts, e.g. "silero".
    fn name(&self) -> &'static str;
}

/// Turns speech into text on this machine while you talk (the
/// `local-voice` feature's streaming model, or a fake in tests).
pub trait Transcriber {
    /// One step of 24 kHz audio; the words so far when they changed.
    fn feed(&mut self, step: &[i16]) -> Option<String>;
    /// Ends the utterance; its final text (empty if nothing was heard).
    fn finish(&mut self) -> String;
    /// How far into the audio the first words came, in seconds.
    fn first_words_at(&self) -> Option<f64>;
    /// Decode time per second of audio.
    fn real_time_factor(&self) -> f64;
}

/// Voice input for a run: the microphone and the user's "done talking"
/// signal (Enter in the console), which ends the utterance without the
/// silence wait, like releasing the talk keys.
pub struct Listener {
    pub mic: Box<dyn Mic>,
    pub done: Box<dyn FnMut() -> bool>,
    /// None: the energy gate decides what is speech.
    pub detector: Option<Box<dyn SpeechDetector>>,
    /// Some: the words are worked out here and only text goes to the brain.
    pub transcriber: Option<Box<dyn Transcriber>>,
    /// Patch 18: Some: each pause is ended only when the sentence sounds
    /// finished (Smart Turn), else listening goes on up to
    /// [`crate::turn::MAX_EXTRA_MS`] more.
    pub turn: Option<Box<dyn crate::turn::TurnJudge>>,
    /// What the turn check did on the last request.
    pub turn_log: crate::turn::TurnLog,
}

/// Below this a detector's "speech" is ignored: digital silence or a muted mic.
pub const DETECTOR_FLOOR_DB: f64 = -70.0;

pub fn rms_dbfs(s: &[i16]) -> f64 {
    if s.is_empty() {
        return -120.0;
    }
    let acc = s.iter().map(|&x| (x as f64) * (x as f64)).sum::<f64>() / s.len() as f64;
    if acc <= 0.0 {
        return -120.0;
    }
    20.0 * (acc.sqrt() / 32768.0).log10()
}

#[derive(Debug, Clone, PartialEq)]
pub enum VadEvent {
    Start,
    /// The whole utterance, pre-roll included.
    End(Vec<i16>),
}

/// See the module doc. Feed it fixed steps (`STEP` samples).
#[derive(Debug, Clone)]
pub struct EnergyVad {
    pub rate: u32,
    pub margin_db: f64,
    pub min_db: f64,
    pub start_ms: u64,
    pub hangover_ms: u64,
    pub noise_escape_ms: u64,
    pub noise_escape_db: f64,
    pub noise_steady_db: f64,
    pub max_utterance_s: f64,
    pub noise_db: f64,
    voiced: u64,
    silent: u64,
    steady: u64,
    steady_lo: f64,
    steady_hi: f64,
    peak_db: f64,
    active: bool,
    buf: Vec<i16>,
    pre: Vec<Vec<i16>>,
}

impl Default for EnergyVad {
    fn default() -> Self {
        EnergyVad {
            rate: RATE,
            margin_db: 12.0,
            min_db: -45.0,
            start_ms: 90,
            hangover_ms: 500,
            noise_escape_ms: 750,
            noise_escape_db: 10.0,
            noise_steady_db: 6.0,
            max_utterance_s: 20.0,
            noise_db: -60.0,
            voiced: 0,
            silent: 0,
            steady: 0,
            steady_lo: 0.0,
            steady_hi: 0.0,
            peak_db: -120.0,
            active: false,
            buf: Vec::new(),
            pre: Vec::new(),
        }
    }
}

impl EnergyVad {
    pub fn active(&self) -> bool {
        self.active
    }

    pub fn feed(&mut self, pcm: &[i16]) -> Option<VadEvent> {
        self.feed_judged(pcm, None)
    }

    /// As [`feed`](Self::feed), with `speech` from a [`SpeechDetector`] in
    /// place of the energy test when it is Some.
    pub fn feed_judged(&mut self, pcm: &[i16], speech: Option<bool>) -> Option<VadEvent> {
        if pcm.is_empty() {
            return None;
        }
        let n = pcm.len() as u64;
        let rate = self.rate as u64;
        let db = rms_dbfs(pcm);
        let voiced = match speech {
            Some(s) => s && db > DETECTOR_FLOOR_DB,
            None => db > self.min_db.max(self.noise_db + self.margin_db),
        };
        if !voiced && !self.active {
            self.noise_db = 0.95 * self.noise_db + 0.05 * db;
        }
        if !self.active {
            self.pre.push(pcm.to_vec());
            if self.pre.len() > 10 {
                self.pre.remove(0);
            }
            self.voiced = if voiced { self.voiced + n } else { 0 };
            self.peak_db = if voiced { self.peak_db.max(db) } else { -120.0 };
            if self.voiced * 1000 >= self.start_ms * rate {
                self.active = true;
                self.silent = 0;
                self.steady = 0;
                self.buf = self.pre.concat();
                return Some(VadEvent::Start);
            }
            return None;
        }
        self.buf.extend_from_slice(pcm);
        if voiced {
            self.peak_db = self.peak_db.max(db);
        }
        self.silent = if voiced { 0 } else { self.silent + n };
        self.track_steady(db, voiced, n);
        let escaped = self.noise_escape_ms > 0 && self.steady * 1000 >= self.noise_escape_ms * rate;
        if escaped {
            self.noise_db = self.noise_db.max(self.steady_hi);
        }
        if self.silent * 1000 >= self.hangover_ms * rate
            || escaped
            || self.buf.len() as f64 / self.rate as f64 >= self.max_utterance_s
        {
            return self.close();
        }
        None
    }

    /// Open the utterance again after a pause that did not end it, keeping
    /// what was heard (patch 18: the sentence sounded unfinished).
    /// The last step fed was speech (only while an utterance is open).
    pub fn last_was_speech(&self) -> bool {
        self.active && self.silent == 0
    }

    pub fn resume(&mut self, heard: Vec<i16>) {
        self.active = true;
        self.silent = 0;
        self.steady = 0;
        self.buf = heard;
    }

    /// End the utterance now (the user said they are done talking).
    pub fn flush(&mut self) -> Option<VadEvent> {
        if self.active && !self.buf.is_empty() {
            return self.close();
        }
        None
    }

    fn close(&mut self) -> Option<VadEvent> {
        self.active = false;
        self.voiced = 0;
        self.peak_db = -120.0;
        self.pre.clear();
        Some(VadEvent::End(std::mem::take(&mut self.buf)))
    }

    fn track_steady(&mut self, db: f64, voiced: bool, n: u64) {
        if !voiced {
            return;
        }
        if db > self.peak_db - self.noise_escape_db {
            self.steady = 0;
            return;
        }
        let (lo, hi) = (self.steady_lo.min(db), self.steady_hi.max(db));
        if self.steady > 0 && hi - lo <= self.noise_steady_db {
            self.steady_lo = lo;
            self.steady_hi = hi;
            self.steady += n;
        } else {
            self.steady_lo = db;
            self.steady_hi = db;
            self.steady = n;
        }
    }
}

/// Listen until one utterance ends: the hangover, the user's "done", or the
/// 20 s cap. None when `budget` ran out with no speech heard. `now` is the
/// time since listening started.
pub fn record_utterance(
    l: &mut Listener,
    budget: Duration,
    now: impl Fn() -> Duration,
) -> Result<Option<Vec<i16>>, String> {
    record_utterance_with(l, budget, now, &mut |_| {})
}

/// [`record_utterance`] that also feeds `l.transcriber` every step and hands
/// each new partial text to `partial` while you are still talking.
pub fn record_utterance_with(
    l: &mut Listener,
    budget: Duration,
    now: impl Fn() -> Duration,
    partial: &mut dyn FnMut(&str),
) -> Result<Option<Vec<i16>>, String> {
    record_utterance_tuned(l, budget, now, partial, EnergyVad::default().hangover_ms)
}

/// How long a pause ends the request (patch 11): the energy gate keeps its
/// 500 ms, because a fan or a breath can sound like speech to it; a speech
/// detector (Silero) tells speech from noise, so a shorter pause is enough.
pub const END_MS_ENERGY: u64 = 500;
pub const END_MS_DETECTOR: u64 = 300;

/// The pause that ends a request for this listener when `--end-ms` is not set.
/// With Smart Turn the pause is shorter still (200 ms), because an unfinished
/// sentence does not end there.
pub fn default_end_ms(l: &Listener) -> u64 {
    if l.turn.is_some() {
        crate::turn::END_MS_TURN
    } else if l.detector.is_some() {
        END_MS_DETECTOR
    } else {
        END_MS_ENERGY
    }
}

/// [`record_utterance_with`] with the pause that ends the request, in ms.
pub fn record_utterance_tuned(
    l: &mut Listener,
    budget: Duration,
    now: impl Fn() -> Duration,
    partial: &mut dyn FnMut(&str),
    end_ms: u64,
) -> Result<Option<Vec<i16>>, String> {
    record_utterance_live(
        l,
        budget,
        now,
        &mut |w| {
            if let Some(w) = w {
                partial(w)
            }
        },
        end_ms,
    )
}

/// [`record_utterance_tuned`] that also calls `on(None)` after every mic read
/// (about every 20 ms), so the caller can run what the brain sent while the
/// user is still talking (patch 19). `on(Some(words))` is a new partial.
pub fn record_utterance_live(
    l: &mut Listener,
    budget: Duration,
    now: impl Fn() -> Duration,
    on: &mut dyn FnMut(Option<&str>),
    end_ms: u64,
) -> Result<Option<Vec<i16>>, String> {
    let mut vad = EnergyVad {
        hangover_ms: end_ms,
        ..EnergyVad::default()
    };
    let mut pending: Vec<i16> = Vec::new();
    l.turn_log = crate::turn::TurnLog::default();
    let mut first_end: Option<usize> = None;
    // After a pause that sounded unfinished: no new speech yet, so the next
    // pause is the same one going on and is not judged again.
    let mut held = false;
    loop {
        if (l.done)() {
            return Ok(match vad.flush() {
                Some(VadEvent::End(pcm)) => Some(pcm),
                _ => None,
            });
        }
        if now() >= budget && !vad.active() {
            return Ok(None);
        }
        pending.extend(l.mic.read(Duration::from_millis(20))?);
        let whole = pending.len() / STEP * STEP;
        let steps: Vec<i16> = pending.drain(..whole).collect();
        for step in steps.chunks(STEP) {
            if let Some(words) = l.transcriber.as_mut().and_then(|t| t.feed(step)) {
                on(Some(&words));
            }
            let speech = l.detector.as_mut().map(|d| d.is_speech(step));
            let event = vad.feed_judged(step, speech);
            if vad.last_was_speech() {
                held = false;
            }
            if let Some(VadEvent::End(pcm)) = event {
                match judge_pause(l, &mut first_end, &pcm, vad.max_utterance_s, held) {
                    Pause::Ends => return Ok(Some(pcm)),
                    Pause::GoesOn => {
                        vad.resume(pcm);
                        held = true;
                    }
                }
            }
        }
        on(None);
    }
}

enum Pause {
    Ends,
    GoesOn,
}

/// Patch 18: whether this pause ends the request. Without a turn judge, or
/// once [`crate::turn::MAX_EXTRA_MS`] more has been heard, or at the length
/// cap, it does. A pause that goes on with no new speech after "not
/// finished" is not judged again. Otherwise it ends only when the sentence
/// sounds finished. A failed check ends it, as before the patch.
fn judge_pause(l: &mut Listener, first_end: &mut Option<usize>, pcm: &[i16], max_s: f64, held: bool) -> Pause {
    let Some(judge) = l.turn.as_mut() else { return Pause::Ends };
    let first = *first_end.get_or_insert(pcm.len());
    let extra_ms = (pcm.len().saturating_sub(first) as u64) * 1000 / RATE as u64;
    l.turn_log.extra_ms = extra_ms;
    if extra_ms >= crate::turn::MAX_EXTRA_MS || pcm.len() as f64 / RATE as f64 >= max_s {
        return Pause::Ends;
    }
    if held {
        // Still the same pause: keep waiting for the rest of the sentence.
        return Pause::GoesOn;
    }
    let start = std::time::Instant::now();
    match judge.finished(&to_16k_clean(pcm)) {
        Ok(p) => {
            l.turn_log.checks.push((p, start.elapsed().as_millis() as u64));
            if p > crate::turn::THRESHOLD { Pause::Ends } else { Pause::GoesOn }
        }
        Err(e) => {
            l.turn_log.error = Some(e);
            Pause::Ends
        }
    }
}

/// 24 kHz PCM16 to 16 kHz f32 for a model that hears the words (Smart Turn):
/// a 48-tap windowed-sinc low-pass at 7.2 kHz before keeping 2 samples of
/// every 3, so sound above 8 kHz does not fold back into the speech band.
pub fn to_16k_clean(pcm: &[i16]) -> Vec<f32> {
    const TAPS: usize = 48;
    // Upsample by 2 to 48 kHz (zeros between samples), low-pass, keep every 3rd.
    let cutoff = 7_200.0 / 48_000.0;
    let h: Vec<f64> = (0..TAPS)
        .map(|i| {
            let m = i as f64 - (TAPS - 1) as f64 / 2.0;
            let sinc = if m == 0.0 {
                2.0 * cutoff
            } else {
                (2.0 * std::f64::consts::PI * cutoff * m).sin() / (std::f64::consts::PI * m)
            };
            let w = 0.42 - 0.5 * (2.0 * std::f64::consts::PI * i as f64 / (TAPS - 1) as f64).cos()
                + 0.08 * (4.0 * std::f64::consts::PI * i as f64 / (TAPS - 1) as f64).cos();
            2.0 * sinc * w
        })
        .collect();
    let n_up = pcm.len() * 2;
    let up = |k: isize| -> f64 {
        if k < 0 || k as usize >= n_up || k % 2 != 0 { 0.0 } else { pcm[k as usize / 2] as f64 / 32768.0 }
    };
    let delay = (TAPS - 1) as isize / 2;
    (0..n_up / 3)
        .map(|j| {
            let centre = (j * 3) as isize + delay;
            h.iter().enumerate().map(|(i, c)| c * up(centre - i as isize)).sum::<f64>() as f32
        })
        .collect()
}

/// 24 kHz PCM16 to 16 kHz f32 in [-1, 1] by linear interpolation (2 out per
/// 3 in), for detectors trained at 16 kHz. Good enough for speech detection,
/// not for transcription.
pub fn to_16k(pcm: &[i16]) -> Vec<f32> {
    let n = pcm.len() * 2 / 3;
    (0..n)
        .map(|j| {
            let pos = j as f64 * 1.5;
            let i = pos as usize;
            let frac = pos - i as f64;
            let a = pcm[i] as f64;
            let b = pcm.get(i + 1).copied().unwrap_or(pcm[i]) as f64;
            ((a + (b - a) * frac) / 32768.0) as f32
        })
        .collect()
}

/// Little-endian PCM16 media payloads of at most `FRAME` samples.
pub fn frames(pcm: &[i16]) -> Vec<Vec<u8>> {
    pcm.chunks(FRAME)
        .map(|c| c.iter().flat_map(|s| s.to_le_bytes()).collect())
        .collect()
}

#[cfg(test)]
mod tests {
    #[test]
    fn a_shorter_end_wait_ends_the_request_sooner() {
        let len = |end_ms| {
            let mut l = crate::fakes::listener();
            record_utterance_tuned(&mut l, Duration::from_secs(30), || Duration::ZERO, &mut |_| {}, end_ms)
                .unwrap()
                .unwrap()
                .len()
        };
        let (short, long) = (len(200), len(800));
        let ms = |n: usize| n * 1000 / RATE as usize;
        // The same 1 s of speech; only the pause that ends it differs.
        let diff = ms(long - short) as i64;
        assert!((diff - 600).abs() <= 60, "short {} ms, long {} ms", ms(short), ms(long));
        assert_eq!(default_end_ms(&crate::fakes::listener()), END_MS_ENERGY);
    }

    use super::*;

    #[test]
    fn the_live_loop_calls_back_after_every_mic_read() {
        let mut l = crate::fakes::listener();
        let mut ticks = 0u32;
        let heard = record_utterance_live(
            &mut l,
            Duration::from_secs(30),
            || Duration::ZERO,
            &mut |w| {
                if w.is_none() {
                    ticks += 1
                }
            },
            300,
        )
        .unwrap();
        assert!(heard.is_some());
        // About one read per 20 ms of the clip: the brain's early commands
        // run at least that often while the user talks.
        assert!(ticks >= 40, "{ticks} ticks");
    }

    fn tone(ms: usize, amp: f64) -> Vec<i16> {
        (0..RATE as usize * ms / 1000)
            .map(|i| (amp * 32767.0 * (i as f64 * 0.11).sin()) as i16)
            .collect()
    }

    fn feed_all(vad: &mut EnergyVad, s: &[i16]) -> Vec<VadEvent> {
        s.chunks(STEP).filter_map(|c| vad.feed(c)).collect()
    }

    #[test]
    fn speech_then_half_a_second_of_silence_ends_the_utterance() {
        let mut vad = EnergyVad::default();
        assert!(feed_all(&mut vad, &tone(400, 0.0)).is_empty());
        let ev = feed_all(&mut vad, &tone(800, 0.3));
        assert_eq!(ev, vec![VadEvent::Start]);
        assert!(
            feed_all(&mut vad, &tone(480, 0.0)).is_empty(),
            "480 ms of silence is not the end"
        );
        let ev = feed_all(&mut vad, &tone(40, 0.0));
        let [VadEvent::End(pcm)] = ev.as_slice() else {
            panic!("{ev:?}")
        };
        // pre-roll (10 steps before the start) + rest of the speech + 500 ms silence
        assert!(pcm.len() >= RATE as usize * 1200 / 1000, "{}", pcm.len());
        assert!(!vad.active());
    }

    #[test]
    fn a_short_click_does_not_open_an_utterance() {
        let mut vad = EnergyVad::default();
        let mut s = tone(300, 0.0);
        s.extend(tone(60, 0.5));
        s.extend(tone(600, 0.0));
        assert!(feed_all(&mut vad, &s).is_empty());
    }

    #[test]
    fn steady_hum_after_speech_closes_by_the_noise_escape() {
        let mut vad = EnergyVad::default();
        feed_all(&mut vad, &tone(200, 0.0));
        assert_eq!(feed_all(&mut vad, &tone(500, 0.5)), vec![VadEvent::Start]);
        let ev = feed_all(&mut vad, &tone(2000, 0.03));
        assert!(matches!(ev.as_slice(), [VadEvent::End(_)]), "{ev:?}");
    }

    #[test]
    fn matches_the_brains_dbfs() {
        assert_eq!(rms_dbfs(&[]), -120.0);
        assert_eq!(rms_dbfs(&[0; 10]), -120.0);
        assert!((rms_dbfs(&[32767; 10]) - 0.0).abs() < 0.01);
        assert!((rms_dbfs(&[3277; 10]) + 20.0).abs() < 0.01);
    }

    #[test]
    fn frames_are_40_ms_little_endian() {
        let f = frames(&vec![0x0102i16; FRAME + 1]);
        assert_eq!(f.len(), 2);
        assert_eq!(f[0].len(), FRAME * 2);
        assert_eq!(&f[1], &[2, 1]);
    }

    /// The same signals through the brain's `audio/vad.py` (EnergyVAD with
    /// rate 24000, 20 ms chunks) gave these events: (kind, step, samples).
    #[test]
    fn same_events_as_the_brains_vad() {
        fn run(parts: &[(usize, f64)]) -> Vec<(&'static str, usize, usize)> {
            let s: Vec<i16> = parts.iter().flat_map(|&(ms, a)| tone(ms, a)).collect();
            let mut vad = EnergyVad::default();
            let mut out = Vec::new();
            for (k, c) in s.chunks(STEP).enumerate() {
                match vad.feed(c) {
                    Some(VadEvent::Start) => out.push(("start", k, 0)),
                    Some(VadEvent::End(pcm)) => out.push(("end", k, pcm.len())),
                    None => {}
                }
            }
            out
        }
        assert_eq!(
            run(&[(400, 0.0), (800, 0.3), (520, 0.0)]),
            vec![("start", 24, 0), ("end", 84, 33600)]
        );
        assert_eq!(run(&[(300, 0.0), (60, 0.5), (600, 0.0)]), vec![]);
        assert_eq!(
            run(&[(200, 0.0), (500, 0.5), (2000, 0.03)]),
            vec![("start", 14, 0), ("end", 72, 32640)]
        );
        let mixed = [
            (100, 0.002),
            (300, 0.0),
            (20, 0.3),
            (20, 0.01),
            (700, 0.0),
            (700, 0.002),
            (20, 0.0),
            (300, 0.05),
            (20, 0.002),
            (20, 0.3),
            (300, 0.0),
            (700, 0.0),
            (40, 0.3),
            (20, 0.3),
            (700, 0.05),
            (20, 0.002),
            (20, 0.3),
            (40, 0.01),
            (300, 0.002),
            (700, 0.0),
            (700, 0.01),
            (700, 0.002),
            (20, 0.3),
            (700, 0.002),
            (100, 0.0),
            (700, 0.0),
            (700, 0.0),
            (700, 0.002),
            (300, 0.3),
            (300, 0.01),
        ];
        assert_eq!(
            run(&mixed),
            vec![
                ("start", 97, 0),
                ("end", 134, 22560),
                ("start", 164, 0),
                ("end", 226, 34560),
                ("start", 256, 0),
                ("end", 311, 31200),
                ("start", 472, 0),
            ]
        );
    }

    struct Says(bool);
    impl SpeechDetector for Says {
        fn is_speech(&mut self, _: &[i16]) -> bool {
            self.0
        }
        fn name(&self) -> &'static str {
            "fixed"
        }
    }

    fn listen_to(pcm: Vec<i16>, detector: Option<Box<dyn SpeechDetector>>) -> Option<Vec<i16>> {
        struct Script(std::collections::VecDeque<i16>);
        impl Mic for Script {
            fn read(&mut self, _: Duration) -> Result<Vec<i16>, String> {
                let mut out: Vec<i16> = self.0.drain(..STEP.min(self.0.len())).collect();
                out.resize(STEP, 0);
                Ok(out)
            }
        }
        let total = pcm.len();
        let mut l = Listener {
            turn: None,
            turn_log: Default::default(),
            transcriber: None,
            mic: Box::new(Script(pcm.into())),
            done: Box::new(|| false),
            detector,
        };
        let read = std::cell::Cell::new(0usize);
        // Time advances 20 ms per read, so the budget is the clip plus a second.
        let budget = Duration::from_millis((total / STEP * 20) as u64 + 1000);
        record_utterance(&mut l, budget, || {
            read.set(read.get() + 1);
            Duration::from_millis(read.get() as u64 * 20)
        })
        .unwrap()
    }

    #[test]
    fn a_detector_decides_what_is_speech() {
        let mut loud = tone(300, 0.0);
        loud.extend(tone(1000, 0.3));
        // The energy gate takes a loud tone for speech; a detector that says no wins.
        assert!(listen_to(loud.clone(), None).is_some());
        assert_eq!(listen_to(loud.clone(), Some(Box::new(Says(false)))), None);
        let heard = listen_to(loud, Some(Box::new(Says(true)))).expect("speech");
        assert!(heard.len() >= RATE as usize, "the whole second and the pre-roll");
        // Digital silence is not speech, whatever the detector says.
        assert_eq!(listen_to(vec![0; RATE as usize * 2], Some(Box::new(Says(true)))), None);
    }

    #[test]
    fn to_16k_keeps_two_of_every_three_samples_worth() {
        let step: Vec<i16> = (0..STEP as i16).map(|i| i * 10).collect();
        let out = to_16k(&step);
        assert_eq!(out.len(), STEP * 2 / 3);
        assert_eq!(out[0], 0.0);
        assert!((out[1] - 15.0 / 32768.0).abs() < 1e-6, "halfway between 10 and 20");
        assert!(out.iter().all(|x| (-1.0..=1.0).contains(x)));
    }

    /// With the real model: `FREEFALL_SILERO_MODEL=/path/silero_vad.onnx
    /// cargo test -p freefall-client-core --features silero -- --ignored silero`.
    /// `FREEFALL_SILERO_SPEECH` may name a 16 kHz mono WAV of speech.
    #[cfg(feature = "silero")]
    #[test]
    #[ignore = "needs FREEFALL_SILERO_MODEL"]
    fn silero_ignores_noise_the_energy_gate_takes_for_speech() {
        let model = std::env::var("FREEFALL_SILERO_MODEL").expect("FREEFALL_SILERO_MODEL");
        let silero = || -> Box<dyn SpeechDetector> {
            Box::new(crate::silero::Silero::open(std::path::Path::new(&model)).unwrap())
        };
        // Two seconds of quiet room, then three of loud white noise (a fan, a hair dryer).
        let mut x: u32 = 7;
        let mut noise = tone(2000, 0.0);
        noise.extend((0..RATE as usize * 3).map(|_| {
            x ^= x << 13;
            x ^= x >> 17;
            x ^= x << 5;
            ((x % 20001) as i32 - 10000) as i16
        }));
        assert!(
            listen_to(noise.clone(), None).is_some(),
            "energy gate: noise starts an utterance"
        );
        assert_eq!(listen_to(noise, Some(silero())), None, "silero: no speech in noise");
        let mut hum = tone(2000, 0.0);
        hum.extend(tone(3000, 0.3));
        assert_eq!(
            listen_to(hum, Some(silero())),
            None,
            "silero: no speech in a steady tone"
        );
        if let Ok(wav) = std::env::var("FREEFALL_SILERO_SPEECH") {
            let w = sherpa_onnx::Wave::read(&wav).expect("wav");
            assert_eq!(w.sample_rate(), 16_000);
            // 16 kHz to 24 kHz, linear, first 60 s.
            let s = &w.samples()[..(16_000 * 60).min(w.samples().len())];
            let up: Vec<i16> = (0..s.len() * 3 / 2)
                .map(|j| {
                    let pos = j as f64 / 1.5;
                    let i = pos as usize;
                    let b = s.get(i + 1).copied().unwrap_or(s[i]) as f64;
                    let v = s[i] as f64 + (b - s[i] as f64) * (pos - i as f64);
                    (v.clamp(-1.0, 1.0) * 32767.0) as i16
                })
                .collect();
            let heard = listen_to(up, Some(silero())).expect("silero hears the speech");
            assert!(heard.len() > RATE as usize / 2, "at least half a second of it");
        }
    }
}

#[cfg(test)]
mod turn_tests {
    //! Patch 18: a pause ends the request only when the sentence sounds finished.
    use super::*;
    use crate::turn::FakeJudge;

    struct Script(std::collections::VecDeque<i16>);
    impl Mic for Script {
        fn read(&mut self, _: Duration) -> Result<Vec<i16>, String> {
            let mut out: Vec<i16> = self.0.drain(..STEP.min(self.0.len())).collect();
            out.resize(STEP, 0);
            Ok(out)
        }
    }

    /// Alternating (speech ms, silence ms) parts after 300 ms of quiet.
    fn mic(parts: &[(usize, usize)]) -> Script {
        let n = |ms: usize| RATE as usize * ms / 1000;
        let mut s = std::collections::VecDeque::new();
        s.extend(std::iter::repeat_n(0i16, n(300)));
        for &(speech, quiet) in parts {
            s.extend((0..n(speech)).map(|i| (9000.0 * (i as f64 * 0.11).sin()) as i16));
            s.extend(std::iter::repeat_n(0i16, n(quiet)));
        }
        Script(s)
    }

    fn run(parts: &[(usize, usize)], answers: &[f32]) -> (f64, crate::turn::TurnLog, Vec<usize>) {
        let judge = std::rc::Rc::new(std::cell::RefCell::new(FakeJudge::new(answers)));
        struct Shared(std::rc::Rc<std::cell::RefCell<FakeJudge>>);
        impl crate::turn::TurnJudge for Shared {
            fn finished(&mut self, audio: &[f32]) -> Result<f32, String> {
                self.0.borrow_mut().finished(audio)
            }
            fn name(&self) -> &'static str {
                "fake-turn"
            }
        }
        let mut l = Listener {
            mic: Box::new(mic(parts)),
            done: Box::new(|| false),
            detector: None,
            transcriber: None,
            turn: Some(Box::new(Shared(judge.clone()))),
            turn_log: Default::default(),
        };
        assert_eq!(default_end_ms(&l), crate::turn::END_MS_TURN);
        let pcm = record_utterance_tuned(&mut l, Duration::from_secs(30), || Duration::ZERO, &mut |_| {}, 200)
            .unwrap()
            .unwrap();
        let heard = judge.borrow().heard.clone();
        (pcm.len() as f64 / RATE as f64, l.turn_log, heard)
    }

    #[test]
    fn a_finished_sentence_ends_at_the_first_short_pause() {
        let (secs, log, heard) = run(&[(1000, 400), (600, 2000)], &[0.95]);
        assert!(secs < 1.5, "{secs} s");
        assert_eq!((log.checks.len(), log.extra_ms), (1, 0));
        // The model hears 16 kHz: two samples for every three.
        assert_eq!(heard.len(), 1);
        assert!((heard[0] as f64 / 16_000.0 - secs).abs() < 0.01);
    }

    #[test]
    fn an_unfinished_sentence_keeps_listening_for_the_rest() {
        let (secs, log, _) = run(&[(1000, 400), (600, 2000)], &[0.1, 0.9]);
        assert!(secs > 2.0, "{secs} s: the second part was cut off");
        assert_eq!(log.checks.len(), 2);
        assert!((log.extra_ms as i64 - 1000).abs() <= 40, "{} ms more", log.extra_ms);
        assert!(log.line().contains("0.10 not finished") && log.line().contains("0.90 finished"));
    }

    #[test]
    fn listening_on_stops_after_the_extra_limit() {
        let (_, log, _) = run(&[(1000, 400), (1000, 400), (1000, 400), (1000, 3000)], &[0.1; 10]);
        // Two checks said "not finished"; the third pause was past 1.5 s more
        // and ended the request without asking.
        assert_eq!(log.checks.len(), 2);
        assert!(log.extra_ms >= crate::turn::MAX_EXTRA_MS);
    }

    #[test]
    fn an_unfinished_sentence_with_nothing_more_ends_after_the_extra_limit() {
        let (secs, log, _) = run(&[(1000, 4000)], &[0.1]);
        assert_eq!(log.checks.len(), 1);
        // Checked at each 200 ms pause: 1.5 s more, rounded up to a pause.
        assert!((1500..=1700).contains(&log.extra_ms), "{} ms more", log.extra_ms);
        assert!(secs > 2.6 && secs < 3.2, "{secs} s");
    }

    #[test]
    fn a_failed_check_ends_the_request_as_before() {
        let (secs, log, _) = run(&[(1000, 400), (600, 2000)], &[]);
        assert!(secs < 1.5);
        assert!(log.error.is_some() && log.line().contains("the check failed"));
    }

    #[test]
    fn the_clean_resampler_keeps_speech_and_drops_what_would_fold_back() {
        let tone = |hz: f64| -> Vec<i16> {
            (0..24_000).map(|i| (16_000.0 * (2.0 * std::f64::consts::PI * hz * i as f64 / 24_000.0).sin()) as i16).collect()
        };
        let peak = |v: &[f32]| v[200..v.len() - 200].iter().fold(0.0f32, |m, s| m.max(s.abs()));
        let keep = to_16k_clean(&tone(1_000.0));
        assert_eq!(keep.len(), 16_000);
        assert!((peak(&keep) - 0.488).abs() < 0.03, "1 kHz peak {}", peak(&keep));
        // 10 kHz is above 16 kHz's limit; plain interpolation folds it to 6 kHz.
        assert!(peak(&to_16k_clean(&tone(10_000.0))) < 0.02);
        assert!(peak(&to_16k(&tone(10_000.0))) > 0.05);
    }
}
