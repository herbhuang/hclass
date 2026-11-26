import { $, el } from '../core/dom.js'
import { state, set, defaultPrefs } from '../core/store.js'
import { PALETTES, DEFAULT_FONT } from '../core/theme.js'
import { DATE_PRESETS, DATE_DEFAULT, fmtDate, hm } from '../core/format.js'
import { command } from '../core/commands.js'
import { panes } from '../panes/index.js'
import { openPop, closePop, field, textInput, inline, button, radios, alignField } from './pop.js'

const FONTS = ['Menlo', 'Helvetica Neue', 'Arial', 'Avenir Next', 'Futura', 'Georgia', 'Times New Roman', 'Verdana', 'Courier New', 'SF Pro Rounded']
const fontList = el('datalist')
fontList.id = 'font-list'
fontList.append(...FONTS.map(f => Object.assign(document.createElement('option'), { value: f })))
document.body.append(fontList)

function swatch(p) {
  const s = el('span', 'swatch')
  for (const c of [p.vars.bg, ...panes.map(x => p.vars['band-' + x.id])]) {
    const i = el('i'); i.style.background = c; s.append(i)
  }
  return s
}

function buildPrefs() {
  const p = state.prefs, now = new Date()
  const font = textInput({ value: p.font })
  font.setAttribute('list', 'font-list')
  font.oninput = () => { p.font = font.value.trim() || DEFAULT_FONT; set() }

  // date: a pattern box, presets that fill it, and a live preview
  const dateIn = textInput({ value: p.date, placeholder: DATE_DEFAULT, label: 'Date pattern' })
  dateIn.title = 'LLLL / LL / L system date · YYYY year · MM month · MMM / MMMM month name · DD day · ddd / dddd weekday · WW ISO week · [text] as is'
  const preview = el('span', 'field-note'), presets = el('div', 'chips')
  const showDate = () => {
    preview.textContent = 'Preview: ' + fmtDate(now, dateIn.value.trim())
    for (const b of presets.children) b.setAttribute('aria-pressed', b.dataset.pat === (dateIn.value.trim() || DATE_DEFAULT))
  }
  for (const [name, pat] of DATE_PRESETS) {
    const b = button(name, () => { dateIn.value = pat; dateIn.oninput() }, 'chip')
    b.dataset.pat = pat; b.title = pat
    presets.append(b)
  }
  dateIn.oninput = () => { p.date = dateIn.value.trim() || DATE_DEFAULT; set(); showDate() }
  showDate()

  return {
    title: 'Preferences', band: 'clock',
    form: [
      radios('Colors', Object.entries(PALETTES).map(([id, pal]) => [id, pal.name, swatch(pal)]), p.palette, v => { p.palette = v; set() }, true),
      field('Font family', inline(true, font)),
      radios('Time', [['system', `System (${hm('system').format(now)})`], ['24', hm('24').format(now)], ['12', hm('12').format(now)]], p.hours, v => { p.hours = v; set() }),
      field('Date', inline(true, dateIn)), field('', presets), field('', preview),
      alignField(p.align, null, v => { p.align = v; set() }),
      radios('Present mode', [['clean', 'Content'], ['framed', 'Widget']], p.frame, v => { p.frame = v; set() }),
    ],
    foot: [button('Reset', () => set({ prefs: defaultPrefs() })), button('Done', closePop, 'primary')],
  }
}

command('prefs', null, () => openPop('prefs', $('b-prefs'), buildPrefs), true)
command('palette', 'd', () => {
  const ids = Object.keys(PALETTES)
  state.prefs.palette = ids[(ids.indexOf(state.prefs.palette) + 1) % ids.length]
  set()
})
