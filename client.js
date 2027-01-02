// Generated from src/client/ by npm run build.
window.__ModuleLoader__.load({ id: "dsh-session-selection-export", factory(require) {
const module = { exports: {} };
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.js
var index_exports = {};
__export(index_exports, {
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);
var import_react4 = __toESM(require("react"), 1);

// src/client/locale.js
var zh = {
  "views.export": "\u5BFC\u51FA\u6240\u9009",
  "panel.title": "\u5BFC\u51FA\u6240\u9009",
  "panel.subtitle": "\u4F1A\u8BDD\uFF1A{id}",
  "panel.all": "\u5168\u9009/\u5168\u4E0D\u9009",
  "panel.human": "\u4EBA\u7C7B\u53D1\u8A00",
  "panel.assistant": "\u52A9\u624B\u56DE\u7B54",
  "panel.reasoning": "DSH \u601D\u8003\u94FE",
  "panel.system": "\u7CFB\u7EDF\u5168\u9009",
  "panel.prompts": "\u63D0\u793A\u8BCD\u4E0E\u4E0A\u4E0B\u6587",
  "panel.tools": "\u5DE5\u5177",
  "panel.runtime": "\u8FD0\u884C\u8BB0\u5F55",
  "panel.chatSelections": "\u5E38\u7528\u9009\u62E9",
  "panel.systemSelections": "\u7CFB\u7EDF\u5185\u5BB9\u9009\u62E9",
  "panel.selectFormat": "\u5BFC\u51FA\u4E3A",
  "panel.uploads": "\u9644\u5E26\u7528\u6237\u4E0A\u4F20\u7684\u6587\u4EF6",
  "panel.uploadHint": "\u5C06\u5DF2\u9009\u7528\u6237\u6D88\u606F\u7684\u56FE\u7247\u548C\u6587\u4EF6\u5D4C\u5165 HTML\uFF0C\u652F\u6301\u79BB\u7EBF\u67E5\u770B\u548C\u4E0B\u8F7D",
  "panel.export": "\u5BFC\u51FA",
  "panel.turn": "\u7B2C {n} \u8F6E",
  "panel.sessionContext": "\u4F1A\u8BDD\u7EA7\u8BB0\u5F55",
  "panel.close": "\u5173\u95ED",
  "panel.groupUser": "\u7528\u6237",
  "panel.groupSystem": "\u7CFB\u7EDF",
  "panel.groupReply": "\u56DE\u590D",
  "panel.emptyGroup": "\u65E0\u8BB0\u5F55",
  "panel.noEntries": "\u6B64\u4F1A\u8BDD\u6CA1\u6709\u53EF\u5BFC\u51FA\u7684\u6761\u76EE\u3002",
  "panel.loading": "\u6B63\u5728\u8BFB\u53D6\u4F1A\u8BDD\u65E5\u5FD7\u2026",
  "panel.error": "\u8BFB\u53D6\u4F1A\u8BDD\u65E5\u5FD7\u5931\u8D25\uFF1A{reason}",
  "panel.noUploads": "\u5F53\u524D\u9009\u533A\u6CA1\u6709\u7528\u6237\u4E0A\u4F20\u7684\u6587\u4EF6",
  "panel.saved": "\u5DF2\u5BFC\u51FA\u5230 {path}",
  "panel.requested": "\u5DF2\u8BF7\u6C42\u4E0B\u8F7D",
  "panel.failed": "\u5BFC\u51FA\u5931\u8D25\uFF1A{reason}",
  "kind.user": "\u7528\u6237\u63D0\u95EE",
  "kind.assistant": "\u52A9\u624B\u56DE\u7B54",
  "kind.reasoning": "\u601D\u8003\u94FE",
  "kind.tool": "\u5DE5\u5177\u8C03\u7528",
  "kind.prompt": "\u63D0\u793A\u8BCD",
  "kind.runtime": "\u8FD0\u884C\u8BB0\u5F55",
  "kind.attachment": "\u9644\u4EF6\u539F\u4EF6",
  "format.md": "Markdown (.md)",
  "format.html": "HTML (.html)"
};
var en = {
  "views.export": "Export selected",
  "panel.title": "Export selected",
  "panel.subtitle": "Session: {id}",
  "panel.all": "All / none",
  "panel.human": "Human messages",
  "panel.assistant": "Assistant answers",
  "panel.reasoning": "DSH reasoning",
  "panel.system": "All system entries",
  "panel.prompts": "Prompts & context",
  "panel.tools": "Tools",
  "panel.runtime": "Run events",
  "panel.chatSelections": "Common selections",
  "panel.systemSelections": "System selections",
  "panel.selectFormat": "Export as",
  "panel.uploads": "Include user uploads",
  "panel.uploadHint": "Embed selected user uploads in HTML for offline viewing and download",
  "panel.export": "Export",
  "panel.turn": "Turn {n}",
  "panel.sessionContext": "Session records",
  "panel.close": "Close",
  "panel.groupUser": "User",
  "panel.groupSystem": "System",
  "panel.groupReply": "Reply",
  "panel.emptyGroup": "No entry",
  "panel.noEntries": "This session has no exportable entries.",
  "panel.loading": "Reading session log\u2026",
  "panel.error": "Could not read the session log: {reason}",
  "panel.noUploads": "No user uploads selected",
  "panel.saved": "Exported to {path}",
  "panel.requested": "Download requested",
  "panel.failed": "Export failed: {reason}",
  "kind.user": "User message",
  "kind.assistant": "Assistant answer",
  "kind.reasoning": "Reasoning",
  "kind.tool": "Tool call",
  "kind.prompt": "Prompt",
  "kind.runtime": "Run event",
  "kind.attachment": "Attachment",
  "format.md": "Markdown (.md)",
  "format.html": "HTML (.html)"
};

// src/client/styles.js
var styles = {
  panel: { display: "flex", flexDirection: "column", height: "100%", boxSizing: "border-box", color: "var(--dsw-alias-label-primary)", background: "var(--dsw-alias-bg-base)" },
  head: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 16px",
    borderBottom: "1px solid var(--dsw-alias-border-l2)"
  },
  headActions: { display: "flex", flexShrink: 0, gap: 8 },
  sessionLabel: {
    flex: 1,
    minWidth: 0,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    fontSize: "12px",
    color: "var(--dsw-alias-label-secondary)"
  },
  bulk: { display: "grid", gap: 6, padding: "10px 16px", minWidth: 0, borderBottom: "1px solid var(--dsw-alias-border-l1)" },
  bulkRow: { display: "flex", alignItems: "center", gap: 8, minWidth: 0, overflowX: "auto", padding: "2px" },
  list: { flex: 1, overflow: "auto", padding: "8px 16px" },
  turn: { paddingBlock: 8, borderBottom: "1px solid var(--dsw-alias-border-l2)" },
  turnLabel: { fontSize: "13px", fontWeight: 600 },
  systemCount: { fontSize: "12px", color: "var(--dsw-alias-label-secondary)" },
  row: { display: "flex", alignItems: "center", gap: "8px", padding: "4px 8px 4px 18px", boxSizing: "border-box", borderRadius: "6px" },
  rowText: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: "13px" },
  badge: { flex: "0 0 auto", fontSize: "11px", padding: "2px 6px", borderRadius: "10px", background: "var(--dsw-alias-card-fill)", color: "var(--dsw-alias-label-secondary)" },
  center: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--dsw-alias-label-secondary)" },
  footer: { display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", borderTop: "1px solid var(--dsw-alias-border-l2)", whiteSpace: "nowrap" },
  primary: { padding: "7px 16px", borderRadius: "6px", border: "none", background: "var(--dsw-alias-button-primary-fill)", color: "var(--dsw-alias-label-primary-foreground)", cursor: "pointer" },
  notice: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", fontSize: "12px", color: "var(--dsw-alias-label-secondary)" }
};
var pickerCss = `
  .exp-notice { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @keyframes exp-reveal {
    from { opacity: 0; clip-path: inset(0 100% 0 0); }
    to { opacity: 1; clip-path: inset(0); }
  }
  @media (prefers-reduced-motion: no-preference) {
    .exp-notice, .exp-message { animation: exp-reveal 240ms cubic-bezier(.2,.75,.25,1); }
  }
  .exp-format { position: relative; width: 135px; }
  .exp-format button {
    display: flex; align-items: center; justify-content: space-between;
    width: 100%; box-sizing: border-box; height: 32px; padding: 0 9px;
    border: none; border-radius: 6px; background: transparent;
    color: inherit; font-size: 13px; cursor: pointer;
  }
  .exp-format > button, .exp-format [role=menu] {
    background: var(--dsw-alias-bg-base); border-radius: 10px;
    border: 1px solid var(--dsw-alias-border-l2);
  }
  .exp-format > button[aria-expanded=true] { border-color: var(--exp-selection-ink); }
  .exp-format > button:enabled::after {
    content: ''; width: 6px; height: 6px; border: solid currentColor; border-width: 0 1.5px 1.5px 0;
    transform: translateY(-2px) rotate(45deg); transition: transform 180ms;
  }
  .exp-format > button[aria-expanded=true]::after { transform: translateY(2px) rotate(225deg); }
  .exp-format [role=menu] {
    position: absolute; bottom: calc(100% + 6px); left: 0; width: 100%; z-index: 2;
    box-sizing: border-box; padding: 4px; box-shadow: 0 4px 16px #0002;
    transform: translateY(10px); opacity: 0; visibility: hidden; pointer-events: none;
    transition: transform 180ms ease, opacity 180ms ease, visibility 180ms;
  }
  .exp-format [aria-hidden=false] {
    visibility: visible; opacity: 1; transform: translateY(0); pointer-events: auto;
  }
  .exp-format [aria-checked=true] { color: var(--exp-selection-ink); }
  .exp-format [aria-checked=true]::after { content: '\u2713'; }
  .exp-format button:enabled:hover { background: var(--dsw-alias-interactive-bg-hover); }
  .exp-uploads { margin-left: auto; display: flex; align-items: center; gap: 10px; font-size: 13px; cursor: pointer; }
  @media (max-width: 575px) {
    .exp-uploads { font-size: 0; gap: 0; }
  }
  .exp-uploads input {
    appearance: none; width: 34px; height: 20px; padding: 3px; margin: 0;
    box-sizing: border-box; background: var(--dsw-alias-label-secondary); border-radius: 8px;
    cursor: pointer; transition: background 180ms;
  }
  .exp-uploads input::before {
    content: ''; display: block; width: 14px; height: 14px; background: white;
    border-radius: 5px; transition: transform 180ms ease;
  }
  .exp-uploads input:checked { background: var(--exp-selection-ink); }
  .exp-uploads input:checked::before { transform: translateX(14px); }
  .exp-uploads:has(:disabled), .exp-format button:disabled { opacity: .55; cursor: default; }
  @media (prefers-reduced-motion: reduce) {
    .exp-format [role=menu], .exp-format > button::after, .exp-uploads input, .exp-uploads input::before { transition: none; }
  }

            .exp-toggle { padding: 5px 10px; font-size: 12px; border-radius: 14px;
              border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1);
              color: var(--dsw-alias-label-primary); cursor: pointer; }
            .exp-toggle:hover { background: var(--dsw-alias-interactive-bg-hover); }
            .exp-toggle { flex: 0 0 auto; white-space: nowrap; }
            .exp-toggle[aria-pressed="mixed"] { border-color: var(--exp-selection-ink); }
            .exp-toggle[aria-pressed="true"] { border-color: var(--exp-selection-ink);
              background: var(--exp-selection-ink); color: var(--dsw-alias-label-primary-foreground); }
            .exp-picker { position: fixed; inset: 0; margin: auto; padding: 0;
              --exp-selection-ink: var(--dsw-alias-brand-primary, var(--dsw-alias-state-business-primary));
              box-sizing: border-box; width: min(640px, calc(100vw - 48px)); height: calc(100dvh - 72px);
              max-width: none; max-height: none; overflow: hidden; border-radius: 12px;
              border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1);
              color: var(--dsw-alias-label-primary); box-shadow: 0 12px 32px #0003; }
  .exp-picker::backdrop { background: #0004; }
  @media (prefers-reduced-motion: no-preference) {
    .exp-picker[open] {
      opacity: 1; transform: translateY(0);
      transition: transform 240ms ease-out, opacity 240ms ease-out;
    }
    .exp-picker[open]::backdrop { transition: background-color 240ms ease-out; }
    .exp-picker[open][data-closing] {
      opacity: 0; transform: translateY(-12px); pointer-events: none;
      transition-timing-function: ease-in;
    }
    .exp-picker[open][data-closing]::backdrop { background-color: transparent; transition-timing-function: ease-in; }
    @starting-style {
      .exp-picker[open] { opacity: 0; transform: translateY(-12px); }
      .exp-picker[open]::backdrop { background-color: transparent; }
    }
  }
            .exp-turn { --exp-branch: color-mix(in srgb, var(--dsw-alias-label-secondary) 48%, transparent);
              --exp-indent: 21px; --exp-mid: 16px; }
            .exp-tree-row { position: relative; height: calc(2 * var(--exp-mid)); }
            label.exp-tree-row { cursor: pointer; }
            .exp-tree-check { position: absolute; display: grid; place-items: center; inset-inline-start: -4px;
              inset-block: 0; width: 21px; z-index: 1; }
            .exp-tree-check input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0;
              padding: 0; opacity: 0; cursor: pointer; }
            .exp-tree-dot { position: relative; width: 10px; height: 10px; box-sizing: border-box; border: 1px solid var(--exp-branch);
              border-radius: 50%; background: var(--dsw-alias-bg-base, var(--dsw-alias-bg-layer-1)); pointer-events: none;
              transition: border-color 180ms ease; }
            .exp-tree-dot::after { content: ''; position: absolute; inset: -0.5px; border-radius: 50%; background: var(--exp-selection-ink);
              transform: scale(0); clip-path: inset(0); transition: transform 180ms ease-out, clip-path 180ms ease-out; }
            .exp-tree-check input:is(:checked, :indeterminate) + .exp-tree-dot { border-color: var(--exp-selection-ink); }
            .exp-tree-check input:is(:checked, :indeterminate) + .exp-tree-dot::after { transform: scale(1); }
            .exp-tree-check input:indeterminate + .exp-tree-dot::after { clip-path: inset(0 50% 0 0); }
            .exp-tree-check input:focus-visible + .exp-tree-dot { outline: 2px solid var(--exp-selection-ink); outline-offset: 3px; }
            .exp-tree-check input:disabled { cursor: default; }
            .exp-tree-check input:disabled + .exp-tree-dot { opacity: 0.55; }
            @media (prefers-reduced-motion: reduce) {
              .exp-tree-dot, .exp-tree-dot::after { transition: none; }
            }
            .exp-tree-parent::before { content: ''; position: absolute; inset-inline-start: 6px; inset-block: var(--exp-mid) 0;
              border-inline-start: 1px solid var(--exp-branch); pointer-events: none; }
            .exp-tree-children { padding: 0; padding-inline-start: var(--exp-indent); margin: 0; list-style: none; }
            .exp-tree-children > li { position: relative; }
            .exp-tree-children > li::before, .exp-tree-children > li:not(:last-child)::after { content: ''; position: absolute;
              inset-inline-start: calc(6px - var(--exp-indent)); pointer-events: none; }
            .exp-tree-children > li::before { inset-block: 0; border-inline-start: 1px solid var(--exp-branch); }
            .exp-tree-children > li:not(:last-child)::after { inset-block-start: var(--exp-mid); width: var(--exp-indent);
              border-block-start: 1px solid var(--exp-branch); }
            .exp-tree-children > li:last-child::before { inset-block-end: auto; height: var(--exp-mid); width: var(--exp-indent);
              box-sizing: border-box; border-block-end: 1px solid var(--exp-branch); border-end-start-radius: 4px; }
            .exp-tree-trigger { display: inline-flex; align-items: center; gap: 8px; padding: 2px 5px 2px 0;
              background: transparent; border: 0; border-radius: 5px; color: inherit; font: inherit; cursor: pointer; }
            .exp-tree-trigger:hover { background: var(--dsw-alias-interactive-bg-hover); }
            .exp-system-caret { display: inline-grid; width: 12px; place-items: center; color: var(--dsw-alias-label-secondary); }
            .exp-tree-trigger[aria-expanded="true"] .exp-system-caret { transform: rotate(90deg); }
          `;

// src/client/panel.js
var import_react3 = __toESM(require("react"), 1);

// src/route.js
var EXPORT_SESSION_ROUTE = "/api/export-selection/session";

// src/client/format.js
function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}
function exportAttachment(entry) {
  const name = escapeHtml(entry.title);
  const url = escapeHtml(entry.dataUrl);
  const link = `<a href="${url}" download="${name}">${name}</a>`;
  return entry.dataUrl.startsWith("data:image/") ? `<img src="${url}" alt="${name}" style="max-width:100%;height:auto"><br>${link}` : link;
}
function entryBody(text, html) {
  const lines = String(text).split(/\r\n?|\n/);
  const blocks = [];
  let code = null;
  let paragraph = [];
  function flush() {
    if (paragraph.length) blocks.push({ text: paragraph.join("\n") });
    paragraph = [];
  }
  for (const line of lines) {
    const fence = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (code) {
      code.lines.push(line);
      if (fence && fence[1][0] === code.marker[0] && fence[1].length >= code.marker.length && !fence[2].trim()) {
        code.closed = true;
        code = null;
      }
      continue;
    }
    if (fence) {
      flush();
      code = { marker: fence[1], lines: [line] };
      blocks.push(code);
      continue;
    }
    const heading = line.match(/^ {0,3}(#{1,6})(?:[ \t]+|$)(.*)$/);
    const underline = line.match(/^ {0,3}(=+|-+)[ \t]*$/);
    if (heading) {
      flush();
      blocks.push({ level: heading[1].length, text: heading[2] });
    } else if (underline && paragraph.at(-1)?.trim() && !/^(?:    |\t| {0,3}[-*+>] )/.test(paragraph.at(-1))) {
      const title = paragraph.pop();
      flush();
      blocks.push({ level: underline[1][0] === "=" ? 1 : 2, text: title.trim() });
    } else {
      paragraph.push(line);
    }
  }
  flush();
  const levels = [...new Set(blocks.filter((b) => b.level).map((b) => b.level))].sort();
  return blocks.map((block) => {
    if (block.marker) {
      if (!html) return block.lines.concat(block.closed ? [] : [block.marker]).join("\n");
      const body = block.lines.slice(1, block.closed ? -1 : void 0).join("\n");
      return "<pre><code>" + escapeHtml(body) + "</code></pre>";
    }
    if (!block.level) return html ? markdownBlockToHtml(block.text) : block.text;
    const depth = 4 + levels.indexOf(block.level);
    if (depth > 6) {
      return html ? "<p><strong>" + inlineMarkdown(block.text) + "</strong></p>" : "**" + block.text + "**";
    }
    if (!html) return "#".repeat(depth) + " " + block.text;
    return "<h" + depth + ">" + inlineMarkdown(block.text) + "</h" + depth + ">";
  }).join("\n");
}
function formatMarkdown(title, turns, selected, label = (kind) => kind) {
  const lines = [`# ${String(title ?? "").replace(/[\r\n]+/g, " ").trim() || "Untitled Session"}`];
  for (const turn of turns) {
    const chosen = turn.entries.filter((entry) => selected[entry.id] === true);
    if (chosen.length === 0) continue;
    lines.push(`## Turn ${String(turn.number)}`);
    for (const entry of chosen) {
      lines.push(`### ${escapeHtml(label(entry.kind))}: ${escapeHtml(entry.title)}`);
      lines.push(entry.dataUrl ? exportAttachment(entry) : entryBody(entry.text, false));
    }
  }
  return `${lines.join("\n\n").trimEnd()}
`;
}
function inlineMarkdown(text) {
  return escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}
function markdownBlockToHtml(text) {
  return text.trim().split(/\n\n+/).filter(Boolean).map((block) => "<p>" + inlineMarkdown(block).replace(/\n/g, "<br>") + "</p>").join("\n");
}
function formatHtml(title, turns, selected, label) {
  const body = [];
  for (const turn of turns) {
    const chosen = turn.entries.filter((entry) => selected[entry.id] === true);
    if (chosen.length === 0) continue;
    body.push(`<h2>Turn ${escapeHtml(turn.number)}</h2>`);
    for (const entry of chosen) {
      body.push(`<h3>${escapeHtml(label(entry.kind))}: ${escapeHtml(entry.title)}</h3>`);
      body.push(entry.dataUrl ? exportAttachment(entry) : entryBody(entry.text, true));
    }
  }
  return `<!doctype html>
<html lang="zh">
<head>
<meta charset="utf-8">
<title>${escapeHtml(title)}</title>
<style>
body{font-family:system-ui,sans-serif;max-width:860px;margin:2rem auto;padding:0 1rem;line-height:1.6}
h1,h2,h3{line-height:1.3}
pre{background:#f4f4f5;padding:1rem;overflow:auto;border-radius:6px}
code{font-family:ui-monospace,monospace}
</style>
</head>
<body>
<h1>${escapeHtml(title)}</h1>
${body.join("\n")}
</body>
</html>
`;
}

// src/client/export.js
function sessionUrl(sessionId, attachment) {
  const params = new URLSearchParams({ sessionId });
  if (attachment) params.set("attachment", attachment);
  return EXPORT_SESSION_ROUTE.slice(1) + "?" + params;
}
async function fetchAttachment(sessionId, entry) {
  const response = await fetch(sessionUrl(sessionId, entry.id));
  if (!response.ok) throw new Error(entry.title + " \xB7 HTTP " + response.status);
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ ...entry, dataUrl: String(reader.result) });
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
function exportName(project, title, format, now = /* @__PURE__ */ new Date()) {
  function clean(value, limit) {
    const safe = String(value ?? "").replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").trim();
    return Array.from(safe).slice(0, limit).join("").replace(/[. ]+$/, "");
  }
  const pad = (n) => String(n).padStart(2, "0");
  const date = String(now.getFullYear()) + pad(now.getMonth() + 1) + pad(now.getDate());
  const time = [now.getHours(), now.getMinutes(), now.getSeconds()].map(pad).join("");
  return [clean(project, 32), clean(title, 72) || "Untitled", date, time].filter(Boolean).join("-") + "." + format;
}
async function saveSelection({ sessionId, sessionTitle, projectName, turns, selected, format, fileActions, t }) {
  const title = sessionTitle || String(sessionId);
  const exportTurns = [];
  for (const turn of turns) {
    const entries = [];
    for (const entry of turn.entries) {
      if (selected[entry.id] !== true) continue;
      entries.push(entry.kind === "attachment" ? await fetchAttachment(sessionId, entry) : entry);
    }
    if (entries.length) exportTurns.push({ ...turn, entries });
  }
  const label = (kind) => t("kind." + kind);
  const content = format === "html" ? formatHtml(title, exportTurns, selected, label) : formatMarkdown(title, exportTurns, selected, label);
  const blob = new Blob([content], { type: format === "html" ? "text/html" : "text/markdown" });
  const name = exportName(projectName, title, format);
  const source = {
    url: `data:${format === "html" ? "text/html" : "text/markdown"};charset=utf-8,${encodeURIComponent(content)}`,
    read: () => Promise.resolve(blob),
    name,
    mediaType: format === "html" ? "text/html" : "text/markdown"
  };
  if (fileActions !== void 0) {
    const result = await fileActions.save(source, fileActions.canSaveAs ? "saveAs" : "download");
    if (result.status === "saved") return { status: "saved", path: result.path };
    if (result.status === "requested") return { status: "requested" };
  } else {
    const link = document.createElement("a");
    const objectUrl = URL.createObjectURL(blob);
    link.href = objectUrl;
    link.download = name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 6e4);
    return { status: "requested" };
  }
}

// src/client/selection.js
var isSystemEntry = (entry) => entry.kind !== "user" && entry.kind !== "assistant";
var CHAT_SELECTIONS = [
  ["panel.human", (entry) => entry.kind === "user"],
  ["panel.assistant", (entry) => entry.kind === "assistant"],
  ["panel.reasoning", (entry) => entry.kind === "reasoning"]
];
var SYSTEM_SELECTIONS = [
  ["panel.system", isSystemEntry],
  ["panel.prompts", (entry) => entry.kind === "prompt"],
  ["panel.tools", (entry) => entry.kind === "tool"],
  ["panel.runtime", (entry) => entry.kind === "runtime"]
];
function messageOf(error) {
  return error instanceof Error ? error.message : String(error);
}
function chosenCount(selected) {
  return Object.values(selected).filter((value) => value === true).length;
}

// src/client/format-picker.js
var import_react = __toESM(require("react"), 1);
var h = import_react.default.createElement;
function FormatPicker({ format, setFormat, locked, t }) {
  const [open, setOpen] = import_react.default.useState(false);
  const trigger = import_react.default.useRef(null);
  const root = import_react.default.useRef(null);
  const value = locked ? "html" : format;
  import_react.default.useEffect(() => {
    if (!open) return;
    function outside(event) {
      if (!root.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  function close() {
    setOpen(false);
    trigger.current.focus();
  }
  function navigate(event) {
    if (open && event.key === "Escape") {
      event.preventDefault();
      close();
    }
    if (locked || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    setOpen(true);
    const options = root.current.querySelectorAll('[role="menuitemradio"]');
    const index = Array.from(options).indexOf(event.target);
    const next = index < 0 ? Number(event.key === "ArrowUp") : 1 - index;
    requestAnimationFrame(() => options[next].focus());
  }
  return h(
    "div",
    {
      ref: root,
      className: "exp-format",
      onKeyDown: navigate,
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }
    },
    h("button", {
      ref: trigger,
      type: "button",
      disabled: locked,
      "aria-expanded": open,
      "aria-haspopup": "menu",
      "aria-label": t("panel.selectFormat") + " " + t("format." + value),
      onClick: () => setOpen(!open)
    }, t("format." + value)),
    h(
      "div",
      { role: "menu", "aria-label": t("panel.selectFormat"), "aria-hidden": !open },
      ["md", "html"].map((option) => h("button", {
        key: option,
        type: "button",
        role: "menuitemradio",
        tabIndex: open ? 0 : -1,
        "aria-checked": option === value,
        onClick: () => {
          setFormat(option);
          close();
        }
      }, t("format." + option)))
    )
  );
}

// src/client/turn-picker.js
var import_react2 = __toESM(require("react"), 1);
var h2 = import_react2.default.createElement;
function firstSentence(text) {
  const firstLine = text.trim().split(/\r?\n/, 1)[0];
  return firstLine.match(/^.*?(?:[。！？!?]|\.(?=\s|$)|$)/u)?.[0] ?? firstLine;
}
function TurnPicker({ turn, selected, toggle, t }) {
  const [expanded, setExpanded] = import_react2.default.useState(false);
  const branchId = import_react2.default.useId();
  function checkbox(entries, label) {
    const ids = entries.map((entry) => entry.id);
    const checked = ids.length > 0 && ids.every((id) => selected[id] === true);
    const partial = !checked && ids.some((id) => selected[id] === true);
    return h2(
      "span",
      { className: "exp-tree-check" },
      h2("input", {
        type: "checkbox",
        checked,
        disabled: !ids.length,
        "aria-label": label,
        ref: (node) => {
          if (node) node.indeterminate = partial;
        },
        onChange: () => toggle(ids, !checked)
      }),
      h2("span", { className: "exp-tree-dot", "aria-hidden": true })
    );
  }
  function previewRow(entries, label, entry = entries[0]) {
    const sentence = entry ? firstSentence(entry.text) : "";
    const preview = entry ? sentence + (sentence !== entry.text.trim() ? "\u2026" : "") : t("panel.emptyGroup");
    return h2(
      "label",
      { className: "exp-tree-row", style: styles.row },
      checkbox(entries, label),
      h2("span", { style: styles.badge }, label),
      h2("span", { style: styles.rowText, title: sentence }, preview)
    );
  }
  const user = turn.entries.filter((entry) => entry.kind === "user");
  const replies = turn.entries.filter((entry) => entry.kind === "assistant");
  const system = turn.entries.filter(isSystemEntry);
  const turnLabel = turn.number ? t("panel.turn", { n: String(turn.number) }) : t("panel.sessionContext");
  const systemLabel = t("panel.groupSystem");
  return h2(
    "section",
    { className: "exp-turn", style: styles.turn },
    h2(
      "label",
      { className: "exp-tree-row exp-tree-parent", style: { ...styles.row, ...styles.turnLabel } },
      checkbox(turn.entries, turnLabel),
      turnLabel
    ),
    h2(
      "ul",
      { className: "exp-tree-children" },
      turn.number ? h2("li", null, previewRow(user, t("panel.groupUser"))) : null,
      h2(
        "li",
        null,
        h2(
          "div",
          { className: "exp-tree-row" + (expanded ? " exp-tree-parent" : ""), style: styles.row },
          checkbox(system, systemLabel),
          system.length ? h2(
            "button",
            {
              type: "button",
              className: "exp-tree-trigger",
              "aria-expanded": expanded,
              "aria-controls": branchId,
              onClick: () => setExpanded((value) => !value)
            },
            h2("span", { style: styles.badge }, systemLabel),
            h2("span", { style: styles.systemCount }, system.length),
            h2("span", { className: "exp-system-caret", "aria-hidden": true }, "\u203A")
          ) : h2(
            import_react2.default.Fragment,
            null,
            h2("span", { style: styles.badge }, systemLabel),
            h2("span", { style: styles.rowText }, t("panel.emptyGroup"))
          )
        ),
        h2(
          "ul",
          { id: branchId, className: "exp-tree-children", hidden: !expanded },
          expanded ? system.map((entry) => h2(
            "li",
            { key: entry.id },
            h2(
              "label",
              { className: "exp-tree-row", style: styles.row },
              checkbox([entry], entry.title),
              h2("span", { style: styles.badge }, t(`kind.${entry.kind}`)),
              h2("span", { style: styles.rowText, title: entry.title }, entry.title)
            )
          )) : null
        )
      ),
      turn.number ? h2("li", null, previewRow(replies, t("panel.groupReply"), replies.at(-1))) : null
    )
  );
}

// src/client/panel.js
var h3 = import_react3.default.createElement;
function Panel({ sessionId, t, fileActions, onClose, useLocaleRevision: useLocaleRevision2 }) {
  useLocaleRevision2();
  const [state, setState] = import_react3.default.useState({ phase: "loading", turns: [] });
  const [selected, setSelected] = import_react3.default.useState({});
  const [format, setFormat] = import_react3.default.useState("md");
  const [locked, setIncludeUploads] = import_react3.default.useState(false);
  const [notice, setNotice] = import_react3.default.useState("");
  const [attempt, setAttempt] = import_react3.default.useState(0);
  const [busy, setBusy] = import_react3.default.useState(false);
  import_react3.default.useEffect(() => {
    let alive = true;
    setState({ phase: "loading", turns: [] });
    setSelected({});
    setNotice("");
    const controller = new AbortController();
    const url = sessionUrl(sessionId);
    fetch(url, { method: "GET", signal: controller.signal }).then(async (response) => {
      if (!response.ok) {
        const detail = await response.text().catch(() => "");
        throw new Error(`HTTP ${response.status}${detail === "" ? "" : ` ${detail}`}`);
      }
      return response.json();
    }).then((log) => {
      if (alive) setState({ phase: "ready", turns: log.turns ?? [], title: log.session?.title, projectName: log.session?.projectName });
    }).catch((error) => {
      if (alive && !controller.signal.aborted) {
        setState({ phase: "error", turns: [], reason: messageOf(error) });
      }
    });
    return () => {
      alive = false;
      controller.abort();
    };
  }, [sessionId]);
  const turns = import_react3.default.useMemo(() => state.turns.map((turn) => ({
    ...turn,
    entries: turn.entries.filter((entry) => !entry.userEntryId)
  })), [state.turns]);
  const entries = import_react3.default.useMemo(() => turns.flatMap((turn) => turn.entries), [turns]);
  const uploads = import_react3.default.useMemo(
    () => state.turns.flatMap((turn) => turn.entries.filter((entry) => entry.userEntryId && selected[entry.userEntryId])),
    [state.turns, selected]
  );
  function toggle(ids, on) {
    setNotice("");
    setSelected((current) => {
      const next = { ...current };
      for (const id of ids) {
        if (on) next[id] = true;
        else delete next[id];
      }
      return next;
    });
  }
  async function doExport() {
    if (chosenCount(selected) === 0) return;
    setAttempt((value) => value + 1);
    setBusy(true);
    setNotice("");
    try {
      const selection = { ...selected };
      if (locked) {
        for (const upload of uploads) selection[upload.id] = true;
      }
      const result = await saveSelection({
        sessionId,
        sessionTitle: state.title,
        projectName: state.projectName,
        turns: state.turns,
        selected: selection,
        format: locked ? "html" : format,
        fileActions,
        t
      });
      if (result?.status === "saved") setNotice(t("panel.saved", { path: result.path }));
      if (result?.status === "requested") setNotice(t("panel.requested"));
    } catch (error) {
      setNotice(t("panel.failed", { reason: messageOf(error) }));
    } finally {
      setBusy(false);
    }
  }
  function toggleButton(key, include) {
    const ids = entries.filter(include).map((entry) => entry.id);
    const checked = ids.length > 0 && ids.every((id) => selected[id] === true);
    const partial = !checked && ids.some((id) => selected[id] === true);
    return h3("button", {
      type: "button",
      key,
      className: "exp-toggle",
      "aria-pressed": partial ? "mixed" : checked,
      disabled: ids.length === 0,
      onClick: () => toggle(ids, !checked)
    }, t(key));
  }
  const status = notice || (locked && !uploads.length ? t("panel.noUploads") : "");
  const sessionLabel = t("panel.subtitle", { id: String(sessionId) });
  return h3("div", { className: "exp-panel", style: styles.panel }, [
    h3(
      "div",
      { key: "head", style: styles.head },
      h3("span", { style: styles.sessionLabel, title: sessionLabel }, sessionLabel),
      h3(
        "div",
        { style: styles.headActions },
        toggleButton("panel.all", () => true),
        h3("button", { type: "button", className: "exp-toggle", onClick: onClose }, t("panel.close"))
      )
    ),
    h3(
      "div",
      { key: "bulk", style: styles.bulk },
      h3(
        "div",
        { role: "group", "aria-label": t("panel.chatSelections"), style: styles.bulkRow },
        CHAT_SELECTIONS.map(([key, include]) => toggleButton(key, include))
      ),
      h3(
        "div",
        { role: "group", "aria-label": t("panel.systemSelections"), style: styles.bulkRow },
        SYSTEM_SELECTIONS.map(([key, include]) => toggleButton(key, include))
      )
    ),
    state.phase === "loading" ? h3("div", { key: "load", className: "exp-message", style: styles.center }, t("panel.loading")) : state.phase === "error" ? h3("div", { key: "err", className: "exp-message", style: styles.center }, t("panel.error", { reason: state.reason })) : entries.length === 0 ? h3("div", { key: "empty", className: "exp-message", style: styles.center }, t("panel.noEntries")) : h3(
      "div",
      { key: "list", style: styles.list },
      turns.map((turn) => h3(TurnPicker, { key: turn.number, turn, selected, toggle, t }))
    ),
    h3("div", { key: "foot", style: styles.footer }, [
      h3(FormatPicker, { key: "format", format, setFormat, locked, t }),
      h3("button", {
        type: "button",
        key: "export",
        onClick: doExport,
        disabled: busy || chosenCount(selected) === 0,
        style: styles.primary
      }, t("panel.export")),
      h3(
        "span",
        { key: "notice", role: "status", title: status, style: styles.notice },
        status && h3("span", { key: attempt + status, className: "exp-notice" }, status)
      ),
      h3("label", {
        key: "uploads",
        className: "exp-uploads",
        title: t("panel.uploadHint")
      }, t("panel.uploads"), h3("input", {
        type: "checkbox",
        role: "switch",
        checked: locked,
        disabled: busy,
        onChange: (event) => {
          setNotice("");
          setIncludeUploads(event.target.checked);
        }
      }))
    ])
  ]);
}

// src/client/index.js
var h4 = import_react4.default.createElement;
var NS = "export-selection";
var PANEL_ID = "export-selection:picker";
function ExportOverlay() {
  const sessionId = import_react4.default.useSyncExternalStore(subscribePicker, () => pickerSession);
  const dialog = import_react4.default.useRef(null);
  import_react4.default.useEffect(() => {
    if (sessionId && !dialog.current?.open) dialog.current?.showModal();
  }, [sessionId]);
  if (!sessionId) return null;
  function finish() {
    if (pickerSession === sessionId) selectSession(null);
  }
  function close() {
    const node = dialog.current;
    if (!node?.open) return finish();
    if (node.hasAttribute("data-closing")) return;
    node.setAttribute("data-closing", "");
    const transitions = node.getAnimations().filter((animation) => animation.transitionProperty);
    Promise.allSettled(transitions.map((animation) => animation.finished)).then(() => {
      if (dialog.current === node && pickerSession === sessionId) node.close();
    });
  }
  return h4(
    "dialog",
    {
      ref: dialog,
      className: "exp-picker",
      "aria-label": tRef("panel.title"),
      onCancel: (event) => {
        event.preventDefault();
        close();
      },
      onClose: finish
    },
    h4(Panel, { key: sessionId, sessionId, t: tRef, fileActions: actionsRef, onClose: close, useLocaleRevision })
  );
}
var pickerSession = null;
var pickerListeners = /* @__PURE__ */ new Set();
function subscribePicker(listener) {
  pickerListeners.add(listener);
  return () => pickerListeners.delete(listener);
}
function selectSession(sessionId) {
  pickerSession = sessionId;
  for (const listener of pickerListeners) listener();
}
var tRef = () => "";
var actionsRef;
var localeRef;
function useLocaleRevision() {
  const [, force] = import_react4.default.useState(0);
  import_react4.default.useEffect(() => {
    if (localeRef === void 0 || typeof localeRef.subscribe !== "function") return () => {
    };
    return localeRef.subscribe(() => force((value) => value + 1));
  }, []);
  return null;
}
var index_default = {
  inject: ["slots", "locale", "contextMenus"],
  apply(ctx) {
    ctx.effect(() => {
      if (typeof document === "undefined" || document.getElementById("export-selection-styles")) return () => {
      };
      const style = document.createElement("style");
      style.id = "export-selection-styles";
      style.textContent = pickerCss;
      document.head.append(style);
      return () => {
        document.getElementById("export-selection-styles")?.remove();
      };
    }, "export-selection: styles");
    ctx.effect(() => ctx.locale.register(NS, { zh, en }), "export-selection: locale");
    tRef = ctx.locale.bind(NS);
    localeRef = ctx.locale;
    ctx.inject(["fileActions"], (scope) => {
      actionsRef = scope.fileActions;
      scope.effect(() => {
        actionsRef = void 0;
      }, "export-selection: file actions");
    });
    ctx.effect(() => ctx.contextMenus.register({
      id: "export-selection:menu",
      target: "sessionHeader",
      order: 110,
      resolve: ({ sessionId }) => sessionId ? [
        {
          id: "export-selected",
          label: tRef("views.export"),
          icon: { key: "session-log-download.download" },
          run: () => selectSession(sessionId)
        }
      ] : []
    }), "export-selection: header action");
    ctx.slots.inject("shell.overlay", () => ctx.slots.register({
      name: "shell.overlay",
      id: PANEL_ID
    }, ExportOverlay));
  }
};

return module.exports.default;
} });
