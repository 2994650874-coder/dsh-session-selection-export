// Independent copy of the text-block and turn-boundary extraction patterns
// used by the local project plugin. Export keeps the original text lengths.
function textOf(content) {
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  return content.flatMap(block => {
    if (block?.type === 'text' && typeof block.text === 'string') return [block.text]
    if (block?.type === 'image' || block?.type === 'file') {
      return ['[' + (block.type === 'image' ? '图片' : '文件') + '：' + (block.attachment?.name ?? '附件') + ']']
    }
    return []
  }).join('\n\n')
}

function reasoningOf(message, stream) {
  const committed = Array.isArray(message?.content) ? message.content
    .filter(block => block?.type === 'reasoning' && typeof block.text === 'string')
    .map(block => block.text).join('\n\n') : ''
  if (committed.trim()) return committed
  return (Array.isArray(stream) ? stream : []).flatMap(record => {
    if (record?.type === 'reasoning-chunks' && Array.isArray(record.texts)) return record.texts
    if (record?.type === 'chunk' && record.chunk?.type === 'reasoning-delta') return [record.chunk.text]
    return []
  }).join('')
}

const injectedLabels = {
  'runtime-context': '运行上下文', 'skill-catalog': '技能目录', 'time-context': '时间上下文',
  'project-context': '项目上下文', 'session-reference': '会话引用',
}
const runtimeFields = {
  'request/header': ['请求边界', 'reason'],
  'request/context': ['模型请求', 'provider', 'model', 'contextWindow', 'systemPromptUpdate'],
  'approval/asked': ['请求审批', 'id', 'toolName', 'callId', 'reason'],
  'approval/decided': ['审批结果', 'id', 'outcome'],
  'job/registered': ['任务开始', 'jobId', 'kind', 'label', 'startedAt'],
  'job/settled': ['任务结束', 'jobId', 'kind', 'label', 'status', 'cause', 'finishedAt'],
  'subagent/catalog': ['子会话记录', 'childId', 'mode', 'label', 'name'],
  'permission/preset': ['权限预设', 'preset'],
  'sandbox/mode': ['工作区写入模式', 'mode'],
  'approval/policy': ['审批策略', 'policy'],
}

function logFields(data, keys) {
  return Object.fromEntries(keys.flatMap(key => {
    const value = data?.[key]
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return [[key, value]]
    return typeof value?.kind === 'string' ? [[key, value.kind]] : []
  }))
}

/** Project committed DSH transcript records into selectable export entries. */
export function buildTranscript(events) {
  let title = ''
  let current
  const turns = new Map()
  function add(number, seq, kind, text, label, extra) {
    if (typeof text !== 'string' || !text.trim()) return
    let turn = turns.get(number)
    if (!turn) {
      turn = { number, entries: [] }
      turns.set(number, turn)
    }
    turn.entries.push({ id: kind + '-' + seq, kind, text, title: label || text.trim().split(/\r?\n/, 1)[0].slice(0, 100), ...extra })
  }
  function addAttachments(number, seq, content, userEntryId) {
    if (!Array.isArray(content)) return
    content.forEach((block, index) => {
      const ref = block?.attachment
      if (!ref || (block.type !== 'image' && block.type !== 'file')) return
      const name = typeof ref.name === 'string' && ref.name.trim() ? ref.name : '附件'
      add(number, seq + '-' + index, 'attachment', name, name, { userEntryId, attachment: { type: block.type, ref } })
    })
  }
  for (const event of events ?? []) {
    if (!Number.isSafeInteger(event?.seq)) continue
    const { seq, type, data = {} } = event
    if (type === 'session/title') {
      if (typeof data.title === 'string') title = data.title
      continue
    }
    if (type === 'turn/start') { current = data.turn; continue }
    const number = Number.isSafeInteger(data.turn) ? data.turn : current ?? 0
    const message = data.message
    switch (type) {
      case 'user/message':
        if (data.source?.kind === 'user') {
          add(number, seq, 'user', textOf(data.content))
          addAttachments(number, seq, data.content, 'user-' + seq)
        } else if (Object.hasOwn(injectedLabels, data.source?.kind)) {
          add(number, seq, 'prompt', textOf(data.content), injectedLabels[data.source.kind])
        }
        break
      case 'assistant/message':
        add(number, seq, 'reasoning', reasoningOf(message, data.stream))
        add(number, seq, 'assistant', textOf(message?.content))
        addAttachments(number, seq, message?.content)
        if (data.usage) add(number, seq, 'runtime', JSON.stringify(logFields(data.usage,
          ['inputTokens', 'outputTokens', 'totalTokens', 'cachedInputTokens', 'cacheReadTokens', 'cacheWriteTokens', 'reasoningTokens']), null, 2), '模型用量')
        break
      case 'system/message':
      case 'developer/message':
        add(number, seq, 'prompt', textOf(message?.content))
        if (Array.isArray(message?.content)) message.content.forEach((block, index) => {
          if ((block?.type === 'tool-addition' || block?.type === 'tool-removal') && typeof block.toolName === 'string') {
            add(number, seq + '-' + index, 'runtime', block.toolName, block.type === 'tool-addition' ? '工具加入' : '工具移除')
          }
        })
        break
      case 'tool/call':
        add(number, seq, 'tool', typeof data.arguments === 'string' ? data.arguments || '{}' : JSON.stringify(data.arguments ?? {}, null, 2),
          typeof data.name === 'string' ? data.name : '工具调用')
        break
      case 'tool/result':
        add(number, seq, 'tool', textOf(message?.content) || data.error?.reason,
          data.error ? '工具结果（错误）' : '工具结果')
        addAttachments(number, seq, message?.content)
        break
      case 'turn/end':
        add(number, seq, 'runtime', JSON.stringify(logFields(data, ['reason']), null, 2), '回合结束')
        current = undefined
        break
      default:
        if (Object.hasOwn(runtimeFields, type)) {
          const [label, ...keys] = runtimeFields[type]
          add(number, seq, 'runtime', JSON.stringify(logFields(data, keys), null, 2), label)
        }
    }
  }
  return { title, turns: [...turns.values()].sort((a, b) => a.number - b.number) }
}
