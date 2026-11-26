import { $, text } from '../core/dom.js'
import { state, S } from '../core/store.js'
import { fmtDate, hourOpts } from '../core/format.js'
import { measureReadout, fitReadout, textWidth } from './size.js'

let timeFmt

function buildDial() {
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

export default {
  id: 'clock', name: 'Clock', shown: true, sized: true,
  options: [
    ['face', 'Face', [['digital', 'Digital'], ['analog', 'Analog']]],
    ['sec', 'Seconds', [['on', 'Show'], ['off', 'Hide']]],
    ['date', 'Date', [['on', 'Show'], ['off', 'Hide']]],
  ],
  body: `<div class="main">
      <div class="display" id="clock"><span id="clock-digits"></span><span class="ampm" id="clock-ampm"></span></div>
      <svg id="dial" viewBox="0 0 100 100" aria-hidden="true"></svg>
    </div>
    <div class="extras"><div class="caption" id="date"></div></div>`,

  init(sec) {
    sec.querySelector('.head-sub').textContent = Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, ' ')
    buildDial()
  },
  render() {
    timeFmt = new Intl.DateTimeFormat(undefined, { ...hourOpts(state.prefs.hours), minute: '2-digit', second: S('clock').sec === 'on' ? '2-digit' : undefined })
  },
  tick(now) {
    const d = new Date(now)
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
    return digits.replace(/\d/g, '0') + ampm
  },
  measure(box) {
    const ampm = $('clock-ampm').textContent
    const width = textWidth($('clock-digits').textContent.replace(/\d/g, '0')) + (ampm ? 0.32 * textWidth(ampm) + 25 : 0)
    return measureReadout('clock', box, S('clock').face === 'analog' ? 'dial' : 'text', width, S('clock').date !== 'off')
  },
  fit: (m, shared) => fitReadout('clock', m, shared),
}
