//! Native-only Obscura session credential vault.
//!
//! This module deliberately exposes no Tauri command and never returns the bearer
//! token to the webview. A caller supplies a child-process launch closure; the
//! token is available only for that closure's duration. The returned handle
//! contains only a non-secret session identifier and revokes the Credential
//! Manager entry when explicitly revoked or dropped.
//!
//! Important: Windows Credential Manager protects secrets at rest. It is NOT an
//! OS-enforced same-user process boundary. The Obscura capability must remain
//! PLANNED until the runtime is moved behind a restricted service identity or
//! AppContainer with ACL-protected broker IPC and negative same-user tests.

use keyring::v1::Entry;
use std::{fmt, io};
use uuid::Uuid;
use zeroize::{Zeroize, Zeroizing};

const KEYRING_SERVICE: &str = "io.personal.skydive.obscura-cdp";
const TOKEN_HEX_LENGTH: usize = 64;

#[derive(Debug)]
pub enum CredentialBrokerError {
    Store(String),
    Random(String),
    Launch(io::Error),
    LaunchAndCleanup { launch: io::Error, cleanup: String },
}

impl fmt::Display for CredentialBrokerError {
    fn fmt(&self, formatter: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::Store(message) => write!(formatter, "Obscura credential store failed: {message}"),
            Self::Random(message) => {
                write!(formatter, "Obscura token generation failed: {message}")
            }
            Self::Launch(error) => {
                write!(formatter, "Obscura child process could not start: {error}")
            }
            Self::LaunchAndCleanup { launch, cleanup } => write!(
                formatter,
                "Obscura child process could not start ({launch}); session credential cleanup also failed ({cleanup})"
            ),
        }
    }
}

impl std::error::Error for CredentialBrokerError {}

/// Non-secret handle for one stored Obscura session credential.
///
/// The session identifier is safe to place in native runtime state. The bearer
/// token is never stored in this handle and has no getter.
#[derive(Debug)]
pub struct SessionCredential {
    session_id: String,
    active: bool,
}

/// Deletes the keyring entry on every early return or unwind until ownership is
/// explicitly transferred to a successfully created SessionCredential.
struct EntryCleanupGuard {
    session_id: String,
    active: bool,
}

impl EntryCleanupGuard {
    fn remove(&mut self) -> Result<(), CredentialBrokerError> {
        let entry = Entry::new(KEYRING_SERVICE, &self.session_id)
            .map_err(|error| CredentialBrokerError::Store(error.to_string()))?;
        entry
            .delete_credential()
            .map_err(|error| CredentialBrokerError::Store(error.to_string()))?;
        self.active = false;
        Ok(())
    }

    fn disarm(&mut self) {
        self.active = false;
    }
}

impl Drop for EntryCleanupGuard {
    fn drop(&mut self) {
        if self.active {
            let _ = Entry::new(KEYRING_SERVICE, &self.session_id)
                .and_then(|entry| entry.delete_credential());
            self.active = false;
        }
    }
}

impl SessionCredential {
    /// Creates a fresh 256-bit token, stores it in the platform keyring, and
    /// invokes launch with a borrowed token and non-secret session ID.
    ///
    /// On Windows, the keyring backend is Windows Credential Manager. If
    /// launch fails or unwinds, the credential is deleted before returning or
    /// unwinding. The in-memory token buffer is zeroized on all exits.
    /// On success, the caller owns a handle that revokes the credential on
    /// revoke() or Drop.
    pub fn launch_with_token<T>(
        launch: impl FnOnce(&str, &str) -> io::Result<T>,
    ) -> Result<(Self, T), CredentialBrokerError> {
        let session_id = Uuid::new_v4().simple().to_string();
        let entry = Entry::new(KEYRING_SERVICE, &session_id)
            .map_err(|error| CredentialBrokerError::Store(error.to_string()))?;
        let mut cleanup = EntryCleanupGuard {
            session_id: session_id.clone(),
            active: true,
        };

        let token = Zeroizing::new(create_token()?);
        entry
            .set_secret(&token[..])
            .map_err(|error| CredentialBrokerError::Store(error.to_string()))?;

        let token_text = std::str::from_utf8(&token[..])
            .expect("the native Obscura token encoder only produces lowercase ASCII hex");
        let launch_result = launch(token_text, &session_id);

        match launch_result {
            Ok(child) => {
                cleanup.disarm();
                Ok((
                    Self {
                        session_id,
                        active: true,
                    },
                    child,
                ))
            }
            Err(launch_error) => match cleanup.remove() {
                Ok(()) => Err(CredentialBrokerError::Launch(launch_error)),
                Err(cleanup_error) => Err(CredentialBrokerError::LaunchAndCleanup {
                    launch: launch_error,
                    cleanup: cleanup_error.to_string(),
                }),
            },
        }
    }

    /// Returns the non-secret session ID used as the Credential Manager username.
    pub fn session_id(&self) -> &str {
        &self.session_id
    }

    /// Deletes this session's credential immediately.
    pub fn revoke(mut self) -> Result<(), CredentialBrokerError> {
        self.delete_entry()?;
        self.active = false;
        Ok(())
    }

    fn delete_entry(&self) -> Result<(), CredentialBrokerError> {
        let entry = Entry::new(KEYRING_SERVICE, &self.session_id)
            .map_err(|error| CredentialBrokerError::Store(error.to_string()))?;
        entry
            .delete_credential()
            .map_err(|error| CredentialBrokerError::Store(error.to_string()))
    }
}

impl Drop for SessionCredential {
    fn drop(&mut self) {
        if self.active {
            // Drop cannot report errors. Explicit Stop paths should call revoke()
            // and surface a cleanup failure; Drop is the final best-effort guard.
            let _ = self.delete_entry();
            self.active = false;
        }
    }
}

fn create_token() -> Result<[u8; TOKEN_HEX_LENGTH], CredentialBrokerError> {
    let mut random = Zeroizing::new([0_u8; 32]);
    getrandom::fill(&mut random[..])
        .map_err(|error| CredentialBrokerError::Random(error.to_string()))?;

    let mut token = [0_u8; TOKEN_HEX_LENGTH];
    encode_hex(&random[..], &mut token);
    random.zeroize();
    Ok(token)
}

fn encode_hex(source: &[u8], destination: &mut [u8]) {
    const HEX: &[u8; 16] = b"0123456789abcdef";
    debug_assert_eq!(destination.len(), source.len() * 2);

    for (index, byte) in source.iter().copied().enumerate() {
        destination[index * 2] = HEX[(byte >> 4) as usize];
        destination[index * 2 + 1] = HEX[(byte & 0x0f) as usize];
    }
}

#[cfg(test)]
mod tests {
    use super::{CredentialBrokerError, KEYRING_SERVICE, SessionCredential};
    use keyring::v1::Entry;
    use std::{
        io,
        panic::{AssertUnwindSafe, catch_unwind},
    };
    use zeroize::Zeroize;

    #[test]
    fn launches_with_a_256_bit_hex_token_stored_in_the_native_keyring() {
        let mut token_seen_by_native_launch = String::new();
        let (session, ()) = SessionCredential::launch_with_token(|token, session_id| {
            assert_eq!(token.len(), 64);
            assert!(
                token
                    .bytes()
                    .all(|byte| byte.is_ascii_hexdigit() && !byte.is_ascii_uppercase())
            );
            assert_eq!(session_id.len(), 32);
            token_seen_by_native_launch = token.to_owned();
            Ok(())
        })
        .expect("the Windows Credential Manager should accept a fresh session entry");

        let entry = Entry::new(KEYRING_SERVICE, session.session_id())
            .expect("the session entry should be addressable");
        let stored = entry
            .get_secret()
            .expect("the 256-bit session token should be stored");
        assert_eq!(stored.as_slice(), token_seen_by_native_launch.as_bytes());

        token_seen_by_native_launch.zeroize();
        session
            .revoke()
            .expect("explicit Stop should revoke the session credential");
        assert!(entry.get_secret().is_err());
    }

    #[test]
    fn failed_child_launch_revokes_the_credential_before_returning() {
        let mut captured_session_id = String::new();
        let result = SessionCredential::launch_with_token(|_, session_id| {
            captured_session_id = session_id.to_owned();
            Err::<(), _>(io::Error::other("intentional launch failure"))
        });

        assert!(matches!(result, Err(CredentialBrokerError::Launch(_))));
        assert_eq!(captured_session_id.len(), 32);

        let entry = Entry::new(KEYRING_SERVICE, &captured_session_id)
            .expect("the test can address the failed launch session");
        assert!(entry.get_secret().is_err());
    }

    #[test]
    fn unwinding_during_child_launch_revokes_the_credential() {
        let mut captured_session_id = String::new();
        let result = catch_unwind(AssertUnwindSafe(|| {
            let _ = SessionCredential::launch_with_token::<()>(|_, session_id| {
                captured_session_id = session_id.to_owned();
                panic!("intentional child launch panic");
            });
        }));

        assert!(result.is_err());
        assert_eq!(captured_session_id.len(), 32);

        let entry = Entry::new(KEYRING_SERVICE, &captured_session_id)
            .expect("the test can address the unwound launch session");
        assert!(entry.get_secret().is_err());
    }

    #[test]
    fn dropping_a_session_handle_revokes_its_credential() {
        let (session, ()) = SessionCredential::launch_with_token(|_, _| Ok(()))
            .expect("the Windows Credential Manager should accept a fresh session entry");
        let entry = Entry::new(KEYRING_SERVICE, session.session_id())
            .expect("the session entry should be addressable");
        assert!(entry.get_secret().is_ok());

        drop(session);
        assert!(entry.get_secret().is_err());
    }
}
