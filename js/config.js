export const PANES = ['clock', 'timer', 'pic', 'notes']
export const NAMES = { clock: 'Clock', timer: 'Timer', pic: 'Picture', notes: 'Notes' }
export const IS_MAC = /mac|iphone|ipad/i.test(navigator.userAgentData?.platform || navigator.platform || navigator.userAgent)

// ---------- palettes: background, text, lines, and one color per panel ----------
const P = (bg, surface, raised, text, strong, muted, line, lineStrong, hover, tint, blue, red, clock, timer, pic, notes, warn, done, dark) =>
  ({ dark, vars: { bg, surface, raised, text, strong, muted, line, 'line-strong': lineStrong, hover, tint, blue, red,
    'band-clock': clock, 'band-timer': timer, 'band-pic': pic, 'band-notes': notes, 'band-warn': warn, 'band-done': done } })
export const PALETTES = {
  teemoo: { name: 'Teemoo', ...P('#fdf6e3', '#f6efdc', '#fffaf0', '#3d4f57', '#1f2f36', '#7d8d92', '#d9d1bb', '#93a1a1', '#efe7d0', '#e9e2cc', '#1f6fb8', '#c0392b', '#2a7f9e', '#c4541b', '#5f7a00', '#7b3f9e', '#a06f00', '#c0392b', false) },
  night: { name: 'Night', ...P('#13191c', '#1a2226', '#1e272c', '#c5cfd2', '#eef3f4', '#7f8f95', '#2d393f', '#4f6068', '#232e33', '#1d2f35', '#6aa8e8', '#ff8a7a', '#2b6e86', '#a9481a', '#4f6a10', '#6a3a87', '#8a6100', '#a8322a', true) },
  chalk: { name: 'Chalkboard', ...P('#20372c', '#1a2f25', '#243f32', '#d8e2d9', '#f6f3e8', '#9fb8a8', '#2f4d3e', '#5b7d6b', '#2a4739', '#2a4739', '#8ec5ff', '#ff9b8a', '#3f7f9c', '#c46a2f', '#7f8f2a', '#8f62aa', '#b08a1c', '#c0392b', true) },
  contrast: { name: 'High contrast', ...P('#ffffff', '#f0f0f0', '#ffffff', '#111111', '#000000', '#4a4a4a', '#c8c8c8', '#000000', '#e6e6e6', '#eeeeee', '#0047ab', '#b00020', '#0047ab', '#c2410c', '#2e7d32', '#6a1b9a', '#9a6700', '#b00020', false) },
  mono: { name: 'Grey', ...P('#f7f7f5', '#ededea', '#fbfbf9', '#333333', '#111111', '#777777', '#d6d6d2', '#8a8a86', '#e8e8e4', '#e8e8e4', '#333333', '#aa3333', '#2b2b2b', '#4a4a4a', '#3a3a3a', '#5a5a5a', '#7a5a00', '#aa3333', false) },
}
const GENERIC = ['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-monospace', 'ui-rounded', 'ui-serif', 'ui-sans-serif']
export const fontStack = name => {
  const n = (name || '').replace(/["';]/g, '').trim() || 'Menlo'
  return `${GENERIC.includes(n) ? n : `"${n}"`}, ui-monospace, monospace`
}
// alignment: 9 positions, "vertical horizontal", e.g. "top start"
export const VALIGN = [['top', 'Top'], ['middle', 'Middle'], ['bottom', 'Bottom']]
export const HALIGN = [['start', 'left'], ['center', 'center'], ['end', 'right']]
export const alignName = a => a === 'middle center' ? 'Center' : `${VALIGN.find(x => x[0] === a.split(' ')[0])[1]} ${HALIGN.find(x => x[0] === a.split(' ')[1])[1]}`
const validAlign = a => typeof a === 'string' && VALIGN.some(x => x[0] === a.split(' ')[0]) && HALIGN.some(x => x[0] === a.split(' ')[1])
export const migrateAlign = (a, v = 'middle') => validAlign(a) ? a : ['start', 'center', 'end'].includes(a) ? `${v} ${a}` : null
export const TILES = [['columns', 'Columns'], ['rows', 'Rows'], ['matrix', 'Matrix']]
export const PT = 4 / 3   // 1pt = 4/3 px

// options only one panel has
export const OWN = {
  clock: [
    ['face', 'Face', [['digital', 'Digital'], ['analog', 'Analog']]],
    ['sec', 'Seconds', [['on', 'Show'], ['off', 'Hide']]],
    ['date', 'Date', [['on', 'Show'], ['off', 'Hide']]],
  ],
  timer: [
    ['display', 'Display', [['digits', 'Digits'], ['bar', 'Bar'], ['ring', 'Ring']]],
    ['sound', 'Sound', [['on', 'On'], ['off', 'Off']]],
  ],
  pic: [],
  notes: [],
}
export const HAS_SIZE = { clock: true, timer: true, pic: false, notes: true }   // panels with text to size
export function defaultStyle(k) {
  return { ...Object.fromEntries(OWN[k].map(([key, , opts]) => [key, opts[0][0]])), size: '', align: k === 'notes' ? 'top start' : 'default' }
}
