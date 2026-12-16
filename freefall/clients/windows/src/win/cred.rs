//! The relay's token from Windows Credential Manager (a generic credential
//! named `Freefall-relay`, stored with `cmdkey /generic:Freefall-relay
//! /user:juno /pass`, which prompts for it). Read once at start; never
//! written to disk or printed.

use freefall_client_core::relay::{CREDENTIAL, decode_token};
use windows::Win32::Security::Credentials::{CRED_TYPE_GENERIC, CREDENTIALW, CredFree, CredReadW};
use windows::core::HSTRING;

pub fn relay_token() -> Result<String, String> {
    let name = HSTRING::from(CREDENTIAL);
    let mut cred: *mut CREDENTIALW = std::ptr::null_mut();
    // SAFETY: CredReadW fills `cred` with memory we free with CredFree; the
    // blob is copied out before that.
    unsafe {
        CredReadW(&name, CRED_TYPE_GENERIC, None, &mut cred).map_err(|_| {
            format!("no {CREDENTIAL} entry in Windows Credential Manager; store the token with: cmdkey /generic:{CREDENTIAL} /user:juno /pass")
        })?;
        let c = &*cred;
        let blob = if c.CredentialBlob.is_null() {
            Vec::new()
        } else {
            std::slice::from_raw_parts(c.CredentialBlob, c.CredentialBlobSize as usize).to_vec()
        };
        CredFree(cred as *const _);
        decode_token(&blob)
    }
}
