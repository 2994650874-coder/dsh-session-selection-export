import React from 'react'

const h = React.createElement

export function FormatPicker({ format, setFormat, locked, t }) {
  const [open, setOpen] = React.useState(false)
  const trigger = React.useRef(null)
  const root = React.useRef(null)
  const value = locked ? 'html' : format

  React.useEffect(() => {
    if (!open) return
    function outside(event) {
      if (!root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])

  function close() {
    setOpen(false)
    trigger.current.focus()
  }

  function navigate(event) {
    if (open && event.key === 'Escape') {
      event.preventDefault()
      close()
    }
    if (locked || !['ArrowDown', 'ArrowUp'].includes(event.key)) return
    event.preventDefault()
    setOpen(true)
    const options = root.current.querySelectorAll('[role="menuitemradio"]')
    const index = Array.from(options).indexOf(event.target)
    const next = index < 0 ? Number(event.key === 'ArrowUp') : 1 - index
    requestAnimationFrame(() => options[next].focus())
  }

  return h('div', {
    ref: root, className: 'exp-format', onKeyDown: navigate,
    onBlur: event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    },
  },
  h('button', {
    ref: trigger, type: 'button', disabled: locked, 'aria-expanded': open,
    'aria-haspopup': 'menu', 'aria-label': t('panel.selectFormat') + ' ' + t('format.' + value),
    onClick: () => setOpen(!open),
  }, t('format.' + value)),
  h('div', { role: 'menu', 'aria-label': t('panel.selectFormat'), 'aria-hidden': !open },
    ['md', 'html'].map(option => h('button', {
      key: option, type: 'button', role: 'menuitemradio', tabIndex: open ? 0 : -1,
      'aria-checked': option === value,
      onClick: () => {
        setFormat(option)
        close()
      },
    }, t('format.' + option)))))
}
