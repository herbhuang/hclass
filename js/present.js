import { $ } from './dom.js'
import { closePop } from './pop.js'

// ---------- other controls ----------
// present: full screen with only the content; nothing to edit; Esc leaves
export let presenting = false, toastTimer
function toast(msg) {
  const t = $('toast')
  t.textContent = msg; t.hidden = false; t.classList.remove('fade')
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('fade'), 1800)
}
export function present(on) {
  if (on === presenting) return
  presenting = on
  closePop()
  document.body.classList.toggle('present', on)
  $('notes-text').setAttribute('contenteditable', on ? 'false' : 'plaintext-only')
  $('b-present').setAttribute('aria-pressed', on)
  if (on) { $('notes-text').blur(); document.body.classList.add('idle'); toast('Present · P or Esc to exit'); if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {}) }   // taskbar hidden until the cursor moves
  else { $('toast').classList.add('fade'); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}) }
}
export const fullscreen = () => document.fullscreenElement ? document.exitFullscreen().catch(() => {}) : document.documentElement.requestFullscreen?.().catch(() => {})
document.addEventListener('fullscreenchange', () => {
  $('b-full').setAttribute('aria-pressed', !!document.fullscreenElement)
  if (!document.fullscreenElement) present(false)
})
// hide the cursor and controls after a few idle seconds
let idleTimer
export const wake = () => { document.body.classList.remove('idle'); clearTimeout(idleTimer); idleTimer = setTimeout(() => document.body.classList.add('idle'), presenting ? 1500 : 4000) }   // Present hides the taskbar sooner
for (const ev of ['pointermove', 'pointerdown', 'keydown']) addEventListener(ev, wake)
