import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

test('the deployed client registers the native menu and opens its current session', () => {
  const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
  let definition, menu, overlay
  runInNewContext(readFileSync(new URL('./client.js', import.meta.url), 'utf8'), {
    window: { __ModuleLoader__: { load(value) { definition = value } } },
  })
  assert.equal(definition.id, pkg.name)
  const react = {
    createElement: (type, props, ...children) => ({ type, props, children }),
    useSyncExternalStore: (_subscribe, get) => get(),
    useEffect() {},
    useRef: () => ({ current: null }),
  }
  const plugin = definition.factory(name => { assert.equal(name, 'react'); return react })
  plugin.apply({
    effect: register => register(), inject() {},
    locale: { register() {}, bind: () => key => key },
    contextMenus: { register(entry) { menu = entry } },
    slots: {
      inject(_name, register) { register() },
      register(options, render) { assert.equal(options.name, 'shell.overlay'); overlay = render },
    },
  })
  assert.equal(menu.target, 'sessionHeader')
  assert.equal(overlay(), null)
  menu.resolve({ sessionId: 'session-fixture' })[0].run()
  const dialog = overlay()
  assert.equal(dialog.type, 'dialog')
  assert.equal(dialog.children[0].props.sessionId, 'session-fixture')
  dialog.props.onClose()
  assert.equal(overlay(), null)
})
