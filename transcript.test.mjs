import assert from 'node:assert/strict'
import { test } from 'node:test'
import { apply } from './index.js'
import { buildTranscript } from './transcript.js'

const events = [
  { seq: 1, type: 'session/title', data: { title: '测试会话' } },
  { seq: 2, type: 'system/message', data: { message: { content: '系统提示词' } } },
  { seq: 4, type: 'turn/start', data: { turn: 17 } },
  { seq: 5, type: 'user/message', data: { source: { kind: 'user' }, content: '人类发言' } },
  { seq: 6, type: 'user/message', data: { source: { kind: 'runtime-context' }, content: '运行环境' } },
  { seq: 7, type: 'assistant/message', data: { message: { content: [
    { type: 'reasoning', text: '思考' }, { type: 'text', text: '实际回答' }, { type: 'tool-call' },
  ] } } },
  { seq: 8, type: 'tool/call', data: { name: 'search', arguments: { topic: 'test' } } },
  { seq: 9, type: 'tool/result', data: { message: { content: '工具结果' } } },
  { seq: 10, type: 'user/message', data: { source: { kind: 'user' }, content: [
    { type: 'image', attachment: { attachmentId: 'test-image', name: 'image.png', mediaType: 'image/png' } },
    { type: 'file', attachment: { attachmentId: 'test-file', name: 'notes.txt' } },
  ] } },
  { seq: 11, type: 'request/header', data: { reason: 'initial', header: { authorization: 'MUST_NOT_EXPORT' } } },
  { seq: 12, type: 'turn/end', data: { turn: 17, reason: { kind: 'completed' } } },
]

test('separates human, assistant, reasoning, tool and persisted prompt text', () => {
  const { title, turns } = buildTranscript(events)
  assert.equal(title, '测试会话')
  assert.deepEqual(turns.map(turn => turn.number), [0, 17])
  assert.equal(turns[0].entries[0].kind, 'prompt')
  assert.deepEqual(turns[1].entries.map(({ kind }) => kind),
    ['user', 'prompt', 'reasoning', 'assistant', 'tool', 'tool', 'user', 'attachment', 'attachment', 'runtime', 'runtime'])
  assert.equal(turns[1].entries.find(item => item.kind === 'assistant').text, '实际回答')
})

test('the authenticated route returns only projected entries', async () => {
  let route
  const scope = {
    connection: { fetch: { register(item) { route = item } } },
    sessionQuery: { async readSession() { return { events } } },
    effect(run) { run() },
    get: key => key === 'projectRegistry' ? { projectOfSession: () => ({ name: '测试项目' }) }
      : key === 'attachments' ? {
      async readImage(ref) {
        assert.equal(ref.attachmentId, 'test-image')
        return { data: Uint8Array.of(137, 80, 78, 71) }
      },
      async *readFileStream(ref) {
        assert.equal(ref.attachmentId, 'test-file')
        yield Uint8Array.of(65, 66)
      },
    } : undefined,
  }
  apply({ inject(_deps, callback) { callback(scope) } })
  const response = await route.fetch(new Request('http://localhost/api/export-selection/session?sessionId=session-test'))
  const data = await response.json()
  assert.equal(data.session.projectName, '测试项目')
  assert.equal(data.session.title, '测试会话')
  assert.ok(!('events' in data))
  assert.ok(JSON.stringify(data).includes('运行环境'))
  assert.ok(!JSON.stringify(data).includes('MUST_NOT_EXPORT'))
  assert.ok(!JSON.stringify(data).includes('test-image'))
  const uploads = data.turns[1].entries.filter(entry => entry.kind === 'attachment')
  assert.deepEqual(uploads.map(entry => entry.userEntryId), ['user-10', 'user-10'])
  const base = 'http://localhost/api/export-selection/session?sessionId=session-test&attachment='
  const image = await route.fetch(new Request(base + 'attachment-10-0'))
  assert.equal(image.headers.get('content-type'), 'image/png')
  assert.deepEqual([...new Uint8Array(await image.arrayBuffer())], [137, 80, 78, 71])
  const file = await route.fetch(new Request(base + 'attachment-10-1'))
  assert.deepEqual([...new Uint8Array(await file.arrayBuffer())], [65, 66])
  assert.equal((await route.fetch(new Request(base + 'attachment-12-0'))).status, 404)
})

test('export still reads the session without a usable project', async () => {
  for (const registry of [
    undefined,
    { projectOfSession: () => undefined },
    { projectOfSession: async () => { throw Error('offline') } },
  ]) {
    let route
    apply({ inject(_deps, callback) {
      callback({
        sessionQuery: { readSession: async () => ({ events }) },
        get: () => registry,
        connection: { fetch: { register(item) { route = item } } },
        effect(run) { run() },
      })
    } })
    const response = await route.fetch(new Request('http://localhost/api/export-selection/session?sessionId=session-test'))
    assert.equal(response.status, 200)
    const { session } = await response.json()
    assert.equal(session.projectName, '')
    assert.equal(session.title, '测试会话')
  }
})
