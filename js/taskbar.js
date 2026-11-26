import { $, stage, tabsEl } from './dom.js'
import { state } from './state.js'
import { set } from './render.js'
import { cycleTile, setLayout, stackPanes } from './layout.js'
import { presenting } from './present.js'

// ---------- tabs: click shows / hides a panel, drag left or right changes the order ----------
let tabDragged = false
export function togglePane(k) {
  if (presenting) return
  const show = { ...state.show, [k]: !state.show[k] }
  if (Object.values(show).some(Boolean)) set({ show })
}
for (const t of document.querySelectorAll('.tab')) t.onclick = () => { if (tabDragged) tabDragged = false; else togglePane(t.dataset.pane) }
tabsEl.addEventListener('pointerdown', e => {
  const tab = e.target.closest('.tab')
  if (!tab || e.button || presenting) return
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
    setTimeout(() => { tabDragged = false })
    set({ order: [...tabsEl.querySelectorAll('.tab')].map(o => o.dataset.pane) })
  }
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up)
})
$('b-tile').onclick = cycleTile
// Free: click to free the panels; hold for half a second to stack them.
// The button fills from the top, slow-fast-slow; letting go early drains it gently; a full hold fills, stacks, then fades.
const bFree = $('b-free'), HOLD = 500
const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
const easeOut = t => 1 - (1 - t) ** 3
let holdTimer, held = false, fill = 0, glow = 0, anim = 0
function drawFill() {
  bFree.style.setProperty('--fill', fill)
  bFree.style.setProperty('--glow', glow)
  bFree.classList.toggle('full', fill > 0.55)
}
// animate fill and glow from where they are now to a target over ms, with an easing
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
  if (e.button || presenting) return
  held = false
  tweenFill({ fill: 1, glow: 1 }, HOLD * (1 - fill), easeInOut)
  holdTimer = setTimeout(() => {
    held = true
    stage.classList.add('stacking')
    stackPanes()
    setTimeout(() => stage.classList.remove('stacking'), 350)
    setTimeout(() => tweenFill({ fill: 0, glow: 0 }, 450, easeOut), 160)   // hold full a beat, then fade
  }, HOLD * (1 - fill))
})
for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) bFree.addEventListener(ev, () => {
  clearTimeout(holdTimer)
  if (!held && (fill > 0 || glow > 0)) tweenFill({ fill: 0, glow: 0 }, 220 + 260 * fill, easeOut)   // drain back up, not a snap
})
bFree.onclick = () => { if (held) held = false; else setLayout('free') }
