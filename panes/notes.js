import { $ } from '../core/dom.js'
import { state, ui, save, set, alignOf } from '../core/store.js'
import { command } from '../core/commands.js'
import { sizePx } from './size.js'

// Fit = largest size where every whole word fits; a pt size scrolls instead
function fit() {
  const t = $('notes-text'), fixed = sizePx('notes')
  $('p-notes').classList.toggle('fixed', !!fixed)
  if (!t.clientHeight) return
  t.style.paddingTop = ''
  if (fixed) t.style.fontSize = fixed + 'px'
  else fitSize(t)
  // vertical alignment: push the text down by the spare height
  const v = alignOf('notes').split(' ')[0], cs = getComputedStyle(t), range = document.createRange()
  range.selectNodeContents(t)
  const spare = t.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - range.getBoundingClientRect().height
  if (spare > 0 && v !== 'top') t.style.paddingTop = `calc(var(--body-pad) + ${spare * (v === 'middle' ? 0.5 : 1)}px)`
}
function fitSize(t) {
  let lo = 12, hi = Math.max(12, Math.min(t.clientHeight / 3, t.clientWidth / 8))
  for (let i = 0; i < 10; i++) {
    const mid = (lo + hi) / 2
    t.style.fontSize = mid + 'px'
    if (t.scrollHeight <= t.clientHeight && t.scrollWidth <= t.clientWidth) lo = mid; else hi = mid
  }
  t.style.fontSize = Math.floor(lo) + 'px'
}

command('notes', 'n', () => { set({ show: { ...state.show, notes: true } }); $('notes-text').focus() })
command('clear-notes', null, () => set({ note: '' }))

export default {
  id: 'notes', name: 'Notes', shown: false, sized: true, align: 'top start', options: [],
  tools: `<button class="link" id="b-notes-clear" data-cmd="clear-notes" title="Erase all notes">Clear</button>`,
  body: `<div id="notes-text" contenteditable="plaintext-only" spellcheck="false" aria-label="Notes" data-placeholder="Click and type notes for the class…"></div>`,

  init() { $('notes-text').oninput = () => { state.note = $('notes-text').textContent; save(); fit() } },
  render() {
    const t = $('notes-text')
    t.setAttribute('contenteditable', ui.presenting ? 'false' : 'plaintext-only')
    if (ui.presenting) t.blur()
    if (document.activeElement !== t) t.textContent = state.note
  },
  fit,
}
