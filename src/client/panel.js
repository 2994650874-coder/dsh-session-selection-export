import React from 'react'
import { sessionUrl, saveSelection } from './export.js'
import { CHAT_SELECTIONS, SYSTEM_SELECTIONS, messageOf, chosenCount } from './selection.js'
import { styles } from './styles.js'
import { TurnPicker } from './turn-picker.js'

const h = React.createElement

export function Panel({ sessionId, t, fileActions, onClose, useLocaleRevision }) {
  useLocaleRevision()
  const [state, setState] = React.useState({ phase: 'loading', turns: [] })
  const [selected, setSelected] = React.useState({})
  const [format, setFormat] = React.useState('md')
  const [notice, setNotice] = React.useState('')
  const [busy, setBusy] = React.useState(false)

  React.useEffect(() => {
    // This panel instance is bound to one Session. Its checked state is
    // local and resets whenever the panel mounts or the Session changes.
    let alive = true
    setState({ phase: 'loading', turns: [] })
    setSelected({})
    setNotice('')
    const controller = new AbortController()
    const url = sessionUrl(sessionId)
    fetch(url, { method: 'GET', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          const detail = await response.text().catch(() => '')
          throw new Error(`HTTP ${response.status}${detail === '' ? '' : ` ${detail}`}`)
        }
        return response.json()
      })
      .then((log) => {
        if (alive) setState({ phase: 'ready', turns: log.turns ?? [], title: log.session?.title })
      })
      .catch((error) => {
        if (alive && !controller.signal.aborted) {
          setState({ phase: 'error', turns: [], reason: messageOf(error) })
        }
      })
    return () => { alive = false; controller.abort() }
  }, [sessionId])

  const entries = React.useMemo(
    () => state.turns.flatMap(turn => turn.entries),
    [state.turns],
  )
  function toggle(ids, on) {
    setSelected((current) => {
      const next = { ...current }
      for (const id of ids) {
        if (on) next[id] = true
        else delete next[id]
      }
      return next
    })
  }

  async function doExport() {
    if (chosenCount(selected) === 0) return
    setBusy(true)
    setNotice('')
    try {
      const result = await saveSelection({ sessionId, sessionTitle: state.title, turns: state.turns, selected, format, fileActions, t })
      if (result?.status === 'saved') setNotice(t('panel.saved', { path: result.path }))
      if (result?.status === 'requested') setNotice(t('panel.requested'))
    } catch (error) {
      setNotice(t('panel.failed', { reason: messageOf(error) }))
    } finally {
      setBusy(false)
    }
  }

  function toggleButton(key, include) {
    const ids = entries.filter(include).map(entry => entry.id)
    const checked = ids.length > 0 && ids.every(id => selected[id] === true)
    const partial = !checked && ids.some(id => selected[id] === true)
    return h('button', {
      type: 'button',
      key,
      className: 'exp-toggle',
      'aria-pressed': partial ? 'mixed' : checked,
      disabled: ids.length === 0,
      onClick: () => toggle(ids, !checked),
    }, t(key))
  }

  const sessionLabel = t('panel.subtitle', { id: String(sessionId) })
  return h('div', { className: 'exp-panel', style: styles.panel }, [
    h('div', { key: 'head', style: styles.head },
      h('span', { style: styles.sessionLabel, title: sessionLabel }, sessionLabel),
      h('div', { style: styles.headActions },
        toggleButton('panel.all', () => true),
        h('button', { type: 'button', className: 'exp-toggle', onClick: onClose }, t('panel.close')))),
    h('div', { key: 'bulk', style: styles.bulk },
      h('div', { role: 'group', 'aria-label': t('panel.chatSelections'), style: styles.bulkRow },
        CHAT_SELECTIONS.map(([key, include]) => toggleButton(key, include))),
      h('div', { role: 'group', 'aria-label': t('panel.systemSelections'), style: styles.bulkRow },
        SYSTEM_SELECTIONS.map(([key, include]) => toggleButton(key, include)))),
    state.phase === 'loading'
      ? h('div', { key: 'load', style: styles.center }, t('panel.loading'))
      : state.phase === 'error'
        ? h('div', { key: 'err', style: styles.center }, t('panel.error', { reason: state.reason }))
        : entries.length === 0
          ? h('div', { key: 'empty', style: styles.center }, t('panel.noEntries'))
          : h('div', { key: 'list', style: styles.list },
            state.turns.map(turn => h(TurnPicker, { key: turn.number, turn, selected, toggle, t })),
          ),
    h('div', { key: 'foot', style: styles.footer }, [
      h('select', {
        value: format,
        onChange: event => setFormat(event.target.value),
        style: styles.select,
        'aria-label': t('panel.selectFormat'),
      }, [
        h('option', { key: 'md', value: 'md' }, t('format.md')),
        h('option', { key: 'html', value: 'html' }, t('format.html')),
      ]),
      h('button', {
        type: 'button',
        onClick: doExport,
        disabled: busy || chosenCount(selected) === 0,
        style: styles.primary,
      }, t('panel.export')),
      notice !== '' ? h('span', { key: 'notice', style: styles.notice }, notice) : null,
    ]),
  ])
}
