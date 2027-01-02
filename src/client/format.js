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

// Reserve levels 1–3 for session, turn and entry. Keep fenced examples literal.
function entryBody(text, html) {
  const lines = String(text).split(/\r\n?|\n/)
  const blocks = []
  let code = null
  let paragraph = []
  function flush() {
    if (paragraph.length) blocks.push({ text: paragraph.join('\n') })
    paragraph = []
  }
  for (const line of lines) {
    const fence = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/)
    if (code) {
      code.lines.push(line)
      if (fence && fence[1][0] === code.marker[0] && fence[1].length >= code.marker.length && !fence[2].trim()) {
        code.closed = true
        code = null
      }
      continue
    }
    if (fence) {
      flush()
      code = { marker: fence[1], lines: [line] }
      blocks.push(code)
      continue
    }
    const heading = line.match(/^ {0,3}(#{1,6})(?:[ \t]+|$)(.*)$/)
    const underline = line.match(/^ {0,3}(=+|-+)[ \t]*$/)
    if (heading) {
      flush()
      blocks.push({ level: heading[1].length, text: heading[2] })
    } else if (underline && paragraph.at(-1)?.trim() && !/^(?:    |\t| {0,3}[-*+>] )/.test(paragraph.at(-1))) {
      const title = paragraph.pop()
      flush()
      blocks.push({ level: underline[1][0] === '=' ? 1 : 2, text: title.trim() })
    } else {
      paragraph.push(line)
    }
  }
  flush()
  const levels = [...new Set(blocks.filter(b => b.level).map(b => b.level))].sort()
  return blocks.map(block => {
    if (block.marker) {
      if (!html) return block.lines.concat(block.closed ? [] : [block.marker]).join('\n')
      const body = block.lines.slice(1, block.closed ? -1 : undefined).join('\n')
      return '<pre><code>' + escapeHtml(body) + '</code></pre>'
    }
    if (!block.level) return html ? markdownBlockToHtml(block.text) : block.text
    const depth = 4 + levels.indexOf(block.level)
    if (depth > 6) {
      return html ? '<p><strong>' + inlineMarkdown(block.text) + '</strong></p>' : '**' + block.text + '**'
    }
    if (!html) return '#'.repeat(depth) + ' ' + block.text
    return '<h' + depth + '>' + inlineMarkdown(block.text) + '</h' + depth + '>'
  }).join('\n')
}

/** Format one session as Markdown, preserving only selected entries. */
function formatMarkdown(title, turns, selected, label = kind => kind) {
  const lines = [`# ${String(title ?? '').replace(/[\r\n]+/g, ' ').trim() || 'Untitled Session'}`]
  for (const turn of turns) {
    const chosen = turn.entries.filter(entry => selected[entry.id] === true)
    if (chosen.length === 0) continue
    lines.push(`## Turn ${String(turn.number)}`)
    for (const entry of chosen) {
      lines.push(`### ${escapeHtml(label(entry.kind))}: ${escapeHtml(entry.title)}`)
      lines.push(entry.dataUrl ? exportAttachment(entry) : entryBody(entry.text, false))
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
  return text.trim().split(/\n\n+/).filter(Boolean)
    .map(block => '<p>' + inlineMarkdown(block).replace(/\n/g, '<br>') + '</p>').join('\n')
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
      body.push(entry.dataUrl ? exportAttachment(entry) : entryBody(entry.text, true))
    }
  }
  return `<!doctype html>\n<html lang="zh">\n<head>\n<meta charset="utf-8">\n<title>${escapeHtml(title)}</title>\n<style>\nbody{font-family:system-ui,sans-serif;max-width:860px;margin:2rem auto;padding:0 1rem;line-height:1.6}\nh1,h2,h3{line-height:1.3}\npre{background:#f4f4f5;padding:1rem;overflow:auto;border-radius:6px}\ncode{font-family:ui-monospace,monospace}\n</style>\n</head>\n<body>\n<h1>${escapeHtml(title)}</h1>\n${body.join('\n')}\n</body>\n</html>\n`
}

export { formatMarkdown, formatHtml }
