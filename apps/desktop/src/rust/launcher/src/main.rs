#![windows_subsystem = "windows"] // Prevent console window from showing up on Windows
#![deny(clippy::print_stdout, clippy::print_stderr)] // Use print_log and print_error

use std::{
    env, fs,
    io::{stderr, stdout, IsTerminal},
    path::{Path, PathBuf},
    process::{self, Command, Stdio},
    time::Duration,
};

use colored::Colorize;
use common::util::constants::{BUILD_FLAVOR, VALID_BUILD_FLAVORS};
use util::{constants::*, logging::init_terminal, paths::*};

#[cfg(any(windows, target_os = "macos"))]
mod update;
mod util;

fn print_usage_and_exit(launcher_path: &str) -> ! {
    if cfg!(feature = "allow_path_override") {
        print_error!(
            "Usage: {} [--launcher-help] [--launcher-version] [--launcher-target-bin <path>] [args...]",
            launcher_path
        );
    } else {
        print_error!(
            "Usage: {} [--launcher-help] [--launcher-version] [args...]",
            launcher_path
        );
    }
    process::exit(EXIT_CODE_LAUNCHER_ERROR);
}

/// Determine binary name based on operating system
fn determine_binary_name() -> &'static str {
    match env::consts::OS {
        "windows" => "ThreemaDesktop.exe",
        _other => "ThreemaDesktop",
    }
}

/// Append a suffix to a path and return the modified path
fn append_to_path(p: PathBuf, s: &str) -> PathBuf {
    let mut p = p.into_os_string();
    p.push(s);
    p.into()
}

#[tokio::main]
async fn main() {
    init_terminal();

    // Assertions
    assert!(
        VALID_BUILD_FLAVORS.contains(&BUILD_FLAVOR),
        "Invalid build flavor: {BUILD_FLAVOR:?}. This is a build configuration error, set the correct THREEMA_BUILD_FLAVOR env var when building!"
    );

    // Print header
    let color = if BUILD_FLAVOR.starts_with("work-") {
        "blue"
    } else {
        "green"
    };
    print_log!("{}", " _____ _                         ".color(color));
    print_log!("{}", "|_   _| |_ ___ ___ ___ _____ ___ ".color(color));
    print_log!("{}", "  | | |   |  _| -_| -_|     | .'|".color(color));
    print_log!("{}", "  |_| |_|_|_| |___|___|_|_|_|__,|".color(color));
    print_log!();
    print_log!("Desktop launcher v{} ({})", VERSION, BUILD_FLAVOR);

    // Get args
    let mut args: Vec<String> = env::args().collect();

    // Extract launcher binary path
    let launcher_path = args.remove(0);

    // Show help or version
    if args.iter().any(|arg| arg == "--launcher-help") {
        print_usage_and_exit(&launcher_path);
    }
    if args.iter().any(|arg| arg == "--launcher-version") {
        process::exit(0);
    }

    // Determine target binary path.
    //
    // If overridden through "--launcher-target-bin <path>" parameter, use that path.
    // Otherwise, fall back to a default binary name adjacent to the launcher.
    let mut target_path_override = None;
    if cfg!(feature = "allow_path_override") {
        if let Some(i) = args.iter().position(|arg| arg == "--launcher-target-bin") {
            if args.len() > i + 1 {
                args.remove(i);
                target_path_override = Some(args.remove(i));
            }
        }
    }
    let target_path = match env::current_exe()
        .ok()
        .and_then(|path| path.parent().map(Path::to_path_buf))
    {
        Some(dir) => {
            dir.join(target_path_override.unwrap_or_else(|| determine_binary_name().to_string()))
        }
        None => {
            print_error!("Could not determine current executable directory");
            process::exit(EXIT_CODE_LAUNCHER_ERROR);
        }
    };
    print_log!("Launching Threema Desktop through {:?}", target_path);

    // Ensure that target path exists
    if !target_path.exists() {
        print_error!("Error: Target path {:?} not found", target_path);
        process::exit(EXIT_CODE_LAUNCHER_ERROR);
    }
    if !target_path.is_file() {
        print_error!("Error: Target path {:?} is not a file", target_path);
        process::exit(EXIT_CODE_LAUNCHER_ERROR);
    }

    // Determine profile directory
    let profile_directory =
        get_persistent_app_data_base_dir().join(get_profile_directory_name(args.as_slice()));
    print_log!("Profile directory: {:?}", profile_directory);

    // Remote secret error of the most recent iteration
    let mut remote_secret_error: Option<ExitCodeRestartRemoteSecretError> = None;
    let mut remote_secret_restart_request: Option<bool> = None;

    // Whether installing an update failed in the most recent iteration
    let mut update_failed = false;

    loop {
        let now = time::OffsetDateTime::now_utc();
        print_log!("Current timestamp (UTC): {}", now);
        print_log!("------");

        // Launch child process
        //
        // Note: If we just use `Stdio::inherit()` for stdout/stderr, then we get crashes from the
        // NodeJS console logger when it tries to write to stdout while stdout is not writable (e.g.
        // when not launching the application from a terminal).
        //
        // This is avoided by using the `is_terminal()` check, however we lose the ability to pipe
        // output to a file or to another application. But that's not a big issue since we have a
        // file logger.
        let mut cmd = Command::new(&target_path);
        cmd.args(&args)
            .stdin(Stdio::null())
            .stdout(if stdout().is_terminal() {
                Stdio::inherit()
            } else {
                Stdio::null()
            })
            .stderr(if stderr().is_terminal() {
                Stdio::inherit()
            } else {
                Stdio::null()
            });

        // Add remote secret launch argument, if there was an error in the last iteration
        if let Some(err) = remote_secret_error {
            cmd.arg(format!(
                "--threema-remote-secret-error={}",
                err.as_cli_flag_value()
            ));
        }

        // Add remote secret launch argument, if there was an error in the last iteration
        if let Some(err) = remote_secret_restart_request {
            cmd.arg(format!("--threema-remote-secret-suspend-restart={}", err));
        }

        // Add update launch argument, if installing an update failed in the last iteration
        if update_failed {
            cmd.arg("--threema-update-failed=true");
        }

        // Spawn child process
        let mut child = match cmd.spawn() {
            Ok(child) => child,
            Err(err) => {
                print_error!("Failed to launch target binary: {}", err);
                process::exit(EXIT_CODE_LAUNCHER_ERROR);
            }
        };

        // Reset one-time launch arguments back to the initial state
        remote_secret_error = None;
        remote_secret_restart_request = None;
        update_failed = false;

        // Wait for completion
        let exit_code = match child.wait() {
            Ok(status) => {
                print_log!("Target binary exited with status {}", status);
                status.code()
            }
            Err(err) => {
                print_error!("Error while waiting for child process: {}", err);
                process::exit(EXIT_CODE_LAUNCHER_ERROR);
            }
        };

        // Perform some actions depending on exit code
        match exit_code {
            Some(EXIT_CODE_EXIT) => {
                break; // Successful closing
            }
            Some(EXIT_CODE_RESTART) => {
                print_log!("------");
                print_log!("Restarting");
                continue;
            }
            Some(EXIT_CODE_DELETE_PROFILE_AND_RESTART) => {
                print_log!("------");
                print_log!(
                    "{}",
                    format!("Removing profile directory at {profile_directory:?}!").yellow()
                );
                if let Err(e) = fs::remove_dir_all(&profile_directory) {
                    print_error!("Failed to remove profile directory: {:#}", e);
                    std::thread::sleep(Duration::from_millis(DELAY_BEFORE_ERROR_EXIT_MS));
                    process::exit(EXIT_CODE_LAUNCHER_ERROR);
                }
                print_log!("Restarting");
                continue;
            }
            Some(EXIT_CODE_RENAME_PROFILE_AND_RESTART) => {
                // Determine renamed path by appending a dot and the current unix timestamp
                let now = time::OffsetDateTime::now_utc();
                let renamed_path = append_to_path(
                    profile_directory.clone(),
                    &format!(".{}", now.unix_timestamp()),
                );

                // Log and rename
                print_log!("------");
                print_log!(
                    "{}",
                    format!(
                        "Moving profile directory at {profile_directory:?} to {renamed_path:?}!",
                    )
                    .yellow()
                );
                if let Err(e) = fs::rename(&profile_directory, renamed_path) {
                    print_error!("Failed to rename profile directory: {:#}", e);
                    std::thread::sleep(Duration::from_millis(DELAY_BEFORE_ERROR_EXIT_MS));
                    process::exit(EXIT_CODE_LAUNCHER_ERROR);
                }
                print_log!("Restarting");
                continue;
            }
            Some(EXIT_CODE_RESTART_AND_INSTALL_UPDATE) => match env::consts::OS {
                #[cfg(windows)]
                "windows" => {
                    let result = update::windows::validate_and_install_latest_predownloaded_update(
                        profile_directory.clone(),
                    );
                    if let Err(err) = result {
                        print_error!("Failed to install update (Windows): {:#}", err);
                        update_failed = true;
                        continue;
                    }
                    break;
                }
                #[cfg(target_os = "macos")]
                "macos" => {
                    let result = update::macos::validate_and_install_latest_predownloaded_update(
                        profile_directory.clone(),
                    )
                    .await;
                    if let Err(err) = result {
                        print_error!("Failed to install update (macOS): {:#}", err);
                        update_failed = true;
                        continue;
                    }
                    break;
                }
                other => {
                    print_error!("Unexpected update request on unsupported OS: {}", other);
                    std::thread::sleep(Duration::from_millis(DELAY_BEFORE_ERROR_EXIT_MS));
                    process::exit(EXIT_CODE_LAUNCHER_ERROR);
                }
            },
            // Restart due to remote secret error.
            Some(code) if ExitCodeRestartRemoteSecretError::try_from(code).is_ok() => {
                let err = ExitCodeRestartRemoteSecretError::try_from(code).unwrap();
                print_log!("------");
                print_log!(
                    "Restarting with remote secret error flag (--threema-remote-secret-error={})",
                    err.as_cli_flag_value()
                );
                remote_secret_error = Some(err);
                continue;
            }
            // Restart because of system suspension.
            Some(EXIT_CODE_REMOTE_SECRET_SYSTEM_SUSPEND_RESTART) => {
                print_log!("------");
                print_log!(
                    "Restarting because of system suspension when remote secret was activated",
                );
                remote_secret_restart_request = Some(true)
            }
            Some(other) => {
                print_error!("Unexpected exit code: {}", other);
                std::thread::sleep(Duration::from_millis(DELAY_BEFORE_ERROR_EXIT_MS));
                process::exit(other);
            }
            None => {
                print_error!("Missing exit code");
                std::thread::sleep(Duration::from_millis(DELAY_BEFORE_ERROR_EXIT_MS));
                process::exit(EXIT_CODE_LAUNCHER_ERROR);
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_append_to_path() {
        let path = PathBuf::from("/usr/bin/cp");
        let updated_path = append_to_path(path, ".old");
        assert_eq!(updated_path.to_str().unwrap(), "/usr/bin/cp.old");
    }
}
