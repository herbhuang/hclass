import { stage, root } from '../core/dom.js'
import { state, ui, save, set } from '../core/store.js'
import { command } from '../core/commands.js'
import { panes, paneEl } from '../panes/index.js'

// Tile: panels share the screen (columns, rows or matrix). Free: drag and resize them on a square grid.
export const TILES = [['columns', 'Columns'], ['rows', 'Rows'], ['matrix', 'Matrix']]
if (state.layout !== 'free') state.layout = 'tile'
if (!TILES.some(t => t[0] === state.tile)) state.tile = 'columns'
state.rects ??= {}

const tabsEl = document.querySelector('.tabs')
function applyOrder() {
  const sameOrder = [...tabsEl.children].map(t => t.dataset.pane).join() === state.order.join()
  state.order.forEach((k, i) => {
    const tab = tabsEl.querySelector(`[data-pane="${k}"]`)
    if (!sameOrder) tabsEl.append(tab)
    tab.querySelector('.tab-num').textContent = i + 1
    const el = paneEl(k)
    el.style.order = i
    el.style.zIndex = state.layout === 'free' ? panes.length - i : ''
  })
}
function bringToFront(k) { state.order = [k, ...state.order.filter(o => o !== k)]; applyOrder() }
function placePane(el, r) { Object.assign(el.style, { left: r.x + '%', top: r.y + '%', width: r.w + '%', height: r.h + '%' }) }

// a matrix's last panel stretches over any empty cells
function applyTile() {
  const shown = state.order.filter(k => state.show[k]), n = shown.length
  stage.dataset.tile = state.tile
  const cols = state.tile === 'matrix' ? Math.ceil(Math.sqrt(n)) : 0
  stage.style.gridTemplateColumns = cols ? `repeat(${cols}, minmax(0, 1fr))` : ''
  stage.style.gridTemplateRows = cols ? `repeat(${Math.ceil(n / cols)}, minmax(0, 1fr))` : ''
  for (const p of panes) paneEl(p.id).style.gridColumn = ''
  if (cols && n % cols) paneEl(shown[n - 1]).style.gridColumn = `span ${cols - (n % cols) + 1}`
}

export function drawLayout() {
  const free = state.layout === 'free'
  stage.classList.toggle('free', free)
  applyOrder()
  applyTile()
  panes.forEach((p, i) => {
    const el = paneEl(p.id)
    if (free) placePane(el, state.rects[p.id] = snapRect(state.rects[p.id] || { x: 5 + i * 5, y: 5 + i * 5, w: 45, h: 60 }))
    else for (const prop of ['left', 'top', 'width', 'height']) el.style[prop] = ''
  })
}

function cycleTile() {
  if (state.layout === 'free') return set({ layout: 'tile' })
  const i = TILES.findIndex(t => t[0] === state.tile)
  set({ tile: TILES[(i + 1) % TILES.length][0] })
}
// entering Free keeps the panels where Tile had them
export function setLayout(l) {
  if (l === 'free' && state.layout !== 'free' && state.order.some(k => state.show[k] && !state.rects[k])) {
    const sr = stage.getBoundingClientRect(), r1 = v => Math.round(v * 10) / 10
    for (const k of state.order) {
      if (!state.show[k]) continue
      const r = paneEl(k).getBoundingClientRect()
      state.rects[k] = { x: r1((r.left - sr.left) / sr.width * 100), y: r1((r.top - sr.top) / sr.height * 100), w: r1(r.width / sr.width * 100), h: r1(r.height / sr.height * 100) }
    }
  }
  set({ layout: l })
}
// every shown panel cascades like a pile of windows, the front panel lowest and rightmost
export function stackPanes() {
  const g = gridLines()
  state.order.filter(k => state.show[k]).reverse().forEach((k, j) => {
    state.rects[k] = snapRect({ x: g.cx * (1 + j), y: g.top + g.cy * (1 + j), w: 55, h: 60 })
  })
  set({ layout: 'free' })
}
command('tile', 't', cycleTile)
command('layout', 'g', () => setLayout(state.layout === 'free' ? 'tile' : 'free'))
command('stack', 's', stackPanes)

// ---------- the grid: square cells about 50px, rows counted from the bottom (where the taskbar is) ----------
let GRID = 30
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
// in % of the stage; the top row may be a partial cell, so the highest line is "top", not 0
function gridLines() {
  const cx = 100 / GRID, cy = cx * stage.clientWidth / Math.max(1, stage.clientHeight)
  return { cx, cy, top: 100 - Math.floor(100 / cy + 1e-6) * cy }
}
const lineX = (v, g) => clamp(Math.round(v / g.cx) * g.cx, 0, 100)
const lineY = (v, g) => clamp(100 - Math.round((100 - v) / g.cy) * g.cy, g.top, 100)
// any rect → every edge on a grid line, inside the stage, at least 3 cells each way
function snapRect(r) {
  const g = gridLines(), minW = 3 * g.cx, minH = 3 * g.cy
  let L = lineX(r.x, g), R = lineX(r.x + r.w, g), T = lineY(r.y, g), B = lineY(r.y + r.h, g)
  if (R - L < minW) { R = Math.min(100, L + minW); L = R - minW }
  if (B - T < minH) { B = Math.min(100, T + minH); T = B - minH }
  return { x: L, y: T, w: R - L, h: B - T }
}
new ResizeObserver(() => {
  GRID = Math.max(16, Math.round(stage.clientWidth / 50))
  root.style.setProperty('--cell', stage.clientWidth / GRID + 'px')
  if (state.layout === 'free' && !document.querySelector('.pane.moving'))
    for (const p of panes) if (state.rects[p.id]) placePane(paneEl(p.id), state.rects[p.id] = snapRect(state.rects[p.id]))
}).observe(stage)

// ---------- moving: drag by the header, resize from any edge or corner ----------
for (const p of panes) for (const dir of ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']) {
  const h = Object.assign(document.createElement('span'), { className: 'rh', title: 'Drag to resize' })
  h.dataset.dir = dir
  h.setAttribute('aria-hidden', 'true')
  paneEl(p.id).append(h)
}

// the shown position glides to the goal, so each jump from one grid line to the next is smooth:
// each frame closes the same share of the remaining distance, time-based so any frame rate feels the same
const calm = matchMedia('(prefers-reduced-motion: reduce)')
function springFor(pane, from) {
  const pos = { ...from }, sp = { goal: { ...from }, running: false }
  let last = 0
  const step = now => {
    const dt = last ? Math.min(50, now - last) : 16; last = now
    const k = 1 - Math.exp(-dt / 45)
    let busy = false
    for (const key of ['x', 'y', 'w', 'h']) {
      pos[key] += (sp.goal[key] - pos[key]) * k
      if (Math.abs(sp.goal[key] - pos[key]) > 0.01) busy = true
    }
    if (!busy || calm.matches) Object.assign(pos, sp.goal)
    placePane(pane, pos)
    if (busy && !calm.matches) requestAnimationFrame(step); else { sp.running = false; last = 0 }
  }
  sp.kick = () => { if (!sp.running) { sp.running = true; requestAnimationFrame(step) } }
  return sp
}

stage.addEventListener('pointerdown', e => {
  if (state.layout !== 'free' || e.button || ui.presenting) return
  const pane = e.target.closest('.pane'), dir = e.target.closest('.rh')?.dataset.dir || ''
  if (!pane || (!dir && (!e.target.closest('.pane-head') || e.target.closest('button, input')))) return
  e.preventDefault()
  const k = pane.dataset.pane, r0 = state.rects[k], sr = stage.getBoundingClientRect(), sx = e.clientX, sy = e.clientY
  bringToFront(k)
  pane.classList.add('moving')
  document.body.classList.add('placing')
  pane.setPointerCapture(e.pointerId)
  const spring = springFor(pane, { ...r0 })
  const s0 = state.rects[k] = snapRect(r0)
  let lastEv = e
  const place = ev => {
    const g = gridLines(), minW = 3 * g.cx, minH = 3 * g.cy
    const dx = (ev.clientX - sx) / sr.width * 100, dy = (ev.clientY - sy) / sr.height * 100
    let L = s0.x, R = s0.x + s0.w, T = s0.y, B = s0.y + s0.h
    if (!dir) {
      L = clamp(lineX(s0.x + dx, g), 0, 100 - s0.w); R = L + s0.w
      T = clamp(lineY(s0.y + dy, g), g.top, 100 - s0.h); B = T + s0.h
    }
    if (dir.includes('e')) R = clamp(lineX(R + dx, g), L + minW, 100)
    if (dir.includes('w')) L = clamp(lineX(L + dx, g), 0, R - minW)
    if (dir.includes('s')) B = clamp(lineY(B + dy, g), T + minH, 100)
    if (dir.includes('n')) T = clamp(lineY(T + dy, g), g.top, B - minH)
    state.rects[k] = spring.goal = { x: L, y: T, w: R - L, h: B - T }
    spring.kick()
  }
  pane.onpointermove = ev => { lastEv = ev; place(ev) }
  pane.onpointerup = pane.onpointercancel = () => {
    pane.onpointermove = pane.onpointerup = pane.onpointercancel = null
    pane.classList.remove('moving')
    place(lastEv)
    document.body.classList.remove('placing')
    save()
  }
})
