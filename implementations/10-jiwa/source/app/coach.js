/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/coach.js
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: callables: $, tell, guide
 * Imports/dependencies detected: none detected
 * Execution context: Electron main at app/main.js; scripts/start.js launches app; optional local-model tools under ml/ and scripts/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

// Guides the practice tasks. It only shows what setup sends and reports which
// button was pressed. The tasks themselves run through the bar.
const $ = (id) => document.getElementById(id);
const tell = (action) => () => sky.send("coach", action);
function guide(card) {
  if (!card) return;
  $("title").textContent = card.title;
  $("text").textContent = card.text;
  $("row").replaceChildren(
    round("back", card.back, "back", tell("back")),
    h(
      "span.pips",
      { "aria-hidden": "true" },
      ...[0, 1, 2].map((i) => h(i === card.at ? "i.now" : "i")),
    ),
    card.done
      ? btn("pri", card.next, tell("next"))
      : h("button.link", { onclick: tell("next") }, card.skip),
  );
}
sky.on((name, data) => {
  if (name === "guide") guide(data);
});
new ResizeObserver(() => sky.send("height", $("coach").offsetHeight)).observe(
  $("coach"),
);
sky.invoke("settings").then(async (prefs) => {
  setPlatform(prefs.platform);
  setUiLanguage(prefs.locale);
  guide(await sky.invoke("setup", "card"));
});
