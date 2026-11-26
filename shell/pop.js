import { $, el } from '../core/dom.js'
import { VALIGN, HALIGN, alignName } from '../core/align.js'

// One popover at a time. `build()` returns { title, band, form, foot, focus? }; it is built again after
// every draw so it shows the current state, except while the user is typing in one of its fields.
const pop = $('pop')
let cur = null

export function openPop(scope, anchor, build) {
  if (cur?.scope === scope) return closePop()
  closePop()
  cur = { scope, anchor, build }
  anchor.setAttribute('aria-pressed', true)
  pop.hidden = false
  draw()?.focus()
}
export function closePop() {
  if (!cur) return
  cur.anchor.setAttribute('aria-pressed', false)
  cur = null
  if (pop.contains(document.activeElement)) document.activeElement.blur()
  pop.hidden = true
}
export function refreshPop() {
  if (cur && !document.activeElement?.matches('.pop input[type="text"]')) draw()
}
addEventListener('pointerdown', e => { if (cur && !pop.contains(e.target) && !cur.anchor.contains(e.target)) closePop() })

function draw() {
  const { title, band, form, foot, focus } = cur.build()
  const box = el('div', 'pop-form'), row = el('div', 'row-end')
  box.append(...form)
  row.append(...foot)
  pop.style.setProperty('--pop-band', `var(--band-${band})`)
  pop.replaceChildren(el('div', 'pop-title', title), box, row)
  pop.setAttribute('aria-label', title)
  // under the panel's header, right-aligned to the panel; from the taskbar, just above it
  const pane = cur.anchor.closest('.pane'), w = pop.offsetWidth
  const right = (pane || cur.anchor).getBoundingClientRect().right
  const top = pane ? pane.querySelector('.pane-head').getBoundingClientRect().bottom : document.querySelector('.taskbar').getBoundingClientRect().top - pop.offsetHeight
  pop.style.top = Math.max(8, Math.min(top, innerHeight - pop.offsetHeight - 8)) + 'px'
  pop.style.left = Math.min(Math.max(8, right - w), innerWidth - w - 8) + 'px'
  return focus
}

// ---------- controls ----------
export function field(name, control) {
  const f = el('div', 'field')
  f.append(el('span', 'field-label', name), control)
  return f
}
export function textInput({ value = '', placeholder = '', label, inputMode } = {}) {
  const i = Object.assign(document.createElement('input'), { type: 'text', value, placeholder, spellcheck: false })
  if (inputMode) i.inputMode = inputMode
  if (label) i.setAttribute('aria-label', label)
  return i
}
export function inline(grow, ...items) {
  const box = el('div', grow ? 'inline grow' : 'inline')
  box.append(...items)
  return box
}
export function button(txt, onclick, cls = '') {
  const b = el('button', cls, txt)
  b.type = 'button'
  b.onclick = onclick
  return b
}
export function chips(list, pick) {
  const box = el('div', 'chips')
  for (const [txt, v] of list) box.append(button(txt, () => pick(v), 'chip'))
  return box
}
export function radios(name, opts, value, onPick, stack) {
  const box = el('div', 'radios' + (stack ? ' stack' : ''))
  for (const [v, txt, extra] of opts) {
    const lab = el('label', 'radio'), input = Object.assign(document.createElement('input'), { type: 'radio', name: 'f-' + name, checked: value === v })
    input.onchange = () => onPick(v)
    lab.append(input)
    if (extra) lab.append(extra)
    lab.append(txt)
    box.append(lab)
  }
  return field(name, box)
}
// 3 × 3 picker; with `def`, the value may be 'default' (follow Preferences)
export function alignField(value, def, onPick) {
  const cur = value === 'default' ? def : value, box = el('div', 'align-pick'), grid = el('div', 'align-grid')
  for (const [v] of VALIGN) for (const [h] of HALIGN) {
    const a = `${v} ${h}`, b = button('', () => onPick(a))
    b.title = alignName(a)
    b.setAttribute('aria-label', alignName(a)); b.setAttribute('aria-pressed', a === cur)
    b.style.justifyContent = { start: 'flex-start', center: 'center', end: 'flex-end' }[h]
    b.style.alignItems = { top: 'flex-start', middle: 'center', bottom: 'flex-end' }[v]
    b.append(el('i'))
    grid.append(b)
  }
  const side = el('div', 'align-side')
  side.append(el('span', 'align-name', (value === 'default' ? 'Default · ' : '') + alignName(cur)))
  if (def && value !== 'default') side.append(button('Use default', () => onPick('default'), 'link'))
  box.append(grid, side)
  return field('Align', box)
}
