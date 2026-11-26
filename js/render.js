import { $, stage, root } from './dom.js'
import { PANES, PALETTES, fontStack, TILES, OWN } from './config.js'
import { fmtDate, hm, hourOpts } from './datefmt.js'
import { state, saveFailed, save, S, alignOf, T } from './state.js'
import { left, running, fmtLeft, beep } from './timer.js'
import { fitDisplay } from './fit.js'
import { applyOrder, placePane, applyTile, snapRect } from './layout.js'
import { popFor, buildPop } from './pop.js'

export const set = p => { Object.assign(state, p); save(); render() }
export const change = () => { save(); render() }
export let timeFmt, endFmt
// ---------- analog dial, drawn once ----------
export function buildDial() {
  const pt = (r, i, n) => [50 + r * Math.sin(i / n * 2 * Math.PI), 50 - r * Math.cos(i / n * 2 * Math.PI)].map(v => v.toFixed(2))
  let svg = '<circle class="face" cx="50" cy="50" r="48"/>'
  for (let i = 0; i < 60; i++) {
    const major = i % 5 === 0, [x1, y1] = pt(major ? 41.5 : 44, i, 60), [x2, y2] = pt(46.5, i, 60)
    svg += `<line class="tick${major ? ' major' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`
  }
  for (let n = 1; n <= 12; n++) { const [x, y] = pt(34, n, 12); svg += `<text class="num" x="${x}" y="${y}">${n}</text>` }
  svg += '<line class="hand hour" id="h-hour" x1="50" y1="55" x2="50" y2="25"/>'
  svg += '<line class="hand minute" id="h-min" x1="50" y1="56" x2="50" y2="13"/>'
  svg += '<line class="hand second" id="h-sec" x1="50" y1="60" x2="50" y2="9"/><circle class="pin" cx="50" cy="50" r="2.5"/>'
  $('dial').innerHTML = svg
}
// ---------- render ----------
let sampleKey = ''
let shown = {}
const text = (el, v) => { if (shown[el.id] !== v) { shown[el.id] = v; el.textContent = v } }
export function render(opts = {}) {
  const free = state.layout === 'free', pal = PALETTES[state.prefs.palette]
  for (const [name, v] of Object.entries(pal.vars)) root.style.setProperty('--' + name, v)
  root.style.setProperty('--font', fontStack(state.prefs.font))
  root.style.colorScheme = pal.dark ? 'dark' : 'light'
  document.body.classList.toggle('clean', state.prefs.frame === 'clean')
  root.style.setProperty('--float-shadow', pal.dark ? '0 6px 24px rgba(0, 0, 0, 0.5)' : '0 6px 24px rgba(0, 0, 0, 0.18)')

  stage.classList.toggle('free', free)
  $('b-tile').setAttribute('aria-pressed', !free)
  $('b-free').setAttribute('aria-pressed', free)
  ;[...$('tile-name').children].forEach((n, i) => n.classList.toggle('on', TILES[i][0] === state.tile))
  $('b-tile').title = `Tile: ${TILES.find(t => t[0] === state.tile)[1]}. Click again for columns, rows or matrix (T)`
  for (const t of document.querySelectorAll('.tab')) t.setAttribute('aria-pressed', !!state.show[t.dataset.pane])
  applyOrder()
  applyTile()
  PANES.forEach((k, i) => {
    const el = $('p-' + k)
    el.hidden = !state.show[k]
    ;[el.dataset.valign, el.dataset.align] = alignOf(k).split(' ')
    for (const [key] of OWN[k]) el.dataset[key] = S(k)[key]
    if (free) placePane(el, state.rects[k] = snapRect(state.rects[k] || { x: 5 + i * 5, y: 5 + i * 5, w: 45, h: 60 }))
    else for (const p of ['left', 'top', 'width', 'height']) el.style[p] = ''
  })

  const c = S('clock')
  timeFmt = new Intl.DateTimeFormat(undefined, { ...hourOpts(state.prefs.hours), minute: '2-digit', second: c.sec === 'on' ? '2-digit' : undefined })
  endFmt = hm(state.prefs.hours)
  $('tz').textContent = Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, ' ')

  if ($('pic').getAttribute('src') !== state.pic) state.pic ? $('pic').src = state.pic : $('pic').removeAttribute('src')
  $('pic').hidden = !state.pic
  $('pic').alt = state.picName
  $('pic-empty').hidden = !!state.pic
  $('b-clear').hidden = !state.pic
  $('pic-sub').textContent = saveFailed ? 'too big to keep after reload' : state.picName

  if (document.activeElement !== $('notes-text')) $('notes-text').textContent = state.note
  if (popFor && !opts.keepPop) buildPop()
  shown = {}
  sampleKey = ''
  tick()
}

let beeped = 0
export function tick() {
  const now = Date.now(), d = new Date(now)
  // clock
  let digits = '', ampm = ''
  for (const p of timeFmt.formatToParts(now)) p.type === 'dayPeriod' ? ampm = p.value : digits += p.value
  digits = digits.trim()
  text($('clock-digits'), digits)
  text($('clock-ampm'), ampm)
  text($('date'), fmtDate(d, state.prefs.date))
  const hh = d.getHours() % 12, mm = d.getMinutes(), ss = d.getSeconds()
  $('h-hour').setAttribute('transform', `rotate(${(hh + mm / 60) * 30} 50 50)`)
  $('h-min').setAttribute('transform', `rotate(${(mm + ss / 60) * 6} 50 50)`)
  $('h-sec').setAttribute('transform', `rotate(${ss * 6} 50 50)`)
  // timer
  const ms = left(), done = T.end > 0 && ms === 0, run = running(), frac = T.dur ? ms / T.dur : 0
  const str = fmtLeft(ms)
  text($('timer'), str)
  $('track-fill').style.transform = `scaleX(${frac})`
  $('ring-fill').style.strokeDashoffset = 1 - frac
  $('p-timer').classList.toggle('done', done)
  $('p-timer').classList.toggle('warn', run && ms <= 60e3)
  text($('b-go'), run ? 'Pause' : 'Start')
  text($('timer-sub'), done ? 'Time is up' : run ? 'running' : ms < T.dur ? 'paused' : `${Math.round(T.dur / 60e3)} min`)
  text($('timer-end'), run ? `ends at ${endFmt.format(T.end)}` : ' ')   // keep the line so the layout stays put
  if (done && beeped !== T.end) { beeped = T.end; if (S('timer').sound === 'on') beep() }
  // refit only when the shape of the readouts changes (e.g. 9:59 → 10:00, AM appears)
  const key = digits.replace(/\d/g, '0') + ampm + '|' + str.replace(/\d/g, '0')
  if (key !== sampleKey) { sampleKey = key; fitDisplay() }
}
