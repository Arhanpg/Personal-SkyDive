/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/journal.js
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: types/classes: Journal
 * Imports/dependencies detected: none detected
 * Execution context: Electron main at app/main.js; scripts/start.js launches app; optional local-model tools under ml/ and scripts/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// What Jiwa itself did recently: apps it opened or switched to, sites it
// opened, windows it closed. The model reads it with each screenshot, so it
// knows what is already open even after a new session starts. It stays in
// memory and is gone when Jiwa quits.
class Journal {
  constructor({ now = () => Date.now(), max = 12, keep = 30 * 60000 } = {}) {
    this.now = now;
    this.max = max;
    this.keep = keep;
    this.entries = [];
  }
  add(text) {
    const what = String(text || "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 160);
    if (!what) return;
    // The same thing again only moves to the end.
    this.entries = this.entries.filter((e) => e.what !== what);
    this.entries.push({ what, at: this.now() });
    if (this.entries.length > this.max) this.entries.shift();
  }
  recent() {
    const now = this.now();
    this.entries = this.entries.filter((e) => now - e.at < this.keep);
    return this.entries;
  }
  clear() {
    this.entries = [];
  }
  // A line for the model, newest last, or "" when nothing was done.
  describe() {
    const now = this.now();
    const lines = this.recent().map((e) => {
      const s = Math.round((now - e.at) / 1000);
      const ago = s < 60 ? s + " s ago" : Math.round(s / 60) + " min ago";
      return `- ${e.what} (${ago})`;
    });
    return lines.length ? "Done by Jiwa earlier:\n" + lines.join("\n") : "";
  }
}
module.exports = { Journal };
