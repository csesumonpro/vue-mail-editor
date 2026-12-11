import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { createRenderer, h } from 'vue'
import { createServer } from 'vite'

const server = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true },
  appType: 'custom',
})
after(() => server.close())
const { useHistoryShortcuts } = await server.ssrLoadModule('/src/composables/useHistory.ts')

function setup() {
  const calls = []
  let handler
  const originalWindow = globalThis.window
  globalThis.window = {
    addEventListener(type, listener) {
      if (type === 'keydown') handler = listener
    },
    removeEventListener(type, listener) {
      if (type === 'keydown' && handler === listener) handler = undefined
    },
  }
  const store = {
    selection: { kind: 'content', id: 'block' },
    undo: () => calls.push('undo'),
    redo: () => calls.push('redo'),
    duplicateNode: (...args) => calls.push(['duplicate', ...args]),
    removeNode: (...args) => calls.push(['remove', ...args]),
    selectBody: () => calls.push('selectBody'),
    findColumn: () => ({ row: { id: 'row' } }),
  }
  const renderer = createRenderer({
    createElement: () => ({}),
    insert() {},
    remove() {},
    patchProp() {},
    setElementText() {},
  })
  const app = renderer.createApp({
    setup() {
      useHistoryShortcuts(store)
      return () => h('div')
    },
  })
  app.mount({})

  function keydown(key, path, options = {}) {
    const event = {
      key,
      target: options.target ?? path[0],
      composedPath: () => path,
      ctrlKey: options.ctrlKey ?? false,
      metaKey: options.metaKey ?? false,
      shiftKey: options.shiftKey ?? false,
      defaultPrevented: false,
      preventDefault() { this.defaultPrevented = true },
    }
    handler(event)
    return event
  }
  return {
    calls, store, keydown,
    close() {
      app.unmount()
      assert.equal(handler, undefined)
      if (originalWindow === undefined) delete globalThis.window
      else globalThis.window = originalWindow
    },
  }
}

test('editable controls in a retargeted shadow path keep their keyboard events', () => {
  const fixture = setup()
  try {
    const host = { tagName: 'MAIL-EDITOR' }
    const controls = [
      { tagName: 'INPUT' },
      { tagName: 'TEXTAREA' },
      { tagName: 'SELECT' },
      { tagName: 'DIV', isContentEditable: true },
    ]
    for (const control of controls) {
      for (const key of ['Backspace', 'Delete', 'z', 'd', 'Escape']) {
        const event = fixture.keydown(key, [{ tagName: 'SPAN' }, control, {}, host], {
          target: host,
          ctrlKey: key === 'z' || key === 'd',
        })
        assert.equal(event.defaultPrevented, false)
      }
    }
    assert.deepEqual(fixture.calls, [])
  } finally {
    fixture.close()
  }
})

test('normal editable controls do not trigger global shortcuts', () => {
  const fixture = setup()
  try {
    const input = { tagName: 'INPUT' }
    assert.equal(fixture.keydown('Delete', [input]).defaultPrevented, false)
    assert.equal(fixture.keydown('z', [input], { metaKey: true }).defaultPrevented, false)
    assert.deepEqual(fixture.calls, [])
  } finally {
    fixture.close()
  }
})

test('shortcuts still work outside editable controls, including inside shadow roots', () => {
  const fixture = setup()
  try {
    const host = { tagName: 'MAIL-EDITOR' }
    const path = [{ tagName: 'DIV' }, {}, host]
    for (const [key, options] of [
      ['z', { ctrlKey: true }],
      ['z', { metaKey: true, shiftKey: true }],
      ['y', { ctrlKey: true }],
      ['d', { ctrlKey: true }],
      ['Backspace', {}],
      ['Delete', {}],
    ]) {
      assert.equal(fixture.keydown(key, path, { ...options, target: host }).defaultPrevented, true)
    }
    assert.equal(fixture.keydown('Escape', [{ tagName: 'DIV' }]).defaultPrevented, false)
    assert.deepEqual(fixture.calls, [
      'undo', 'redo', 'redo',
      ['duplicate', 'content', 'block'],
      ['remove', 'content', 'block'],
      ['remove', 'content', 'block'],
      'selectBody',
    ])
    fixture.store.selection = { kind: 'column', id: 'column' }
    assert.equal(fixture.keydown('Delete', [{ tagName: 'DIV' }]).defaultPrevented, true)
    assert.deepEqual(fixture.calls.at(-1), ['remove', 'row', 'row'])
  } finally {
    fixture.close()
  }
})
