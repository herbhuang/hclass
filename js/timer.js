import { save, T } from './state.js'
import { render } from './render.js'

// ---------- timer ----------
export const left = () => T.end ? Math.max(0, T.end - Date.now()) : T.left
export const running = () => T.end > 0 && left() > 0
export function start() { if (left() === 0) T.left = T.dur; T.end = Date.now() + T.left; save(); render() }
function pause() { T.left = left(); T.end = 0; save(); render() }
export const toggle = () => running() ? pause() : start()
export function reset() { T.left = T.dur; T.end = 0; save(); render() }
export function preset(min) { T.dur = T.left = min * 60e3; start() }
// count down to a clock time: the next time that clock time comes round
export function nextAt(h, m) {
  const t = new Date(); t.setHours(h, m, 0, 0)
  if (t <= Date.now()) t.setDate(t.getDate() + 1)
  return t
}
// "4pm", "4:30 pm", "16:00", "1630", "4" → the next such time; a bare 1–12 means whichever of AM/PM comes first
export function parseUntil(str) {
  const m = str.trim().toLowerCase().match(/^(\d{1,2})(?:[:.h]?(\d{2}))?\s*(?:([ap])\.?\s*m?\.?)?$/)
  if (!m) return null
  let h = +m[1]; const min = +(m[2] || 0), ap = m[3]
  if (min > 59 || h > 23 || (ap && (h < 1 || h > 12))) return null
  if (ap) return nextAt(h % 12 + (ap === 'p' ? 12 : 0), min)
  const a = nextAt(h, min)
  if (h >= 1 && h <= 12 && !m[1].startsWith('0')) { const b = nextAt(h % 12 + 12, min); return b < a ? b : a }
  return a
}
export function until(t) { T.dur = T.left = t - Date.now(); T.end = +t; save(); render() }
export function addMinute() {
  if (T.end && left() > 0) T.end += 60e3; else { T.left = left() + 60e3; T.end = 0 }
  T.dur = Math.max(T.dur, left()); save(); render()
}
// ---------- formatting ----------
const pad = n => String(n).padStart(2, '0')
export function fmtLeft(ms) {
  const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60
  return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${pad(m)}:${pad(s % 60)}`
}
export const parseMinutes = str => {   // "5", "2.5", "1:30" (min:sec)
  const m = str.trim().match(/^(\d+(?:\.\d+)?)(?::(\d{1,2}))?\s*(?:m|min|mins|minutes)?$/i)
  if (!m || (m[2] && +m[2] > 59)) return null
  const ms = (+m[1] * 60 + +(m[2] || 0)) * 1000
  return ms > 0 && ms <= 24 * 3600e3 ? ms : null
}
export function beep() {
  try {
    const ac = new AudioContext()
    for (let i = 0; i < 3; i++) {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.5
      o.frequency.value = 880; o.connect(g); g.connect(ac.destination)
      g.gain.setValueAtTime(0.3, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.35)
      o.start(t); o.stop(t + 0.35)
    }
  } catch {}
}
