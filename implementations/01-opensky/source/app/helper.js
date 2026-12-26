/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/helper.js
 * Role: Renderer page for the macOS Accessibility/Screen Recording setup helper tile.
 * Declarations: DOM lookup, drag/click/later handlers, access status handler and async setup initialization.
 * Imports/dependencies: Electron preload bridge sky, translation and platform helpers.
 * Trust boundary: The renderer invokes only fixed setup helper channels and renders setup strings with textContent; actual privilege changes are performed by macOS/System Settings.
 * Provenance: exact archive payload SHA-256 6b218aed5d376337d75b3393aaacd386fcfcad494d30e2ec31482fe37cbfa80a; Git blob body matches the ZIP payload; upstream saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e.
 * Review: FILE_LEVEL_AUDIT_BATCH_71.md
 */
// The tile that people drag into a list in System Settings.
const $ = (id) => document.getElementById(id);
let kind = "ctl";
$("tile").ondragstart = (event) => {
  event.preventDefault();
  sky.send("drag");
};
// Dragging always has another way: Finder shows Opensky, and the + button
// below the list adds it.
$("tile").onclick = () => {
  $("text").textContent = tr(
    "Press + below the list, then choose Opensky. Finder shows where it is.",
  );
  sky.send("reveal");
};
$("later").onclick = () => sky.send("later");
sky.on((name, state) => {
  if (name !== "access") return;
  const [input, screen] = $("pips").children;
  input.className = state.input === "ready" ? "now" : "";
  screen.className = state.screen === "ready" ? "now" : "";
});
sky.invoke("setup", "helperKind").then(async (now) => {
  kind = now;
  const prefs = await sky.invoke("settings");
  setPlatform(prefs.platform);
  setUiLanguage(prefs.locale);
  $("title").textContent = tr("Drag Opensky into the list");
  $("text").textContent = tr(
    kind === "ctl"
      ? "This turns on “Click and type”. Your Mac may ask for Touch ID."
      : "This turns on “See your screen”. If your Mac offers “Quit & Reopen”, choose it.",
  );
  $("later").textContent = tr("Not now");
  $("tile").setAttribute("aria-label", tr("Add Opensky to the list"));
});
