import React from 'react'
import { zh, en } from './locale.js'
import { pickerCss } from './styles.js'
import { Panel } from './panel.js'

const h = React.createElement
const NS = 'export-selection'
const PANEL_ID = 'export-selection:picker'

function ExportOverlay() {
  const sessionId = React.useSyncExternalStore(subscribePicker, () => pickerSession)
  const dialog = React.useRef(null)
  React.useEffect(() => {
    if (sessionId && !dialog.current?.open) dialog.current?.showModal()
  }, [sessionId])
  if (!sessionId) return null
  function finish() {
    if (pickerSession === sessionId) selectSession(null)
  }
  function close() {
    const node = dialog.current
    if (!node?.open) return finish()
    if (node.hasAttribute('data-closing')) return
    node.setAttribute('data-closing', '')
    // Keep the modal mounted until its own transitions finish, including a mid-entry reversal.
    const transitions = node.getAnimations().filter(animation => animation.transitionProperty)
    Promise.allSettled(transitions.map(animation => animation.finished)).then(() => {
      if (dialog.current === node && pickerSession === sessionId) node.close()
    })
  }
  return h('dialog', { ref: dialog, className: 'exp-picker', 'aria-label': tRef('panel.title'),
    onCancel: event => { event.preventDefault(); close() }, onClose: finish },
    h(Panel, { key: sessionId, sessionId, t: tRef, fileActions: actionsRef, onClose: close, useLocaleRevision }))
}

let pickerSession = null
const pickerListeners = new Set()
function subscribePicker(listener) {
  pickerListeners.add(listener)
  return () => pickerListeners.delete(listener)
}
function selectSession(sessionId) {
  pickerSession = sessionId
  for (const listener of pickerListeners) listener()
}
let tRef = () => ''
let actionsRef
let localeRef

function useLocaleRevision() {
  const [, force] = React.useState(0)
  React.useEffect(() => {
    if (localeRef === undefined || typeof localeRef.subscribe !== 'function') return () => {}
    return localeRef.subscribe(() => force(value => value + 1))
  }, [])
  return null
}

export default {
  inject: ['slots', 'locale', 'contextMenus'],
  apply(ctx) {
    ctx.effect(() => {
      if (typeof document === 'undefined' || document.getElementById('export-selection-styles')) return () => {}
      const style = document.createElement('style')
      style.id = 'export-selection-styles'
      style.textContent = pickerCss
      document.head.append(style)
      return () => { document.getElementById('export-selection-styles')?.remove() }
    }, 'export-selection: styles')

    ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'export-selection: locale')
    tRef = ctx.locale.bind(NS)
    localeRef = ctx.locale

    // Optional file-save service, read without making it a required
    // dependency: Desktop uses its native Save As, Web uses download.
    ctx.inject(['fileActions'], (scope) => {
      actionsRef = scope.fileActions
      scope.effect(() => { actionsRef = undefined }, 'export-selection: file actions')
    })

    ctx.effect(() => ctx.contextMenus.register({
      id: 'export-selection:menu',
      target: 'sessionHeader',
      order: 110,
      resolve: ({ sessionId }) => sessionId ? [
        { id: 'export-selected', label: tRef('views.export'), icon: { key: 'session-log-download.download' },
          run: () => selectSession(sessionId) },
      ] : [],
    }), 'export-selection: header action')

    ctx.slots.inject('shell.overlay', () => ctx.slots.register({
      name: 'shell.overlay',
      id: PANEL_ID,
    }, ExportOverlay))
  },
}
