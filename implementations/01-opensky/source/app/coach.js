/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/coach.js
 * Role: renderer-side setup coach panel, fixed IPC action bridge, focus containment and resize reporting.
 * Declarations: functions $, tell, guide; sky.on handler, bounded Tab focus handler, ResizeObserver callback..
 * Imports/dependencies: Electron preload bridge and DOM APIs..
 * Trust boundary: setup-card strings are rendered with textContent; action identifiers are a closed set.
 * Review: FILE_LEVEL_AUDIT_BATCH_68.md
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
  if (document.hasFocus()) $("title").focus();
}
sky.on((name, data) => {
  if (name === "guide") guide(data);
  if (name === "focus")
    (data ? $("row").lastElementChild : $("title"))?.focus();
});
document.onkeydown = (event) => {
  if (
    event.key !== "Tab" ||
    event.isComposing ||
    event.ctrlKey ||
    event.altKey ||
    event.metaKey
  )
    return;
  const row = $("row");
  const leave = event.shiftKey
    ? event.target === $("title") || event.target === row.firstElementChild
    : event.target === row.lastElementChild;
  if (!leave) return;
  event.preventDefault();
  sky.send("coach", event.shiftKey ? "bar:last" : "bar");
};
new ResizeObserver(() => sky.send("height", $("coach").offsetHeight)).observe(
  $("coach"),
);
sky.invoke("settings").then(async (prefs) => {
  setPlatform(prefs.platform);
  setUiLanguage(prefs.locale);
  guide(await sky.invoke("setup", "card"));
});
