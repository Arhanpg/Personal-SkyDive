/**
 * Classifies the possible consequence of a desktop action before execution.
 *
 * This is a policy classifier, not an authorization engine. It combines a
 * model-declared effect with local evidence from the visible control name,
 * foreground application and keyboard chord. Local evidence can add a risk
 * classification; a model cannot downgrade a risky local classification.
 */
 /**
 * Classifies the possible consequence of a desktop action before execution.
 *
 * This is a policy classifier, not an authorization engine. It combines a
 * model-declared effect with local evidence from the visible control name,
 * foreground application and keyboard chord. Local evidence can add a risk
 * classification; a model cannot downgrade a risky local classification.
 */
// Decides whether a mistake would cost something. Local facts come first: the
// control's own name, the app in front and the key. A model can say that a step
// pays, sends or deletes, and that only ever adds a question. It can't remove one.
// Effects that the model tool is allowed to declare. "record" is a derived
// classification below, not a model-declarable effect.
// Effects the model tool may declare. "record" is derived by the classifier.
const declared = ["pay", "delete", "run", "send", "move", "agree"];
// The first match wins, so the most expensive reading is the one we ask about.
// Highest-priority risk wins when a step matches more than one category.
// Highest-priority classification wins when more than one category matches.
const order = ["pay", "delete", "run", "send", "record", "move", "agree"];
const effects = ["none", ...declared];

// Words on buttons. Latin words need a boundary, so “Bookmarks” isn’t “Book”.
// Scripts without spaces match anywhere in the name.
/**
 * Localized button/control-name vocabulary for Latin-script languages.
 * Each phrase becomes part of a Unicode-aware regex with letter/number
 * boundaries, reducing partial-word matches such as "Book" in "Bookmarks".
 */
/**
 * Localized Latin-script phrases matched against visible button/control names.
 * Each phrase is compiled into a Unicode-aware expression with letter/number
 * boundaries, preventing partial matches such as "Book" inside "Bookmarks".
 */
const latin = {
  pay: [
    "pay(?:ment)?",
    "buy",
    "purchase",
    "check ?out",
    "subscribe",
    "donate",
    "transfer",
    "withdraw",
    "bid",
    "book(?: (?:now|it|this|room|flight|ticket|table).*)?",
    "reserve",
    "order(?: now)?$",
    "(?:place|complete|submit|confirm) (?:your |my |the )?(?:order|booking|payment|purchase)",
    "pagar",
    "comprar",
    "payer",
    "acheter",
    "commander",
    "bezahlen",
    "kaufen",
    "kostenpflichtig",
    "paga",
    "acquista",
    "betalen",
    "kopen",
    "оплатить",
    "купить",
    "zapłać",
    "kup",
  ],
  delete: [
    "delete",
    "remove",
    "erase",
    "trash",
    "discard",
    "uninstall",
    "wipe",
    "destroy",
    "don[’']?t save",
    "clear (?:all|history|data)",
    "empty (?:trash|bin|recycle bin)",
    "(?:close|deactivate) account",
    "reset (?:all|everything|settings|device|this pc)",
    "format (?:disk|drive|card)",
    "eliminar",
    "borrar",
    "supprimer",
    "effacer",
    "löschen",
    "entfernen",
    "excluir",
    "apagar",
    "elimina",
    "verwijderen",
    "удалить",
    "usuń",
  ],
  send: [
    "send",
    "post",
    "publish",
    "share",
    "submit",
    "tweet",
    "invite",
    "enviar",
    "publicar",
    "compartir",
    "compartilhar",
    "envoyer",
    "publier",
    "partager",
    "senden",
    "veröffentlichen",
    "teilen",
    "invia",
    "pubblica",
    "condividi",
    "verzenden",
    "delen",
    "отправить",
    "опубликовать",
    "wyślij",
  ],
  move: ["move", "rename", "new folder with selection", "replace"],
  agree: [
    "allow",
    "authori[sz]e",
    "approve",
    "grant",
    "install",
    "sign(?: (?:now|here|document))?$",
    "deploy",
    "merge",
    "i agree",
  ],
};
/**
 * CJK/Korean/Arabic/Devanagari phrases without whitespace word boundaries.
 * These patterns are checked independently because a Latin-style boundary
 * would not reliably separate words in scripts without spaces.
 */
/**
 * CJK, Korean, Arabic and Devanagari phrases without whitespace word boundaries.
 * These are checked independently because a Latin-style word boundary is not
 * reliable for languages/scripts whose words are not separated by spaces.
 */
const unspaced = {
  pay: /支付|付款|购买|購買|下单|下單|订购|訂購|結帳|结账|結賬|購入|注文|支払|予約する|결제|구매|주문|지불|ادفع|شراء|دفع|भुगतान|खरीद/u,
  delete:
    /删除|刪除|移除|清空|卸载|解除安裝|削除|消去|ゴミ箱|삭제|제거|비우기|حذف|हटाएं|मिटाएं/u,
  send: /发送|發送|傳送|发布|發佈|發布|分享|提交|送信|投稿|共有|公開|보내기|전송|게시|공유|제출|إرسال|نشر|مشاركة|भेजें|साझा/u,
  move: /移动|移動|重命名|重新命名|名前を変更|이동|이름 변경/u,
  agree:
    /授权|授權|允许|允許|批准|安装|安裝|許可|承認|インストール|허용|승인|설치/u,
};
// Compile the local vocabulary once at module load, not on every action.
// Compile localized phrase patterns once at module load.
const patterns = Object.entries(latin).map(([kind, words]) => [
  kind,
  RegExp(
    "(?<![\\p{L}\\p{N}])(?:" + words.join("|") + ")(?![\\p{L}\\p{N}])",
    "iu",
  ),
]);
// These look expensive but only open a page or sort a list.
const harmless =
  /^(?:orders|order (?:by|history)|posts$|bookings$|payments?$|shared|move (?:up|down))/i;
/**
 * Infer a risk category from a visible control name.
 * Known harmless labels are excluded first; otherwise the first matching
 * category in the declared table order wins. Missing/harmless names return null.
 */
/**
 * Infer a consequence category from an accessible control name.
 * Explicit harmless labels are excluded first; otherwise the first matching
 * category in the local vocabulary wins. Missing/harmless names return null.
 */
function named(name) {
  if (!name || harmless.test(name)) return null;
  for (const [kind, pattern] of patterns)
    if (pattern.test(name) || unspaced[kind]?.test(name)) return kind;
  return null;
}

// Matched against a Mac bundle ID or a Windows program name.
/**
 * Foreground application classifiers. These patterns consume an app/window
 * identity supplied by the caller, not a model-provided app name.
 */
/**
 * Foreground application classifiers. These patterns consume app/window IDs
 * supplied by the desktop layer, not a model-provided application description.
 */
const terminals =
  /terminal|iterm|warp|ghostty|kitty|alacritty|wezterm|hyper|tabby|rio\\b|^(?:cmd|powershell|pwsh|conhost|wsl|bash|putty|mintty|openconsole)(?:\\.exe)?$|vscode|^code(?: - insiders)?(?:\\.exe)?$|cursor|todesktop|windsurf|vscodium|zed|jetbrains|idea64|pycharm|webstorm/i;
const messengers =
  /mobilesms|whatsapp|telegram|signal|slack|discord|teams|messenger|wechat|xinwechat|line\\b|kakao|viber|skype|zoom|lark|feishu|dingtalk/i;
const mail = /apple\\.mail|outlook|thunderbird|spark|airmail|olk(?:\\.exe)?$/i;
const files = /apple\\.finder|^explorer(?:\\.exe)?$/i;

const editing =
  /^(?:shift\\+)?(?:tab|escape|left|right|up|down|home|end|pageup|pagedown|backspace|[a-z0-9,./=[\\]-])$/i;
const commands =
  /^(?:primary|ctrl|alt|shift)(?:\\+(?:primary|ctrl|alt|shift))?\\+(?:tab|left|right|up|down|home|end|pageup|pagedown|[a-z0-9,./=[\\]-])$/i;

// Return and Space press whatever is focused, so they need to know where.
/**
 * Classify Enter/Space/newline effects based on the active application.
 * Without a known app the effect is unknown. Terminal Enter may run a command;
 * messenger Enter may send a message; other apps are unknown unless the model
 * explicitly declared effect:none.
 */
/**
 * Classify Enter, Space or a typed line break in the current app.
 * Unknown app identity is conservative: the effect is "unknown". A terminal
 * maps submission to "run", a messenger to "send"; in other apps a declared
 * non-none effect remains unknown, while effect:none needs no extra category.
 */
function submits(step, app) {
  if (!app) return "unknown";
  if (terminals.test(app.id)) return "run";
  if (messengers.test(app.id)) return "send";
  return step.effect === "none" ? null : "unknown";
}
/**
 * Infer the consequence of one normalized keyboard chord.
 *
 * Enter/Space, Enter-modified chords, deletion keys, mail archive/send chord,
 * cut/move-like chord, and terminal paste receive special handling. Ordinary
 * editing/navigation shortcuts return null. Chords outside the known grammar
 * are marked unknown so the caller can request a human review.
 */
/**
 * Infer the consequence of one normalized key chord.
 * Submission keys, modified Enter, delete/backspace, mail Ctrl/Cmd+Shift+D and
 * paste/cut combinations receive special handling. Ordinary editing/navigation
 * keys return null; combinations outside the recognized chord grammar become
 * "unknown" so the higher-level guard can require review.
 */
function key(step, app, platform) {
  const chord = step.text.toLowerCase();
  if (chord === "enter" || chord === "space") return submits(step, app);
  if (chord === "shift+enter") return null;
  if (/\\+enter$/.test(chord)) return "send";
  if (/(?:^|\\+)(?:delete|backspace)$/.test(chord)) {
    if (chord === "backspace") return null;
    if (
      chord === "delete" &&
      (platform === "darwin" || (app && !files.test(app.id)))
    )
      return null;
    return "delete";
  }
  if (!commands.test(chord)) return editing.test(chord) ? null : "unknown";
  // Match the held keys, without changing the chord shown or sent. Keep
  // unfamiliar combinations above on the stricter "unknown" review path.
  const modifiers = chord.split("+");
  const key = modifiers.pop();
  const ctrl = modifiers.includes("ctrl");
  const primary =
    modifiers.includes("primary") || (platform !== "darwin" && ctrl);
  if (
    key === "d" &&
    primary &&
    modifiers.includes("shift") &&
    mail.test(app?.id)
  )
    return "send";
  if (key === "v" && primary && modifiers.includes("alt")) return "move";
  // A pasted line break runs the command in front of it.
  if (
    key === "v" &&
    (primary || ctrl) &&
    !modifiers.includes("alt") &&
    (!app || terminals.test(app.id))
  )
    return app ? "run" : "unknown";
  return null;
}

// The name of a file, a message or another entry in a list is content. It says
// nothing about what a click does.
/**
 * Treat a list item's accessible name as content rather than an action label.
 * A message/file/list entry named "Delete" does not prove that clicking it
 * deletes something; other roles can still provide control-name evidence.
 */
/**
 * Exclude list-item names from control-name inference.
 * A file/message named "Delete" or "Send" is content, not evidence about what
 * selecting that row will do.
 */
const command = (item) => (item?.role === "listitem" ? null : item);

// Returns why this step could cost something, or null if it couldn't.
/**
 * Return the strongest risk category implied by one action, or null.
 *
 * record is classified directly. A model-declared effect is added to local
 * findings, but cannot suppress them. Clicks consult the visible control name;
 * unnamed/unavailable click targets can become unknown. Press and newline-type
 * actions are classified using the app-specific key/submission rules.
 */
/**
 * Return the strongest risk classification for one action, or null.
 * Record is classified directly; declared model effects are additional evidence.
 * Click/double-click names are inspected locally; unnamed/unavailable click
 * targets may be unknown. Press and newline-containing type actions use the
 * app-specific keyboard/submission rules above.
 */
function cost(step, { item: target, app, platform = process.platform } = {}) {
  const found = [];
  const item = command(target);
  const { action } = step;
  if (action === "record") found.push("record");
  if (declared.includes(step.effect)) found.push(step.effect);
  if (action === "click" || action === "double_click") {
    const kind = named(item?.name);
    if (kind) found.push(kind);
    // Nothing on this computer or in the request says what this click does.
    else if (!item && step.effect !== "none") found.push("unknown");
  }
  if (action === "press") found.push(key(step, app, platform));
  if (action === "type" && /[\\r\\n]/.test(step.text))
    found.push(submits(step, app));
  return (
    order.find((kind) => found.includes(kind)) ||
    (found.includes("unknown") ? "unknown" : null)
  );
}

// A video playing on this computer could say “Allow”. Money, deletion and
// terminal commands need a hand, and so does a click nobody can name.
/**
 * Decide whether the action should require the user's physical confirmation.
 * Payment/deletion/command/unknown classifications always require a hand;
 * a click on an item that is not a recognized control also requires a hand.
 * This does not decide every review case—the higher-level Guard also considers
 * visible target identity, mode, and whether an action is reversible.
 */
/**
 * Decide when the high-level guard requires physical confirmation.
 * Payment, deletion, command execution and unknown consequences always require
 * a hand. A click on an item that is not recognized as a command/control also
 * requires a hand. Other review policies are handled by controls/guard.js.
 */
function needsHand(step, kind, item) {
  return (
    ["pay", "delete", "run", "unknown"].includes(kind) ||
    (step.action.includes("click") && !command(item))
  );
}
module.exports = { cost, effects, named, needsHand };
