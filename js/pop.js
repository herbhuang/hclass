import { $, el } from './dom.js'
import { PANES, NAMES, PALETTES, VALIGN, HALIGN, alignName, OWN, HAS_SIZE, defaultStyle } from './config.js'
import { DATE_PRESETS, DATE_DEFAULT, fmtDate, hm } from './datefmt.js'
import { state, save, S, T } from './state.js'
import { left, running, start, preset, nextAt, parseUntil, until, fmtLeft, parseMinutes } from './timer.js'
import { change, endFmt, render } from './render.js'

// ---------- menus: Preferences (scope "global") and each panel's Style (scope = panel) ----------
const pop = $('pop')
export let popFor = null, popAnchor = null
export function openPop(scope, anchor) {
  if (popFor === scope) return closePop()
  popFor = scope; popAnchor = anchor
  pop.hidden = false
  for (const k of PANES) $('p-' + k).classList.toggle('editing', k === scope)
  $('b-prefs').setAttribute('aria-pressed', scope === 'global')
  buildPop()
}
export function closePop() { popFor = null; pop.hidden = true; $('b-prefs').setAttribute('aria-pressed', false); for (const k of PANES) $('p-' + k).classList.remove('editing') }
function field(name, control) {
  const f = el('div', 'field')
  f.append(el('span', 'field-label', name), control)
  return f
}
function radios(name, opts, value, onPick, stack) {
  const box = el('div', 'radios' + (stack ? ' stack' : ''))
  for (const [v, text, extra] of opts) {
    const lab = el('label', 'radio'), input = Object.assign(document.createElement('input'), { type: 'radio', name: 'f-' + name, checked: value === v })
    input.onchange = () => onPick(v)
    lab.append(input)
    if (extra) lab.append(extra)
    lab.append(text)
    box.append(lab)
  }
  return field(name, box)
}
function swatch(p) {
  const s = el('span', 'swatch')
  for (const c of [p.vars.bg, p.vars['band-clock'], p.vars['band-timer'], p.vars['band-pic'], p.vars['band-notes']]) {
    const i = el('i'); i.style.background = c; s.append(i)
  }
  return s
}

// 3 × 3 alignment picker; a panel can also follow the default from Preferences
function alignField(value, def, onPick) {
  const cur = value === 'default' ? def : value, box = el('div', 'align-pick'), grid = el('div', 'align-grid')
  for (const [v] of VALIGN) for (const [h] of HALIGN) {
    const a = `${v} ${h}`, b = el('button')
    b.type = 'button'; b.title = alignName(a)
    b.setAttribute('aria-label', alignName(a)); b.setAttribute('aria-pressed', a === cur)
    b.style.justifyContent = { start: 'flex-start', center: 'center', end: 'flex-end' }[h]
    b.style.alignItems = { top: 'flex-start', middle: 'center', bottom: 'flex-end' }[v]
    b.append(el('i'))
    b.onclick = () => onPick(a)
    grid.append(b)
  }
  // beside the grid, always in the same place: the name, and under it "Use default" when this panel overrides it
  const side = el('div', 'align-side')
  side.append(el('span', 'align-name', (value === 'default' ? 'Default · ' : '') + alignName(cur)))
  if (def && value !== 'default') { const d = el('button', 'link', 'Use default'); d.onclick = () => onPick('default'); side.append(d) }
  box.append(grid, side)
  return field('Align', box)
}

// Set timer: minutes or a clock time in one window; nothing starts until a choice is made here
function buildSet() {
  const title = el('div', 'pop-title', 'Set timer'), form = el('div', 'pop-form')
  pop.style.setProperty('--pop-band', 'var(--band-timer)')
  const fmt = endFmt, go = el('button', 'primary', 'Start'), cancel = el('button', '', 'Cancel')
  const mkInput = (ph, label) => { const i = Object.assign(document.createElement('input'), { type: 'text', spellcheck: false, placeholder: ph }); i.setAttribute('aria-label', label); return i }
  const chips = (list, pick) => { const box = el('div', 'chips'); for (const [txt, v] of list) { const b = el('button', 'chip', txt); b.type = 'button'; b.onclick = () => pick(v); box.append(b) } return box }
  const done = f => { f(); closePop() }

  // minutes
  const minIn = mkInput('e.g. 5 or 2:30', 'Minutes'), minBox = el('div', 'inline'); minBox.append(minIn, el('span', '', 'min'))
  const minChips = chips([1, 3, 5, 10, 15, 30].map(m => [m + '', m]), m => done(() => preset(m)))
  // until a clock time; quick picks are the next four quarter hours at least five minutes away
  const untilIn = mkInput(fmt.format(nextAt(16, 0)), 'Clock time'), untilBox = el('div', 'inline'); untilBox.append(untilIn)
  const q = 15 * 60e3, first = Math.ceil((Date.now() + 5 * 60e3) / q) * q
  const untilChips = chips([0, 1, 2, 3].map(i => [fmt.format(first + i * q), first + i * q]), t => done(() => until(new Date(t))))

  const note = el('span', 'field-note')
  let last = 'min'   // the field typed in last decides what Start does
  const target = () => {
    if (last === 'min') { const ms = parseMinutes(minIn.value); return ms && { ms, end: Date.now() + ms } }
    const t = parseUntil(untilIn.value); return t && { ms: t - Date.now(), end: +t, at: t }
  }
  function update() {
    const t = target(), cur = last === 'min' ? minIn : untilIn
    go.disabled = !t
    minIn.classList.toggle('invalid', last === 'min' && !!minIn.value.trim() && !t)
    untilIn.classList.toggle('invalid', last === 'until' && !!untilIn.value.trim() && !t)
    note.textContent = t ? `${fmtLeft(t.ms)} · ends ${fmt.format(t.end)}` : cur.value.trim() ? 'Not a time I can read' : `Now ${fmtLeft(left())}${running() ? ` · ends ${fmt.format(T.end)}` : ''}`
  }
  minIn.oninput = () => { last = 'min'; untilIn.value = ''; update() }
  untilIn.oninput = () => { last = 'until'; minIn.value = ''; update() }
  for (const i of [minIn, untilIn]) i.onkeydown = e => { if (e.key === 'Enter' && !go.disabled) go.click() }
  go.onclick = () => { const t = target(); if (!t) return; done(() => t.at ? until(t.at) : (T.dur = T.left = t.ms, start())) }
  cancel.onclick = closePop
  update()
  form.append(field('Minutes', minBox), field('', minChips), field('Until', untilBox), field('', untilChips), field('', note))
  const foot = el('div', 'row-end'); foot.append(cancel, go)
  pop.replaceChildren(title, form, foot)
  pop.setAttribute('aria-label', title.textContent)
  return minIn
}

export function buildPop() {
  if (popFor === 'set') {
    const input = buildSet(), w = pop.offsetWidth, box = $('p-timer').getBoundingClientRect()
    const top = $('p-timer').querySelector('.pane-head').getBoundingClientRect().bottom
    pop.style.top = Math.max(8, Math.min(top, innerHeight - pop.offsetHeight - 8)) + 'px'
    pop.style.left = Math.min(Math.max(8, box.right - w), innerWidth - w - 8) + 'px'
    input.focus()
    return
  }
  const scope = popFor, global = scope === 'global', form = el('div', 'pop-form')
  const title = el('div', 'pop-title', global ? 'Preferences' : `${NAMES[scope]} style`)
  pop.style.setProperty('--pop-band', global ? 'var(--band-clock)' : `var(--band-${scope})`)
  if (global) {
    form.append(radios('Colors', Object.entries(PALETTES).map(([id, p]) => [id, p.name, swatch(p)]), state.prefs.palette,
      v => { state.prefs.palette = v; change() }, true))
    // font family: typed, applied as you type
    const font = Object.assign(document.createElement('input'), { type: 'text', value: state.prefs.font, spellcheck: false })
    font.setAttribute('list', 'font-list')
    font.oninput = () => { state.prefs.font = font.value.trim() || 'Menlo'; save(); render({ keepPop: true }) }
    const fontBox = el('div', 'inline grow'); fontBox.append(font)
    const fontField = field('Font family', fontBox)
    form.append(fontField)
    const now = new Date()
    form.append(radios('Time', [['system', `System (${hm('system').format(now)})`], ['24', hm('24').format(now)], ['12', hm('12').format(now)]], state.prefs.hours, v => { state.prefs.hours = v; change() }))
    // date: a pattern box, presets that fill it, and a live preview
    const dateIn = Object.assign(document.createElement('input'), { type: 'text', value: state.prefs.date, spellcheck: false, placeholder: DATE_DEFAULT })
    dateIn.setAttribute('aria-label', 'Date pattern')
    dateIn.title = 'LLLL / LL / L system date · YYYY year · MM month · MMM / MMMM month name · DD day · ddd / dddd weekday · WW ISO week · [text] as is'
    const dateBox = el('div', 'inline grow'); dateBox.append(dateIn)
    const preview = el('span', 'field-note'), presets = el('div', 'chips')
    const showDate = () => {
      preview.textContent = 'Preview: ' + fmtDate(now, dateIn.value.trim())
      for (const b of presets.children) b.setAttribute('aria-pressed', b.dataset.pat === (dateIn.value.trim() || DATE_DEFAULT))
    }
    for (const [name, pat] of DATE_PRESETS) {
      const b = el('button', 'chip', name); b.type = 'button'; b.dataset.pat = pat; b.title = pat
      b.onclick = () => { dateIn.value = pat; dateIn.oninput() }
      presets.append(b)
    }
    dateIn.oninput = () => { state.prefs.date = dateIn.value.trim() || DATE_DEFAULT; save(); render({ keepPop: true }); showDate() }
    showDate()
    form.append(field('Date', dateBox), field('', presets), field('', preview))
    form.append(alignField(state.prefs.align, null, v => { state.prefs.align = v; change() }))
    form.append(radios('Present mode', [['clean', 'Content'], ['framed', 'Widget']], state.prefs.frame, v => { state.prefs.frame = v; change() }))
  } else {
    for (const [key, name, opts] of OWN[scope]) form.append(radios(name, opts, S(scope)[key], v => { S(scope)[key] = v; change() }))
    if (HAS_SIZE[scope]) {
      const size = Object.assign(document.createElement('input'), { type: 'text', value: S(scope).size, placeholder: 'Fit', inputMode: 'decimal' })
      size.setAttribute('aria-label', 'Font size in points')
      size.oninput = () => {
        const v = size.value.trim().replace(/\s*pt$/i, '')
        const ok = v === '' || (/^\d+(\.\d+)?$/.test(v) && +v >= 6 && +v <= 900)
        size.classList.toggle('invalid', !ok)
        if (!ok) return
        S(scope).size = v; save(); render({ keepPop: true })
      }
      const box = el('div', 'inline'); box.append(size, el('span', '', 'pt'))
      form.append(field('Font size', box))
    }
    form.append(alignField(S(scope).align, state.prefs.align, v => { S(scope).align = v; change() }))
  }
  const foot = el('div', 'row-end'), resetB = el('button', '', global ? 'Reset' : 'Reset panel'), done = el('button', 'primary', 'Done')
  resetB.onclick = () => {
    if (global) state.prefs = { palette: 'teemoo', font: 'Menlo', align: 'middle center', frame: 'clean', hours: 'system', date: DATE_DEFAULT }
    else state.style[scope] = defaultStyle(scope)
    change()
  }
  done.onclick = closePop
  foot.append(resetB, done)
  pop.replaceChildren(title, form, foot)
  pop.setAttribute('aria-label', title.textContent)
  // place it under its header, inside the window
  const w = pop.offsetWidth
  const box = global ? popAnchor.getBoundingClientRect() : $('p-' + scope).getBoundingClientRect()
  const top = global ? document.querySelector('.taskbar').getBoundingClientRect().top - pop.offsetHeight : popAnchor.closest('.pane-head').getBoundingClientRect().bottom
  pop.style.top = Math.max(8, Math.min(top, innerHeight - pop.offsetHeight - 8)) + 'px'
  pop.style.left = Math.min(Math.max(8, box.right - w), innerWidth - w - 8) + 'px'
}
for (const b of document.querySelectorAll('.b-style')) b.onclick = () => openPop(b.dataset.pane, b)
$('b-prefs').onclick = () => openPop('global', $('b-prefs'))
addEventListener('pointerdown', e => { if (popFor && !pop.contains(e.target) && !e.target.closest('.b-style, #b-prefs, #b-set')) closePop() })
