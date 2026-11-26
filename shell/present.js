import { $ } from '../core/dom.js'
import { state, ui, redraw } from '../core/store.js'
import { command } from '../core/commands.js'
import { closePop } from '../core/pop.js'

// Present: full screen with only the content; the layout is locked and nothing is editable; Esc leaves.
// "Content" also drops panel titles and borders.
let toastTimer, idleTimer, ownFull = false
const enterFull = () => document.documentElement.requestFullscreen?.().catch(() => {})
function toast(msg) {
  const t = $('toast')
  t.textContent = msg; t.hidden = false; t.classList.remove('fade')
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('fade'), 1800)
}
export function present(on) {
  if (on === ui.presenting) return
  ui.presenting = on
  closePop()
  document.body.classList.toggle('present', on)
  $('b-present').setAttribute('aria-pressed', on)
  if (on) { document.body.classList.add('idle'); toast('Present · P or Esc to exit'); ownFull = !document.fullscreenElement; if (ownFull) enterFull() }   // taskbar hidden until the cursor moves
  else { $('toast').classList.add('fade'); if (ownFull && document.fullscreenElement) document.exitFullscreen().catch(() => {}) }
  redraw()
  if (!on) wake()
}
const fullscreen = () => document.fullscreenElement ? document.exitFullscreen().catch(() => {}) : enterFull()
document.addEventListener('fullscreenchange', () => {
  $('b-full').setAttribute('aria-pressed', !!document.fullscreenElement)
  if (!document.fullscreenElement) present(false)
})
command('present', 'p', () => present(!ui.presenting), true)
command('fullscreen', 'f', fullscreen, true)

export const drawPresent = () => document.body.classList.toggle('clean', state.prefs.frame === 'clean')

// hide the cursor and controls after a few idle seconds, sooner in Present.
// Capture phase: runs before any handler, so Present can hide the taskbar right after the key that started it.
const wake = () => { document.body.classList.remove('idle'); clearTimeout(idleTimer); idleTimer = setTimeout(() => document.body.classList.add('idle'), ui.presenting ? 1500 : 4000) }
for (const ev of ['pointermove', 'pointerdown', 'keydown']) addEventListener(ev, wake, true)
wake()
