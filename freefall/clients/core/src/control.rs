//! `--control-stdin` (patch 15): the AstraDesk bar runs this client as a child
//! process and steers it with one word per line on stdin.
//!
//! - `stop`: stop everything, exactly as Esc twice does (pending commands are
//!   refused and every held key and button is let go by the same code path).
//! - `done`: the spoken request is over, as Enter is in a terminal.
//! - `confirm <cmd id>` / `deny <cmd id>` (patch 20): the person's answer to
//!   a `confirm? <cmd id> <what>` line the engine printed. Only this pipe,
//!   which only the bar holds, can confirm a send, delete, pay or post.
//!
//! Other lines are ignored. Closing stdin (the bar quit) counts as `stop`,
//! so a run never outlives its bar.

use std::io::BufRead;
use std::sync::Arc;
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::mpsc::{Receiver, RecvTimeoutError, channel};
use std::time::{Duration, Instant};

use crate::safety::{UserEvent, UserEventKind};
use crate::session::{Confirmer, UserMonitor};

/// How long the bar's confirm waits for the person before it counts as no.
pub const CONFIRM_TIMEOUT: Duration = Duration::from_secs(20);

/// The tag of an Esc the bar asked for: anything but the agent's own tag.
const BAR_TAG: i64 = 0;

pub struct Control {
    stop: Receiver<()>,
    done: Receiver<()>,
    answers: Receiver<(String, bool)>,
    stopped: Arc<AtomicBool>,
}

impl Control {
    /// Read control lines from `input` on a thread of their own.
    pub fn spawn(input: impl BufRead + Send + 'static) -> Control {
        let (stop_tx, stop) = channel();
        let (done_tx, done) = channel();
        let (answer_tx, answers) = channel();
        let stopped = Arc::new(AtomicBool::new(false));
        let flag = stopped.clone();
        std::thread::spawn(move || {
            for line in input.lines() {
                let Ok(line) = line else { break };
                let line = line.trim();
                match line {
                    "stop" => {
                        flag.store(true, Ordering::SeqCst);
                        let _ = stop_tx.send(());
                    }
                    "done" => {
                        let _ = done_tx.send(());
                    }
                    _ => {
                        let answer = line
                            .strip_prefix("confirm ")
                            .map(|id| (id, true))
                            .or_else(|| line.strip_prefix("deny ").map(|id| (id, false)));
                        if let Some((id, yes)) = answer {
                            let _ = answer_tx.send((id.trim().to_string(), yes));
                        }
                    }
                }
            }
            // End of input: the bar is gone.
            flag.store(true, Ordering::SeqCst);
            let _ = stop_tx.send(());
        });
        Control {
            stop,
            done,
            answers,
            stopped,
        }
    }

    /// Patch 20: a confirmer that asks through the bar. It prints
    /// `confirm? <cmd id> <what>` through `ask` and waits for `confirm <cmd
    /// id>`; `deny`, a stop, the bar closing or [`CONFIRM_TIMEOUT`] mean no.
    pub fn confirmer(
        answers: Receiver<(String, bool)>,
        stopped: Arc<AtomicBool>,
        timeout: Duration,
        mut ask: impl FnMut(String) + 'static,
    ) -> Confirmer {
        Box::new(move |id: &str, what: &str| {
            let what: String = what.chars().map(|c| if c.is_control() { ' ' } else { c }).collect();
            let id: String = id.chars().filter(|c| !c.is_whitespace()).collect();
            while answers.try_recv().is_ok() {} // drop answers to earlier asks
            ask(format!("confirm? {id} {what}"));
            let end = Instant::now() + timeout;
            loop {
                if stopped.load(Ordering::SeqCst) {
                    return false;
                }
                let left = end.saturating_duration_since(Instant::now());
                if left.is_zero() {
                    return false;
                }
                match answers.recv_timeout(left.min(Duration::from_millis(100))) {
                    Ok((got, yes)) if got == id => return yes,
                    Ok(_) | Err(RecvTimeoutError::Timeout) => {}
                    Err(RecvTimeoutError::Disconnected) => return false,
                }
            }
        })
    }

    /// Split into the user-event filter and the listener's "done" check.
    pub fn split(self) -> (StopEvents, Box<dyn FnMut() -> bool + Send>) {
        let (stop, done, _) = self.split_all(|_| {});
        (stop, done)
    }

    /// [`Control::split`] plus the bar's confirmer, which prints its asks
    /// through `ask` (stdout in the binary).
    pub fn split_all(
        self,
        ask: impl FnMut(String) + 'static,
    ) -> (StopEvents, Box<dyn FnMut() -> bool + Send>, Confirmer) {
        let done = self.done;
        let confirmer = Control::confirmer(self.answers, self.stopped, CONFIRM_TIMEOUT, ask);
        (
            StopEvents { stop: self.stop },
            Box::new(move || done.try_recv().is_ok()),
            confirmer,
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

    fn bar() -> (std::io::PipeWriter, Confirmer, std::rc::Rc<std::cell::RefCell<Vec<String>>>) {
        let (r, w) = std::io::pipe().unwrap();
        let c = Control::spawn(std::io::BufReader::new(r));
        let asked = std::rc::Rc::new(std::cell::RefCell::new(Vec::new()));
        let a = asked.clone();
        let confirmer = Control::confirmer(c.answers, c.stopped, Duration::from_millis(400), move |l| {
            a.borrow_mut().push(l)
        });
        (w, confirmer, asked)
    }

    #[test]
    fn only_the_matching_confirm_from_the_bar_is_a_yes() {
        use std::io::Write;
        let (mut w, mut confirmer, asked) = bar();
        // An answer for another step, then the right one.
        let writer = std::thread::spawn(move || {
            std::thread::sleep(Duration::from_millis(50));
            writeln!(w, "confirm c9").unwrap();
            writeln!(w, "confirm c1").unwrap();
            std::thread::sleep(Duration::from_millis(50));
            writeln!(w, "deny c2").unwrap();
            w
        });
        assert!(confirmer("c1", "pressing \"Send\"\n(send)"));
        assert_eq!(asked.borrow()[0], "confirm? c1 pressing \"Send\" (send)");
        assert!(!confirmer("c2", "pressing \"Delete\""));
        let w = writer.join().unwrap();
        // No answer in time is a no.
        let t = Instant::now();
        assert!(!confirmer("c3", "pressing \"Pay\""));
        assert!(t.elapsed() >= Duration::from_millis(350));
        // Stop, or the bar closing, is a no at once.
        drop(w);
        let t = Instant::now();
        assert!(!confirmer("c4", "pressing \"Post\""));
        assert!(t.elapsed() < Duration::from_millis(300));
    }
}
