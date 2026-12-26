/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/options.js
 * Role: Allowlist and per-setting validator for atomic preference changes.
 * Declarations: flag, options, setOption.
 * Imports/dependencies: ./languages languageCode and ./input-guard pointerMode.
 * Trust boundary: Only a fixed list of option names and allowed value shapes pass; unknown option writes and malformed values throw a generic error.
 * Provenance: exact archive payload SHA-256 577589ad745e774cefb797b67c95720d311588d7afa843e657f860f7cf40378f; Git blob body matches the ZIP payload; upstream saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e.
 * Review: FILE_LEVEL_AUDIT_BATCH_74.md
 */
const { languageCode } = require("./languages");
const { pointerMode } = require("./input-guard");

// Settings apply one at a time, as soon as someone changes them. Each has its
// own check, so a window can't store anything else.
const flag = (value) => typeof value === "boolean";
const options = {
  voice: flag,
  autoListen: flag,
  localVoice: flag,
  slow: flag,
  shareControls: flag,
  oneWindow: flag,
  automaticUpdates: flag,
  reviewMode: (value) => ["matters", "all", "never"].includes(value),
  speed: (value) => ["", "priority", "ultrafast"].includes(value),
  pointerMode: (value) => value === pointerMode(value),
  language: (value) =>
    typeof value === "string" && languageCode(value) === value,
  preferences: (value) => typeof value === "string" && value.length <= 3000,
  show: (value) => ["bar", "dock", "both"].includes(value),
  setupStep: (value) =>
    typeof value === "string" && /^[a-z]{1,20}$/.test(value),
};
function setOption(config, name, value) {
  if (!Object.hasOwn(options, name) || !options[name](value))
    throw Error("That setting couldn’t be changed.");
  const next = { ...config, [name]: value };
  // This is their own choice now, so an update leaves it alone.
  if (name === "reviewMode") next.asksLess = true;
  return next;
}
module.exports = { setOption };
