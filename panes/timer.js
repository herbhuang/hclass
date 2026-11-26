import { $, el, text } from '../core/dom.js'
import { state, S, set } from '../core/store.js'
import { pad, hm } from '../core/format.js'
import { command } from '../core/commands.js'
import { openPop, closePop, field, textInput, inline, button, chips } from '../shell/pop.js'
import { measureReadout, fitReadout, textWidth } from './size.js'

const T = state.timer = { dur: 5 * 60e3, left: 5 * 60e3, end: 0, ...state.timer }   // end > 0 while running
const left = () => T.end ? Math.max(0, T.end - Date.now()) : T.left
const running = () => T.end > 0 && left() > 0
function start() { if (left() === 0) T.left = T.dur; T.end = Date.now() + T.left; set() }
function pause() { T.left = left(); T.end = 0; set() }
const toggle = () => running() ? pause() : start()
function reset() { T.left = T.dur; T.end = 0; set() }
function startFor(ms) { T.dur = T.left = ms; start() }
function until(t) { T.dur = T.left = t - Date.now(); T.end = +t; set() }
function addMinute() {
  if (T.end && left() > 0) T.end += 60e3; else { T.left = left() + 60e3; T.end = 0 }
  T.dur = Math.max(T.dur, left()); set()
}

// the next time this clock time comes round
function nextAt(h, m) {
  const t = new Date(); t.setHours(h, m, 0, 0)
  if (t <= Date.now()) t.setDate(t.getDate() + 1)
  return t
}
// "4pm", "4:30 pm", "16:00", "1630", "4" → the next such time; a bare 1–12 means whichever of AM/PM comes first
function parseUntil(str) {
  const m = str.trim().toLowerCase().match(/^(\d{1,2})(?:[:.h]?(\d{2}))?\s*(?:([ap])\.?\s*m?\.?)?$/)
  if (!m) return null
  const h = +m[1], min = +(m[2] || 0), ap = m[3]
  if (min > 59 || h > 23 || (ap && (h < 1 || h > 12))) return null
  if (ap) return nextAt(h % 12 + (ap === 'p' ? 12 : 0), min)
  const a = nextAt(h, min)
  if (h >= 1 && h <= 12 && !m[1].startsWith('0')) { const b = nextAt(h % 12 + 12, min); return b < a ? b : a }
  return a
}
// "5", "2.5", "1:30" (min:sec)
const parseMinutes = str => {
  const m = str.trim().match(/^(\d+(?:\.\d+)?)(?::(\d{1,2}))?\s*(?:m|min|mins|minutes)?$/i)
  if (!m || (m[2] && +m[2] > 59)) return null
  const ms = (+m[1] * 60 + +(m[2] || 0)) * 1000
  return ms > 0 && ms <= 24 * 3600e3 ? ms : null
}
function fmtLeft(ms) {
  const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60
  return h ? `${h}:${pad(m)}:${pad(s % 60)}` : `${pad(m)}:${pad(s % 60)}`
}

function beep() {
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

// Set timer: minutes or a clock time; nothing starts until a choice is made here
function buildSet() {
  const fmt = endFmt, done = f => { f(); closePop() }
  const minIn = textInput({ placeholder: 'e.g. 5 or 2:30', label: 'Minutes' })
  const untilIn = textInput({ placeholder: fmt.format(nextAt(16, 0)), label: 'Clock time' })
  const minChips = chips([1, 3, 5, 10, 15, 30].map(m => [m + '', m]), m => done(() => startFor(m * 60e3)))
  // quick picks: the next four quarter hours at least five minutes away
  const q = 15 * 60e3, first = Math.ceil((Date.now() + 5 * 60e3) / q) * q
  const untilChips = chips([0, 1, 2, 3].map(i => [fmt.format(first + i * q), first + i * q]), t => done(() => until(new Date(t))))
  const note = el('span', 'field-note')
  let last = 'min'   // the field typed in last decides what Start does
  const target = () => {
    if (last === 'min') { const ms = parseMinutes(minIn.value); return ms && { ms, end: Date.now() + ms } }
    const t = parseUntil(untilIn.value); return t && { ms: t - Date.now(), end: +t, at: t }
  }
  const go = button('Start', () => { const t = target(); if (t) done(() => t.at ? until(t.at) : startFor(t.ms)) }, 'primary')
  function update() {
    const t = target(), cur = last === 'min' ? minIn : untilIn
    go.disabled = !t
    minIn.classList.toggle('invalid', last === 'min' && !!minIn.value.trim() && !t)
    untilIn.classList.toggle('invalid', last === 'until' && !!untilIn.value.trim() && !t)
    note.textContent = t ? `${fmtLeft(t.ms)} · ends ${fmt.format(t.end)}` : cur.value.trim() ? 'Not a time I can read' : `Now ${fmtLeft(left())}${running() ? ` · ends ${fmt.format(T.end)}` : ''}`
  }
  minIn.oninput = () => { last = 'min'; untilIn.value = ''; update() }
  untilIn.oninput = () => { last = 'until'; minIn.value = ''; update() }
  for (const i of [minIn, untilIn]) i.onkeydown = e => { if (e.key === 'Enter' && !go.disabled) go.click() }
  update()
  return {
    title: 'Set timer', band: 'timer', focus: minIn,
    form: [field('Minutes', inline(false, minIn, el('span', '', 'min'))), field('', minChips), field('Until', inline(false, untilIn)), field('', untilChips), field('', note)],
    foot: [button('Cancel', closePop), go],
  }
}

command('go', ' ', toggle, true)
command('reset', 'r', reset, true)
command('add', ['+', '='], addMinute, true)
command('set', 'u', () => openPop('set', $('b-set'), buildSet))

let endFmt, sub, beeped = 0
export default {
  id: 'timer', name: 'Timer', shown: true, sized: true,
  options: [
    ['display', 'Display', [['digits', 'Digits'], ['bar', 'Bar'], ['ring', 'Ring']]],
    ['sound', 'Sound', [['on', 'On'], ['off', 'Off']]],
  ],
  tools: `<button class="link" id="b-set" data-cmd="set" title="Set the timer: a number of minutes, or until a clock time">Set</button>
    <button class="link" id="b-add" data-cmd="add" title="Add one minute">+1 min</button>
    <span class="sep" aria-hidden="true"></span>
    <button class="link" id="b-go" data-cmd="go" title="Start / pause">Start</button>
    <button class="link" id="b-reset" data-cmd="reset" title="Reset">Reset</button>
    <span class="sep" aria-hidden="true"></span>`,
  body: `<div class="main">
      <svg id="ring" viewBox="0 0 100 100" aria-hidden="true">
        <circle class="ring-track" cx="50" cy="50" r="45"/>
        <circle class="ring-fill" id="ring-fill" cx="50" cy="50" r="45" pathLength="1" stroke-dasharray="1" transform="rotate(-90 50 50)"/>
      </svg>
      <div class="display" id="timer" role="timer"></div>
    </div>
    <div class="extras">
      <div class="track"><div id="track-fill"></div></div>
      <div class="caption" id="timer-end"></div>
    </div>`,

  init(sec) { sub = sec.querySelector('.head-sub') },
  render() { endFmt = hm(state.prefs.hours) },
  tick() {
    const ms = left(), done = T.end > 0 && ms === 0, run = running(), frac = T.dur ? ms / T.dur : 0, str = fmtLeft(ms)
    text($('timer'), str)
    $('track-fill').style.transform = `scaleX(${frac})`
    $('ring-fill').style.strokeDashoffset = 1 - frac
    $('p-timer').classList.toggle('done', done)
    $('p-timer').classList.toggle('warn', run && ms <= 60e3)
    text($('b-go'), run ? 'Pause' : 'Start')
    text(sub, done ? 'Time is up' : run ? 'running' : ms < T.dur ? 'paused' : `${Math.round(T.dur / 60e3)} min`)
    text($('timer-end'), run ? `ends at ${endFmt.format(T.end)}` : ' ')   // keep the line so the layout stays put
    if (done && beeped !== T.end) { beeped = T.end; if (S('timer').sound === 'on') beep() }
    return str.replace(/\d/g, '0')
  },
  measure(box) {
    const d = S('timer').display
    return measureReadout('timer', box, d === 'ring' ? 'ring' : d === 'bar' ? 'bar' : 'text', textWidth($('timer').textContent.replace(/\d/g, '0')), true)
  },
  fit: (m, shared) => fitReadout('timer', m, shared),
}
