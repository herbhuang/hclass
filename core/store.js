import { PALETTES, DEFAULT_FONT } from './theme.js'
import { migrateAlign } from './align.js'
import { DATE_DEFAULT } from './format.js'

// Saved in localStorage; the picture gets its own key so a too-big image can't lose the rest.
// Each feature fills in and validates its own part of `state` when it loads (layout, timer, panes).
let saved = {}
try { saved = JSON.parse(localStorage.hclockClass) || {} } catch {}
export const state = { note: '', pic: '', picName: '', ...saved }
for (const k of ['h12', 'sec', 'sound', 'showNote', 'view', 'dark']) delete state[k]
try { state.pic = localStorage.hclockPic || state.pic } catch {}

export const defaultPrefs = () => ({ palette: 'teemoo', font: DEFAULT_FONT, align: 'middle center', frame: 'clean', hours: 'system', date: DATE_DEFAULT })
const OLD_DATES = { long: 'dddd, MMMM D', short: 'ddd, MMM D', full: 'dddd, MMMM D, YYYY', numeric: 'YYYY-MM-DD' }
const old = saved.prefs || {}, def = defaultPrefs()
state.prefs = {
  palette: PALETTES[old.palette] ? old.palette : (old.dark || saved.dark) ? 'night' : def.palette,
  font: typeof old.font === 'string' && !(old.font in { mono: 1, sans: 1, serif: 1, rounded: 1 }) ? old.font : def.font,
  align: migrateAlign(old.align) || def.align,
  frame: old.frame === 'framed' ? 'framed' : def.frame,
  hours: ['system', '12', '24'].includes(old.hours) ? old.hours : ['12', '24'].includes(saved.style?.clock?.hours) ? saved.style.clock.hours : def.hours,
  date: typeof old.date !== 'string' ? def.date : OLD_DATES[old.date] || old.date,
}

export let saveFailed = false
let savedPic
export function save() {
  try { localStorage.hclockClass = JSON.stringify({ ...state, pic: '' }) } catch {}
  if (state.pic === savedPic) return
  savedPic = state.pic
  try { state.pic ? localStorage.hclockPic = state.pic : localStorage.removeItem('hclockPic'); saveFailed = false }
  catch { saveFailed = true; try { localStorage.removeItem('hclockPic') } catch {} }
}

// runtime only, never saved
export const ui = { presenting: false }

// the one write path: change state, save it, draw it
let draw = () => {}
export const onDraw = fn => { draw = fn }
export const redraw = () => draw()
export const set = patch => { Object.assign(state, patch); save(); draw() }

export const S = k => state.style[k]
export const alignOf = k => S(k).align !== 'default' ? S(k).align : state.prefs.align
