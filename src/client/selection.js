const isSystemEntry = entry => entry.kind !== 'user' && entry.kind !== 'assistant'
const CHAT_SELECTIONS = [
  ['panel.human', entry => entry.kind === 'user'],
  ['panel.assistant', entry => entry.kind === 'assistant'],
  ['panel.reasoning', entry => entry.kind === 'reasoning'],
]
const SYSTEM_SELECTIONS = [
  ['panel.system', isSystemEntry],
  ['panel.prompts', entry => entry.kind === 'prompt'],
  ['panel.tools', entry => entry.kind === 'tool'],
  ['panel.runtime', entry => entry.kind === 'runtime'],
]

function messageOf(error) {
  return error instanceof Error ? error.message : String(error)
}

function chosenCount(selected) {
  return Object.values(selected).filter(value => value === true).length
}

export { isSystemEntry, CHAT_SELECTIONS, SYSTEM_SELECTIONS, messageOf, chosenCount }
