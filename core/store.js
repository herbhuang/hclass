import { PALETTES, DEFAULT_FONT } from './theme.js'
import { migrateAlign } from './align.js'
import { DATE_DEFAULT } from './format.js'

// Saved in localStorage; the picture gets its own key so a too-big image can't lose the rest.
// Each feature fills in and validates its own part of `state` when it loads (layout, timer, panes).
let saved = {}
try { saved = JSON.parse(localStorage.hclockClass) || {} } catch {}
export const state = { ...saved }
for (const k of ['h12', 'sec', 'sound', 'showNote', 'view', 'dark']) delete state[k]
try { state.pic = localStorage.hclockPic || state.pic } catch {}

export const HOURS = ['system', '24', '12']
export const FRAMES = [['clean', 'Content'], ['framed', 'Widget']]
export const defaultPrefs = () => ({ palette: 'teemoo', font: DEFAULT_FONT, align: 'middle center', frame: 'clean', hours: 'system', date: DATE_DEFAULT })
const OLD_DATES = { long: 'dddd, MMMM D', short: 'ddd, MMM D', full: 'dddd, MMMM D, YYYY', numeric: 'YYYY-MM-DD' }
const old = saved.prefs || {}, def = defaultPrefs()
state.prefs = {
  palette: PALETTES[old.palette] ? old.palette : (old.dark || saved.dark) ? 'night' : def.palette,
  font: typeof old.font === 'string' && !(old.font in { mono: 1, sans: 1, serif: 1, rounded: 1 }) ? old.font : def.font,
  align: migrateAlign(old.align) || def.align,
  frame: FRAMES.some(f => f[0] === old.frame) ? old.frame : def.frame,
  hours: HOURS.includes(old.hours) ? old.hours : HOURS.includes(saved.style?.clock?.hours) ? saved.style.clock.hours : def.hours,
  date: typeof old.date !== 'string' ? def.date : OLD_DATES[old.date] || old.date,
}

export let saveFailed = false
let savedPic
function save() {
  try { localStorage.hclockClass = JSON.stringify({ ...state, pic: '' }) } catch {}
  if (state.pic === savedPic) return
  savedPic = state.pic
  try { state.pic ? localStorage.hclockPic = state.pic : localStorage.removeItem('hclockPic'); saveFailed = false }
  catch { saveFailed = true; try { localStorage.removeItem('hclockPic') } catch {} }
}

export const ui = { presenting: false }

let draw = () => {}
export const onDraw = fn => { draw = fn }
export const redraw = () => draw()
export const set = patch => { Object.assign(state, patch); save(); draw() }

export const S = k => state.style[k]
export const alignOf = k => S(k).align !== 'default' ? S(k).align : state.prefs.align
