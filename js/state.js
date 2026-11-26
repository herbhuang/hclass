import { PANES, PALETTES, migrateAlign, TILES, defaultStyle } from './config.js'
import { OLD_DATES, DATE_DEFAULT } from './datefmt.js'

// ---------- state (saved in localStorage; the picture gets its own key) ----------
let saved = {}
try { saved = JSON.parse(localStorage.hclockClass) || {} } catch {}
export const state = {
  layout: 'tile', tile: 'columns', rects: {}, order: PANES, note: '', pic: '', picName: '', ...saved,
  show: { clock: true, timer: true, pic: false, notes: false, ...saved.show },
  timer: { dur: 5 * 60e3, left: 5 * 60e3, end: 0, ...saved.timer },   // end > 0 while running
}
const oldPrefs = saved.prefs || {}
state.prefs = {
  palette: PALETTES[oldPrefs.palette] ? oldPrefs.palette : (oldPrefs.dark || saved.dark) ? 'night' : 'teemoo',
  font: typeof oldPrefs.font === 'string' && !(oldPrefs.font in { mono: 1, sans: 1, serif: 1, rounded: 1 }) ? oldPrefs.font : 'Menlo',
  align: migrateAlign(oldPrefs.align) || 'middle center',
  frame: oldPrefs.frame === 'framed' ? 'framed' : 'clean',   // the Present look
  hours: ['system', '12', '24'].includes(oldPrefs.hours) ? oldPrefs.hours : saved.style?.clock?.hours === '12' ? '12' : saved.style?.clock?.hours === '24' ? '24' : 'system',
  date: typeof oldPrefs.date !== 'string' ? DATE_DEFAULT : OLD_DATES[oldPrefs.date] || oldPrefs.date,
}
state.style = Object.fromEntries(PANES.map(k => {
  const def = defaultStyle(k), old = saved.style?.[k] || {}
  const s = Object.fromEntries(Object.keys(def).map(key => [key, old[key] ?? def[key]]))
  if (s.align !== 'default') s.align = migrateAlign(s.align, k === 'notes' ? 'top' : 'middle') || 'default'
  if (!/^\d+(\.\d+)?$/.test(String(s.size))) s.size = ''
  return [k, s]
}))
if (state.layout !== 'free') state.layout = 'tile'
if (!TILES.some(t => t[0] === state.tile)) state.tile = 'columns'
state.order = [...new Set([...(Array.isArray(state.order) ? state.order : []).filter(k => PANES.includes(k)), ...PANES])]
for (const k of ['h12', 'sec', 'sound', 'showNote', 'view', 'dark']) delete state[k]
try { state.pic = localStorage.hclockPic || state.pic } catch {}

export let saveFailed = false, savedPic
export function save() {
  try { localStorage.hclockClass = JSON.stringify({ ...state, pic: '' }) } catch {}
  if (state.pic === savedPic) return
  savedPic = state.pic
  try { state.pic ? localStorage.hclockPic = state.pic : localStorage.removeItem('hclockPic'); saveFailed = false }
  catch { saveFailed = true; try { localStorage.removeItem('hclockPic') } catch {} }
}
export const S = k => state.style[k]
export const alignOf = k => S(k).align !== 'default' ? S(k).align : state.prefs.align
export const T = state.timer
