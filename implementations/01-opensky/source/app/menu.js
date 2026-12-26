/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/menu.js
 * Role: Tray menu renderer that constructs menu items, reports measured height and handles keyboard navigation.
 * Declarations: menuBridge.items callback, keyboard handler.
 * Imports/dependencies: DOM, local ui.js helpers and menuBridge preload API.
 * Trust boundary: Only labels/hints from the main-process menu model are rendered; item labels use UI element text construction, and the renderer can only return an identifier from the supplied list.
 * Provenance: Exact archive payload SHA-256 ff0b4d34df07a369cec523f79faec02a0f9b14f8386e3fe432902606a48ee19c; Git blob body matches the ZIP payload; upstream saadkamal/opensky@6fb9c873135217752efc7925e1d62931d80c469e.
 * Review: FILE_LEVEL_AUDIT_BATCH_73.md
 */
// Opensky’s menu. It shows what the main process sends and reports one choice.
const menu = document.getElementById("menu");
menuBridge.items(({ platform, state, kind, items }) => {
  setPlatform(platform);
  menu.replaceChildren(
    h(
      "header",
      null,
      h("img", { src: "../assets/icon.svg", alt: "" }),
      h(
        "div",
        null,
        h("b", null, "Opensky"),
        h("small" + (kind ? "." + kind : ""), null, state),
      ),
    ),
    ...items.map((item) =>
      item.line
        ? h("hr")
        : h(
            "button" + (item.fix ? ".fix" : ""),
            { role: "menuitem", onclick: () => menuBridge.choose(item.id) },
            item.label,
            item.hint && h("span", null, item.hint),
          ),
    ),
  );
  menuBridge.size(menu.offsetHeight);
});
document.onkeydown = (event) => {
  const list = [...menu.querySelectorAll("button")];
  const now = list.indexOf(document.activeElement);
  const { key } = event;
  let next;
  if (key === "Escape") return menuBridge.choose("");
  if (key === "ArrowDown") next = (now + 1) % list.length;
  else if (key === "ArrowUp") next = now <= 0 ? list.length - 1 : now - 1;
  else if (key === "Home") next = 0;
  else if (key === "End") next = list.length - 1;
  else if (key.length === 1 && key !== " ") {
    // Typing a letter goes to the next item that starts with it.
    const order = [...list.slice(now + 1), ...list.slice(0, now + 1)];
    const hit = order.find((b) =>
      b.textContent.toLowerCase().startsWith(key.toLowerCase()),
    );
    next = list.indexOf(hit);
  }
  if (next === undefined || next < 0) return;
  event.preventDefault();
  list[next].focus();
};
