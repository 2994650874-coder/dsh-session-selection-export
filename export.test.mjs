import { test } from 'node:test'
import assert from 'node:assert/strict'
import { exportName } from './src/client/export.js'
import { formatHtml, formatMarkdown } from './src/client/format.js'

test('filenames use local time and optional project names', () => {
  const time = new Date(2026, 0, 3, 4, 5, 6)
  assert.equal(exportName('项目', '问/答', 'md', time), '项目-问_答-20260103-040506.md')
  assert.equal(exportName(null, '标题', 'html', time), '标题-20260103-040506.html')
})

test('body headings stay below the message and fenced content remains literal', () => {
  const text = '主题\n===\n## 分节\n~~~sh\n# 示例\n~~~\n### 细节\n#### 补充'
  const turns = [{ number: 4, entries: [{ id: 'a', kind: 'assistant', title: '回答', text }] }]
  const md = formatMarkdown('标题', turns, { a: true })
  assert.ok(md.includes('#### 主题\n##### 分节\n~~~sh\n# 示例\n~~~\n###### 细节\n**补充**'))
  const html = formatHtml('标题', turns, { a: true }, kind => kind)
  assert.ok(html.includes('<h4>主题</h4>'))
  assert.ok(html.includes('<pre><code># 示例</code></pre>'))
})
