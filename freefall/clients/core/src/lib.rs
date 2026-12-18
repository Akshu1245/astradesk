//! Shared core of the Freefall Windows and Linux clients.
//!
//! Everything here is OS-neutral and runs on any machine: the wire protocol,
//! the session, the command grammar and event planning, the safety and
//! privacy rules, and fake OS backends. The `freefall-windows` and
//! `freefall-linux` crates add the real capture, accessibility and input
//! backends behind the traits in [`backend`].

pub mod audio;
pub mod backend;
pub mod consent;
pub mod control;
pub mod crash;
pub mod desktop;
pub mod fakes;
pub mod gate;
pub mod launch;
pub mod lines;
#[cfg(feature = "local-voice")]
pub mod local_stt;
#[cfg(feature = "local-voice")]
pub mod local_tts;
pub mod media;
pub mod paths;
pub mod plan;
pub mod privacy;
pub mod protocol;
pub mod relay;
pub mod routines;
pub mod runner;
pub mod safety;
pub mod session;
#[cfg(feature = "silero")]
pub mod silero;
pub mod transport;

pub use session::{Client, ClientConfig};
