import { state, onDraw } from '../core/store.js'
import { applyTheme } from '../core/theme.js'
import { panes, drawPanes, fitPanes } from '../panes/index.js'
import { drawLayout } from './layout.js'
import { drawTaskbar } from './taskbar.js'
import { drawPresent } from './present.js'
import { refreshPop } from '../core/pop.js'

// draw: everything from state, after any change. tick: the live readouts, five times a second.
let shape = ''
export function draw() {
  applyTheme(state.prefs)
  drawPresent()
  drawTaskbar()
  drawLayout()
  drawPanes()
  refreshPop()
  shape = ''
  tick()
}
export function tick() {
  const now = Date.now(), s = panes.map(p => p.tick?.(now) ?? '').join('|')
  if (s !== shape) { shape = s; fitPanes() }   // refit only when a readout's shape changes, e.g. 9:59 → 10:00
}
onDraw(draw)
