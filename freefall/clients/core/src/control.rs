//! `--control-stdin` (patch 15): the AstraDesk bar runs this client as a child
//! process and steers it with one word per line on stdin.
//!
//! - `stop`: stop everything, exactly as Esc twice does (pending commands are
//!   refused and every held key and button is let go by the same code path).
//! - `done`: the spoken request is over, as Enter is in a terminal.
//!
//! Other lines are ignored. Closing stdin (the bar quit) counts as `stop`,
//! so a run never outlives its bar.

use std::io::BufRead;
use std::sync::mpsc::{Receiver, channel};

use crate::safety::{UserEvent, UserEventKind};
use crate::session::UserMonitor;

/// The tag of an Esc the bar asked for: anything but the agent's own tag.
const BAR_TAG: i64 = 0;

pub struct Control {
    stop: Receiver<()>,
    done: Receiver<()>,
}

impl Control {
    /// Read control lines from `input` on a thread of their own.
    pub fn spawn(input: impl BufRead + Send + 'static) -> Control {
        let (stop_tx, stop) = channel();
        let (done_tx, done) = channel();
        std::thread::spawn(move || {
            for line in input.lines() {
                let Ok(line) = line else { break };
                match line.trim() {
                    "stop" => {
                        let _ = stop_tx.send(());
                    }
                    "done" => {
                        let _ = done_tx.send(());
                    }
                    _ => {}
                }
            }
            // End of input: the bar is gone.
            let _ = stop_tx.send(());
        });
        Control { stop, done }
    }

    /// Split into the user-event filter and the listener's "done" check.
    pub fn split(self) -> (StopEvents, Box<dyn FnMut() -> bool + Send>) {
        let done = self.done;
        (
            StopEvents { stop: self.stop },
            Box::new(move || done.try_recv().is_ok()),
        )
    }
}

pub struct StopEvents {
    stop: Receiver<()>,
}

impl StopEvents {
    /// `inner`'s events, plus Esc twice whenever the bar said `stop`.
    pub fn wrap(self, mut inner: UserMonitor) -> UserMonitor {
        Box::new(move || {
            let mut events = inner();
            if self.stop.try_recv().is_ok() {
                for t in [0.0, 0.01] {
                    events.push(UserEvent {
                        kind: UserEventKind::KeyDown { escape: true },
                        tag: BAR_TAG,
                        t,
                    });
                }
            }
            events
        })
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::safety::{Decision, InputArbiter};

    fn wait<T>(mut f: impl FnMut() -> Option<T>) -> T {
        for _ in 0..200 {
            if let Some(v) = f() {
                return v;
            }
            std::thread::sleep(std::time::Duration::from_millis(5));
        }
        panic!("timed out")
    }

    #[test]
    fn stop_becomes_escape_twice_and_kills() {
        let (stop, _done) = Control::spawn(std::io::Cursor::new("hello\nstop\n")).split();
        let mut events = stop.wrap(Box::new(Vec::new));
        let got = wait(|| Some(events()).filter(|e| !e.is_empty()));
        let mut arb = InputArbiter::new();
        let decisions: Vec<_> = got.into_iter().map(|e| arb.observe(e, true)).collect();
        assert_eq!(decisions.last(), Some(&Decision::KillAll));
    }

    #[test]
    fn done_ends_listening_and_other_lines_do_nothing() {
        let (r, mut w) = std::io::pipe().unwrap();
        let (stop, mut done) = Control::spawn(std::io::BufReader::new(r)).split();
        let mut events = stop.wrap(Box::new(Vec::new));
        use std::io::Write;
        writeln!(w, "noise").unwrap();
        writeln!(w, "done").unwrap();
        wait(|| done().then_some(()));
        assert!(events().is_empty(), "done is not a stop");
        drop(w); // the bar quit
        wait(|| Some(events()).filter(|e| !e.is_empty()));
    }
}
