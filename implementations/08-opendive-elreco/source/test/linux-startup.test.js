/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: test/linux-startup.test.js
 * Role: Test, benchmark, mock or fixture supporting verification of project behavior.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:test, node:assert/strict, ../app/linux-startup
 * Execution context: Invoked by the project's test runner; this file is not a production entrypoint.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const { needsX11 } = require("../app/linux-startup");

const hypr = {
  HYPRLAND_INSTANCE_SIGNATURE: "fixture",
  XDG_CURRENT_DESKTOP: "Hyprland",
  WAYLAND_DISPLAY: "wayland-1",
  XDG_SESSION_TYPE: "wayland",
  DISPLAY: ":0",
};

test("plain Hyprland and GNOME request X11 only on the first launch", () => {
  for (const env of [
    hypr,
    { XDG_CURRENT_DESKTOP: "ubuntu:GNOME", WAYLAND_DISPLAY: "wayland-0" },
  ]) {
    for (const args of [[], ["--login"], ["--disable-gpu"], ["mcp"]]) {
      assert.equal(needsX11(env, args), true);
      assert.equal(needsX11(env, [...args, "--ozone-platform=x11"]), false);
    }
    for (const args of [
      ["--stop"],
      ["--ozone-platform=wayland"],
      ["--ozone-platform", "wayland"],
      ["--ozone-platform=auto"],
    ])
      assert.equal(needsX11(env, args), false);
  }
});

test("other sessions retain their own Electron backend", () => {
  for (const env of [
    {},
    { DISPLAY: ":0" },
    { XDG_CURRENT_DESKTOP: "GNOME" },
    { WAYLAND_DISPLAY: "wayland-0", SWAYSOCK: "socket" },
    { WAYLAND_DISPLAY: "wayland-0", NIRI_SOCKET: "socket" },
  ])
    assert.equal(needsX11(env, []), false);
});
