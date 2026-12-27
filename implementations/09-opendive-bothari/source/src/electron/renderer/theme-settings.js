/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: src/electron/renderer/theme-settings.js
 * Role: Configuration, settings, provider preferences or environment loading.
 * Declarations: callables: choice, show, save
 * Imports/dependencies detected: none detected
 * Execution context: TypeScript Electron main compiled from src/electron/main.ts; CLI from src/cli.ts; Android code under mobile/. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

/* Accent and cursor controls in Settings. Changes apply and save immediately. */
(() => {
  const swatches = document.getElementById("accentSwatches");
  const custom = document.getElementById("accentCustom");
  const styles = document.getElementById("cursorStyles");
  const size = document.getElementById("cursorSize");
  const sizeLabel = document.getElementById("cursorSizeLabel");
  const customSwatch = custom.closest(".swatch");

  function choice(className, label, value, onPick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.dataset.value = value;
    button.title = label;
    button.setAttribute("role", "radio");
    button.setAttribute("aria-label", label);
    button.addEventListener("click", () => onPick(value));
    return button;
  }

  function show(theme) {
    for (const el of [...swatches.querySelectorAll("button"), ...styles.children]) {
      const current = el.parentElement === styles ? theme.cursorStyle : theme.accent;
      el.setAttribute("aria-checked", String(el.dataset.value === current));
    }
    customSwatch.setAttribute("aria-checked", String(theme.accent.startsWith("#")));
    custom.value = theme.color;
    size.value = String(theme.cursorSize);
    sizeLabel.textContent = `${theme.cursorSize}%`;
  }

  async function save(patch) {
    const res = await window.opendive.saveTheme(patch);
    if (res?.ok) show(res.theme);
  }

  window.opendive.theme().then((theme) => {
    for (const preset of theme.presets) {
      const button = choice("swatch", preset.label, preset.id, (accent) => void save({ accent }));
      button.style.setProperty("--swatch", preset.color);
      swatches.insertBefore(button, customSwatch);
    }
    for (const style of theme.cursorStyles) {
      const button = choice("segment", style.label, style.id, (cursorStyle) => void save({ cursorStyle }));
      button.textContent = style.label;
      styles.appendChild(button);
    }
    show(theme);
  });

  custom.addEventListener("input", () => void save({ accent: custom.value }));
  size.addEventListener("input", () => void save({ cursorSize: Number(size.value) }));
})();
