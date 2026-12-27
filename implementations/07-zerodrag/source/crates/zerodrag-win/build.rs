/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: crates/zerodrag-win/build.rs
 * Role: Build, installation, update, diagnostics or release tooling.
 * Declarations: callables: main
 * Imports/dependencies detected: none detected
 * Execution context: Rust Cargo workspace; zerodrag-app runtime, zerodrag-win platform backend and zerodrag-llm provider layer. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// A separate manifest keeps the ALSA/CPAL dependency graph out of Windows
// resolution, including offline builds. Bundle the worker in the Linux binary.
fn main() {
    if std::env::var("CARGO_CFG_TARGET_OS").as_deref() != Ok("linux") {
        return;
    }
    println!("cargo:rerun-if-changed=linux-audio/src");
    println!("cargo:rerun-if-changed=linux-audio/Cargo.toml");
    let out = std::path::PathBuf::from(std::env::var_os("OUT_DIR").unwrap()).join("audio");
    let target = std::env::var("TARGET").unwrap();
    let result = std::process::Command::new(std::env::var_os("CARGO").unwrap())
        .args([
            "build",
            "--manifest-path",
            "linux-audio/Cargo.toml",
            "--release",
            "--target",
            &target,
            "--target-dir",
        ])
        .arg(&out)
        .status()
        .expect("start CPAL worker build");
    assert!(
        result.success(),
        "Linux microphone build failed. Install libasound2-dev and pkg-config."
    );
    println!(
        "cargo:rustc-env=ZERODRAG_AUDIO_BIN={}",
        out.join(target).join("release/zerodrag-cpal").display()
    );
}
