import { ui } from './store.js'

// Every user action: buttons ([data-cmd]), keys and key hints all come from this table.
// In Present only commands marked `present` run; everything else would change the layout.
const commands = {}
export const command = (id, keys, run, present = false) => { commands[id] = { keys: [].concat(keys ?? []), run, present } }

const runnable = id => commands[id] && (!ui.presenting || commands[id].present)
export const run = id => { if (runnable(id)) commands[id].run() }
export const hint = id => { const k = commands[id].keys[0]; return k ? ` (${k === ' ' ? 'Space' : k.toUpperCase()})` : '' }

export function onKey(e) {
  const id = Object.keys(commands).find(id => commands[id].keys.includes(e.key.toLowerCase()))
  if (!runnable(id)) return
  e.preventDefault()
  run(id)
}

export function wireButtons() {
  for (const b of document.querySelectorAll('[data-cmd]')) {
    b.addEventListener('click', () => run(b.dataset.cmd))
    if (b.title) b.title += hint(b.dataset.cmd)
  }
}
