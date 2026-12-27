/**
 * PERSONAL SKYDIVE — STATIC FILE AUDIT
 * File: app/talk-shortcut.js
 * Role: Application/window discovery, browser integration or desktop workspace management.
 * Declarations: callables: talkShortcut, release, down, enable
 * Imports/dependencies detected: none detected
 * Execution context: Electron main at app/main.js; CLI bin/opendive.cjs; scripts/start.js orchestrates launch. For a specific module, see imports and symbol references in FILE_AUDIT.md.
 * Full path/function/import inventory: FILE_AUDIT.md
 * Method: static source scan; comments describe observable declarations and module placement, not runtime-verified behavior.
 */

/* Only poll the specific talk chord during a press already delivered by
 * Electron. Release is fail-closed, including lost modifier permissions. */
function talkShortcut({
  shortcuts,
  held,
  start,
  end,
  schedule = setInterval,
  cancel = clearInterval,
  now = Date.now,
}) {
  const name = "Control+Shift+Space";
  let registered = false,
    timer,
    deadline;
  function release() {
    if (timer === undefined) return;
    cancel(timer);
    timer = undefined;
    end();
  }
  function down() {
    if (!registered || timer !== undefined || !held() || !start()) return;
    deadline = now() + 45000;
    timer = schedule(() => {
      if (now() >= deadline || !held()) release();
    }, 32);
  }
  function enable(enabled) {
    if (!enabled) {
      release();
      if (registered) shortcuts.unregister(name);
      registered = false;
    } else if (!registered && held) {
      try {
        registered = shortcuts.register(name, down);
      } catch {
        registered = false;
      }
    }
    return registered;
  }
  return {
    enable,
    release,
    get registered() {
      return registered;
    },
  };
}
module.exports = talkShortcut;
