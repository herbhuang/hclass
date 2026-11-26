import { $, el, stage } from '../core/dom.js'
import { state, set } from '../core/store.js'
import { command, hint } from '../core/commands.js'
import { panes } from '../panes/index.js'
import { TILES, setLayout, stackPanes } from './layout.js'

// ---------- tabs: click shows / hides a panel, drag left or right changes the order ----------
const tabsEl = document.querySelector('.tabs')
for (const p of panes) {
  const tab = el('button', 'tab bar-btn')
  tab.dataset.pane = p.id
  tab.title = `Click to show / hide the ${p.name.toLowerCase()}. Drag to reorder: left is in front.`
  tab.style.setProperty('--pane-band', `var(--band-${p.id})`)
  tab.append(el('span', 'tab-num'), p.name)
  tabsEl.append(tab)
}
function togglePane(k) {
  const show = { ...state.show, [k]: !state.show[k] }
  if (Object.values(show).some(Boolean)) set({ show })
}
panes.forEach((p, i) => command('pane' + (i + 1), String(i + 1), () => togglePane(state.order[i])))

let tabDragged = false   // a drag ends in a click on the tab; this keeps that click from toggling it
tabsEl.addEventListener('click', e => {
  const tab = e.target.closest('.tab')
  if (!tab) return
  if (tabDragged) tabDragged = false; else togglePane(tab.dataset.pane)
})
tabsEl.addEventListener('pointerdown', e => {
  const tab = e.target.closest('.tab')
  if (!tab || e.button) return
  const sx = e.clientX, grab = e.clientX - tab.getBoundingClientRect().left
  let moved = false
  // listen on the window: moving the tab in the DOM would drop pointer capture
  const move = ev => {
    if (!moved && Math.abs(ev.clientX - sx) < 6) return
    moved = true
    tab.classList.add('dragging')
    const left = ev.clientX - tabsEl.getBoundingClientRect().left - grab, mid = left + tab.offsetWidth / 2
    const others = [...tabsEl.children].filter(o => o !== tab)
    const next = others.find(o => mid < o.offsetLeft + o.offsetWidth / 2) || null
    if (next !== tab.nextElementSibling) {
      const before = new Map(others.map(o => [o, o.offsetLeft]))
      tabsEl.insertBefore(tab, next)
      for (const [o, x] of before) {   // slide the others from where they were
        const dx = x - o.offsetLeft
        if (!dx) continue
        o.classList.remove('sliding'); o.style.transform = `translateX(${dx}px)`
        void o.offsetWidth
        o.classList.add('sliding'); o.style.transform = ''
      }
    }
    tab.style.transform = `translateX(${left - tab.offsetLeft}px)`
  }
  const up = () => {
    removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up)
    if (!moved) return
    tab.classList.remove('dragging')
    tab.classList.add('sliding'); tab.style.transform = ''   // settle into its slot
    tabDragged = true
    setTimeout(() => { tabDragged = false })   // no click came after all
    set({ order: [...tabsEl.querySelectorAll('.tab')].map(o => o.dataset.pane) })
  }
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up)
})

// ---------- Free: click to free the panels; hold half a second to stack them ----------
// The button fills from the top, slow-fast-slow; letting go early drains it gently; a full hold fills, stacks, then fades.
const bFree = $('b-free'), HOLD = 500
bFree.title = `Move and resize panels freely${hint('layout')}. Hold to stack them like a pile of windows${hint('stack')}`
const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
const easeOut = t => 1 - (1 - t) ** 3
let holdTimer, held = false, fill = 0, glow = 0, anim = 0
function drawFill() {
  bFree.style.setProperty('--fill', fill)
  bFree.style.setProperty('--glow', glow)
  bFree.classList.toggle('full', fill > 0.55)
}
function tweenFill(to, ms, ease, done) {
  const id = ++anim, f0 = fill, g0 = glow, t0 = performance.now()
  const step = now => {
    if (id !== anim) return
    const t = Math.min(1, (now - t0) / ms), e = ease(t)
    fill = f0 + (to.fill - f0) * e; glow = g0 + (to.glow - g0) * e
    drawFill()
    if (t < 1) requestAnimationFrame(step); else done?.()
  }
  requestAnimationFrame(step)
}
bFree.addEventListener('pointerdown', e => {
  if (e.button) return
  held = false
  tweenFill({ fill: 1, glow: 1 }, HOLD * (1 - fill), easeInOut)
  holdTimer = setTimeout(() => {
    held = true
    stage.classList.add('stacking')
    stackPanes()
    setTimeout(() => stage.classList.remove('stacking'), 350)   // the CSS glide takes .3s
    setTimeout(() => tweenFill({ fill: 0, glow: 0 }, 450, easeOut), 160)   // hold full a beat, then fade
  }, HOLD * (1 - fill))
})
for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) bFree.addEventListener(ev, () => {
  clearTimeout(holdTimer)
  if (!held && (fill > 0 || glow > 0)) tweenFill({ fill: 0, glow: 0 }, 220 + 260 * fill, easeOut)
})
bFree.onclick = () => { if (held) held = false; else setLayout('free') }

export function drawTaskbar() {
  const free = state.layout === 'free'
  $('b-tile').setAttribute('aria-pressed', !free)
  bFree.setAttribute('aria-pressed', free)
  for (const n of $('tile-name').children) n.classList.toggle('on', n.dataset.tile === state.tile)
  $('b-tile').title = `Tile: ${TILES.find(t => t[0] === state.tile)[1]}. Click again for columns, rows or matrix${hint('tile')}`
  // tabs in panel order, numbered for the 1–4 keys
  if ([...tabsEl.children].map(t => t.dataset.pane).join() !== state.order.join())
    for (const k of state.order) tabsEl.append(tabsEl.querySelector(`[data-pane="${k}"]`))
  ;[...tabsEl.children].forEach((t, i) => {
    t.querySelector('.tab-num').textContent = i + 1
    t.setAttribute('aria-pressed', !!state.show[t.dataset.pane])
  })
}
