import React from 'react'
import { styles } from './styles.js'
import { isSystemEntry } from './selection.js'

const h = React.createElement

function firstSentence(text) {
  const firstLine = text.trim().split(/\r?\n/, 1)[0]
  return firstLine.match(/^.*?(?:[。！？!?]|\.(?=\s|$)|$)/u)?.[0] ?? firstLine
}

export function TurnPicker({ turn, selected, toggle, t }) {
  const [expanded, setExpanded] = React.useState(false)
  const branchId = React.useId()
  function checkbox(entries, label) {
    const ids = entries.map(entry => entry.id)
    const checked = ids.length > 0 && ids.every(id => selected[id] === true)
    const partial = !checked && ids.some(id => selected[id] === true)
    return h('span', { className: 'exp-tree-check' },
      h('input', { type: 'checkbox', checked, disabled: !ids.length, 'aria-label': label,
        ref: node => { if (node) node.indeterminate = partial },
        onChange: () => toggle(ids, !checked) }),
      h('span', { className: 'exp-tree-dot', 'aria-hidden': true }))
  }
  function previewRow(entries, label, entry = entries[0]) {
    const sentence = entry ? firstSentence(entry.text) : ''
    const preview = entry ? sentence + (sentence !== entry.text.trim() ? '…' : '') : t('panel.emptyGroup')
    return h('label', { className: 'exp-tree-row', style: styles.row },
      checkbox(entries, label),
      h('span', { style: styles.badge }, label),
      h('span', { style: styles.rowText, title: sentence }, preview))
  }
  const user = turn.entries.filter(entry => entry.kind === 'user')
  const replies = turn.entries.filter(entry => entry.kind === 'assistant')
  const system = turn.entries.filter(isSystemEntry)
  const turnLabel = turn.number ? t('panel.turn', { n: String(turn.number) }) : t('panel.sessionContext')
  const systemLabel = t('panel.groupSystem')
  return h('section', { className: 'exp-turn', style: styles.turn },
    h('label', { className: 'exp-tree-row exp-tree-parent', style: { ...styles.row, ...styles.turnLabel } },
      checkbox(turn.entries, turnLabel), turnLabel),
    h('ul', { className: 'exp-tree-children' },
      turn.number ? h('li', null, previewRow(user, t('panel.groupUser'))) : null,
      h('li', null,
        h('div', { className: 'exp-tree-row' + (expanded ? ' exp-tree-parent' : ''), style: styles.row },
          checkbox(system, systemLabel),
          system.length ? h('button', { type: 'button', className: 'exp-tree-trigger', 'aria-expanded': expanded,
            'aria-controls': branchId, onClick: () => setExpanded(value => !value) },
            h('span', { style: styles.badge }, systemLabel),
            h('span', { style: styles.systemCount }, system.length),
            h('span', { className: 'exp-system-caret', 'aria-hidden': true }, '›'))
            : h(React.Fragment, null, h('span', { style: styles.badge }, systemLabel),
              h('span', { style: styles.rowText }, t('panel.emptyGroup')))),
        h('ul', { id: branchId, className: 'exp-tree-children', hidden: !expanded },
          expanded ? system.map(entry => h('li', { key: entry.id },
            h('label', { className: 'exp-tree-row', style: styles.row },
              checkbox([entry], entry.title),
              h('span', { style: styles.badge }, t(`kind.${entry.kind}`)),
              h('span', { style: styles.rowText, title: entry.title }, entry.title)))) : null)),
      turn.number ? h('li', null, previewRow(replies, t('panel.groupReply'), replies.at(-1))) : null))
}
