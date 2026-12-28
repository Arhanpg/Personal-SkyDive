fn main() {
    let attributes = tauri_build::Attributes::new().app_manifest(
        tauri_build::AppManifest::new().commands(&["get_runtime_diagnostics"]),
    );

    tauri_build::try_build(attributes)
        .expect("failed to build the Personal-SkyDive Tauri permission manifest");
}
