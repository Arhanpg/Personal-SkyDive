/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/linux-startup.js
 * Role: Operating-system integration, accessibility tree or platform-specific desktop backend.
 * Declarations: callables: isGnomeWayland, needsX11
 * Imports/dependencies detected: none detected
 * Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

function isGnomeWayland(env) {
  return Boolean(
    env.WAYLAND_DISPLAY &&
    !env.HYPRLAND_INSTANCE_SIGNATURE &&
    (env.XDG_CURRENT_DESKTOP || "").split(":").includes("GNOME"),
  );
}

// Electron chooses Ozone before the main script runs. Switching after that
// point can leave Wayland surfaces with an X11 bitmap presenter.
function needsX11(env, args) {
  return Boolean(
    (env.HYPRLAND_INSTANCE_SIGNATURE || isGnomeWayland(env)) &&
    !args.includes("--stop") &&
    !args.some(
      (arg) =>
        arg === "--ozone-platform" || arg.startsWith("--ozone-platform="),
    ),
  );
}

module.exports = { isGnomeWayland, needsX11 };
