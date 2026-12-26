/**
 * PERSONAL SKYDIVE — SOURCE-FIRST FILE AUDIT
 * Batch 84 | file 23 of 41
 * File: test/fixtures/ui-strings.js
 * ZIP original bytes: 2513
 * ZIP original SHA-256: ad43d09f4220bb390af5c8e3f410e11c9bb174e4ae6570007c0becdaba321a0a
 * Full review: implementations/01-opensky/FILE_LEVEL_AUDIT_BATCH_84.md
 * Original source body preserved unchanged below.
 */

// Every piece of English text the app can show, read from its source. Text is
// anything passed to tr(), and the words in data that is translated later.
const fs = require("node:fs");
const path = require("node:path");
const { parsers } = require("prettier/plugins/babel");

const app = path.join(__dirname, "../../app");
const files = (dir, type) =>
  fs
    .readdirSync(path.join(app, dir))
    .filter((name) => name.endsWith(type))
    .map((name) => path.join(dir, name));
// These files are read by people who change the app, not by its users.
const scripts = [...files("", ".js"), ...files("controls", ".js")].filter(
  (name) => name !== "i18n.js",
);

function walk(node, visit, parent) {
  if (!node || typeof node.type !== "string") return;
  visit(node, parent);
  for (const [key, value] of Object.entries(node))
    if (!["loc", "start", "end", "extra", "comments", "tokens"].includes(key))
      for (const child of [value].flat()) walk(child, visit, node);
}
const text = (node) =>
  node?.type === "StringLiteral" || node?.type === "DirectiveLiteral"
    ? [node.value]
    : node?.type === "ConditionalExpression"
      ? [...text(node.consequent), ...text(node.alternate)]
      : node?.type === "LogicalExpression"
        ? [...text(node.left), ...text(node.right)]
        : [];
const tree = (name) =>
  parsers.babel.parse(fs.readFileSync(path.join(app, name), "utf8"), {})
    .program;

// Passed to tr() as it is written.
function translated() {
  const found = new Map();
  for (const name of scripts)
    walk(tree(name), (node) => {
      const callee = node.callee?.property?.name || node.callee?.name;
      if (node.type === "CallExpression" && callee === "tr")
        for (const value of text(node.arguments[0])) found.set(value, name);
    });
  return found;
}
// Every string in the source, for finding translations nobody needs.
function written() {
  const found = new Set();
  for (const name of scripts)
    walk(tree(name), (node) => {
      if (node.type === "StringLiteral") found.add(node.value);
      if (node.type === "ObjectProperty" && node.key.type === "Identifier")
        found.add(node.key.name);
    });
  for (const name of [...files("", ".html"), ...files("controls", ".html")]) {
    const html = fs.readFileSync(path.join(app, name), "utf8");
    for (const [, value] of html.matchAll(/(?:>|=")([^<>"]+)(?=[<"])/g))
      found.add(value.trim().replace(/\s+/g, " "));
  }
  return found;
}
module.exports = { translated, written, tree, walk, text };
