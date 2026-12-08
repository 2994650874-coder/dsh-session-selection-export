import { EXPORT_SESSION_ROUTE } from '../route.js'
import { formatHtml, formatMarkdown } from './format.js'

export function sessionUrl(sessionId, attachment) {
  const params = new URLSearchParams({ sessionId })
  if (attachment) params.set('attachment', attachment)
  return EXPORT_SESSION_ROUTE.slice(1) + '?' + params
}

async function fetchAttachment(sessionId, entry) {
  const response = await fetch(sessionUrl(sessionId, entry.id))
  if (!response.ok) throw new Error(entry.title + ' · HTTP ' + response.status)
  const blob = await response.blob()
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve({ ...entry, dataUrl: String(reader.result) })
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

export async function saveSelection({ sessionId, sessionTitle, turns, selected, format, fileActions, t }) {
  const title = sessionTitle || String(sessionId)
  const exportTurns = []
  for (const turn of turns) {
    const entries = []
    for (const entry of turn.entries) {
      if (selected[entry.id] !== true) continue
      entries.push(entry.kind === 'attachment' ? await fetchAttachment(sessionId, entry) : entry)
    }
    if (entries.length) exportTurns.push({ ...turn, entries })
  }
  const content = format === 'html'
    ? formatHtml(title, exportTurns, selected, kind => t(`kind.${kind}`))
    : formatMarkdown(title, exportTurns, selected)
  const blob = new Blob([content], { type: format === 'html' ? 'text/html' : 'text/markdown' })
  const name = `session-${String(sessionId).replace(/[^A-Za-z0-9_-]/g, '_')}.${format}`
  const source = {
    url: `data:${format === 'html' ? 'text/html' : 'text/markdown'};charset=utf-8,${encodeURIComponent(content)}`,
    read: () => Promise.resolve(blob),
    name,
    mediaType: format === 'html' ? 'text/html' : 'text/markdown',
  }
  if (fileActions !== undefined) {
    const result = await fileActions.save(source, fileActions.canSaveAs ? 'saveAs' : 'download')
    if (result.status === 'saved') return { status: 'saved', path: result.path }
    if (result.status === 'requested') return { status: 'requested' }
  } else {
    const link = document.createElement('a')
    const objectUrl = URL.createObjectURL(blob)
    link.href = objectUrl
    link.download = name
    document.body.append(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(objectUrl), 60000)
    return { status: 'requested' }
  }
}
