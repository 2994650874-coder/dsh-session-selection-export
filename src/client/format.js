function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function exportAttachment(entry) {
  const name = escapeHtml(entry.title)
  const url = escapeHtml(entry.dataUrl)
  const link = `<a href="${url}" download="${name}">${name}</a>`
  return entry.dataUrl.startsWith('data:image/') ? `<img src="${url}" alt="${name}" style="max-width:100%;height:auto"><br>${link}` : link
}

/** Format one session as Markdown, preserving only selected entries. */
function formatMarkdown(title, turns, selected) {
  const lines = [`# ${String(title ?? '').replace(/[\r\n]+/g, ' ').trim() || 'Untitled Session'}`]
  for (const turn of turns) {
    const chosen = turn.entries.filter(entry => selected[entry.id] === true)
    if (chosen.length === 0) continue
    lines.push(`## Turn ${String(turn.number)}`)
    for (const entry of chosen) {
      lines.push(`### ${escapeHtml(entry.kind)}: ${escapeHtml(entry.title)}`)
      lines.push(entry.dataUrl ? exportAttachment(entry) : entry.text)
    }
  }
  return `${lines.join('\n\n').trimEnd()}\n`
}

/** Minimal Markdown-to-HTML for the small set of constructs this formatter emits. */
function inlineMarkdown(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
}

function markdownBlockToHtml(text) {
  const normalized = String(text).replace(/\r\n?/g, '\n')
  const parts = []
  const pattern = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g
  let last = 0
  for (const match of normalized.matchAll(pattern)) {
    const before = normalized.slice(last, match.index).trim()
    if (before !== '') parts.push(`<p>${before.split('\n\n').map(block => inlineMarkdown(block)).join('</p><p>')}</p>`)
    parts.push(`<pre><code>${escapeHtml(match[2])}</code></pre>`)
    last = (match.index ?? 0) + match[0].length
  }
  const rest = normalized.slice(last).trim()
  if (rest !== '') parts.push(`<p>${rest.split('\n\n').map(block => inlineMarkdown(block).replace(/\n/g, '<br>')).join('</p><p>')}</p>`)
  return parts.join('\n')
}

/** Format one session as a standalone HTML document, preserving only selected entries. */
function formatHtml(title, turns, selected, label) {
  const body = []
  for (const turn of turns) {
    const chosen = turn.entries.filter(entry => selected[entry.id] === true)
    if (chosen.length === 0) continue
    body.push(`<h2>Turn ${escapeHtml(turn.number)}</h2>`)
    for (const entry of chosen) {
      body.push(`<h3>${escapeHtml(label(entry.kind))}: ${escapeHtml(entry.title)}</h3>`)
      body.push(entry.dataUrl ? exportAttachment(entry) : markdownBlockToHtml(entry.text))
    }
  }
  return `<!doctype html>\n<html lang="zh">\n<head>\n<meta charset="utf-8">\n<title>${escapeHtml(title)}</title>\n<style>\nbody{font-family:system-ui,sans-serif;max-width:860px;margin:2rem auto;padding:0 1rem;line-height:1.6}\nh1,h2,h3{line-height:1.3}\npre{background:#f4f4f5;padding:1rem;overflow:auto;border-radius:6px}\ncode{font-family:ui-monospace,monospace}\n</style>\n</head>\n<body>\n<h1>${escapeHtml(title)}</h1>\n${body.join('\n')}\n</body>\n</html>\n`
}

export { formatMarkdown, formatHtml }
