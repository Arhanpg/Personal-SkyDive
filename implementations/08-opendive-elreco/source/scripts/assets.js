/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: scripts/assets.js
 * Role: Project support file; inspect the path and project documentation for its exact role.
 * Declarations: no function/class declarations detected by static scanner
 * Imports/dependencies detected: node:fs, @resvg/resvg-js
 * Execution context: Developer/build/test/release helper; run only via the matching README/package script.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

const fs = require("node:fs");
const { Resvg } = require("@resvg/resvg-js");
for (const [source, target, width] of [
  ["assets/icon.svg", "assets/tray.png", 36],
  ["assets/icon.svg", "assets/icon.png", 1024],
  ["docs/banner.svg", "docs/banner.png", 1800],
  ["docs/social.svg", "docs/social.png", 1280],
]) {
  const sourceSvg = fs
    .readFileSync(source, "utf8")
    .replace(/href="(skyline|icon)\.svg"/g, (_, name) => {
      const data = fs.readFileSync("docs/" + name + ".svg", "base64");
      return 'href="data:image/svg+xml;base64,' + data + '"';
    });
  const svg = new Resvg(sourceSvg, {
    fitTo: { mode: "width", value: width },
    font: { defaultFontFamily: "Arial" },
  });
  fs.writeFileSync(target, svg.render().asPng());
}
