import { $ } from './dom.js'
import { PANES, fontStack, PT } from './config.js'
import { state, S, alignOf } from './state.js'

// ---------- sizing: "Fit" gives clock and timer one shared digit size; a pt value sets it exactly ----------
const ctx = document.createElement('canvas').getContext('2d')
const textWidth = str => { ctx.font = `700 100px ${fontStack(state.prefs.font)}`; return ctx.measureText(str).width }
const CAPTION = 0.2   // captions (date, end time) are 1/5 of the digit size
let sharedDisplay = 0
const sizePx = k => S(k).size ? +S(k).size * PT : 0

export function fitDisplay() {
  const info = {}
  for (const k of ['clock', 'timer']) {
    const pane = $('p-' + k), body = pane.querySelector('.pane-body')
    if (pane.hidden || !body.clientHeight) continue
    const cs = getComputedStyle(body), w = body.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), h = body.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
    const mode = k === 'clock' ? (S(k).face === 'analog' ? 'dial' : 'text') : S(k).display === 'ring' ? 'ring' : S(k).display === 'bar' ? 'bar' : 'text'
    // width of the readout at 100px, digits counted as "0" (tabular)
    let wid
    if (k === 'clock') {
      const ampm = $('clock-ampm').textContent
      wid = textWidth($('clock-digits').textContent.replace(/\d/g, '0')) + (ampm ? 0.32 * textWidth(ampm) + 25 : 0)
    } else wid = textWidth($('timer').textContent.replace(/\d/g, '0'))
    wid = Math.max(wid, 1)
    if (mode === 'text' || mode === 'bar') {
      const noCap = k === 'clock' && S(k).date === 'off'
      const below = (noCap ? 0 : CAPTION * 1.2 + 0.15) + (mode === 'bar' ? 0.65 : 0)   // caption (+ bar) under the digits, in digit ems
      info[k] = { mode, fit: Math.min(w * 100 / wid, h / (1 + below)) }
    } else {
      // the circle plus its caption line fill the padded box: D + 0.04 D gap + 1.2 caption ≤ h
      const noCap = k === 'clock' && S(k).date === 'off'
      const D = noCap ? Math.min(w, h) : Math.min(w, (h - 1.2 * Math.min(h * 0.06, 40)) / 1.04)
      info[k] = { mode, D, h, fit: Math.min(0.62 * D * 100 / wid, 0.3 * D) }
    }
  }
  const fits = Object.entries(info).filter(([k, i]) => (i.mode === 'text' || i.mode === 'bar') && !S(k).size).map(([, i]) => i.fit)
  sharedDisplay = fits.length ? Math.min(...fits) : 0
  for (const [k, i] of Object.entries(info)) {
    const st = $('p-' + k).style, fixed = sizePx(k)
    if (i.mode === 'text' || i.mode === 'bar') {
      const px = fixed || sharedDisplay || i.fit
      st.setProperty('--display-px', px + 'px')
      st.setProperty('--caption-px', Math.max(12, px * CAPTION) + 'px')
    } else {
      st.setProperty(i.mode === 'ring' ? '--ring-d' : '--dial-d', i.D + 'px')
      st.setProperty('--display-px', (fixed || i.fit) + 'px')
      st.setProperty('--caption-px', Math.max(12, Math.min((fixed || sharedDisplay || i.D * 0.25) * CAPTION, (i.h - i.D * 1.04) / 1.2)) + 'px')
    }
  }
  // picture: as large as the panel allows, keeping its shape; the prompt follows the caption size
  const pb = $('p-pic').querySelector('.pane-body'), img = $('pic')
  if (pb.clientHeight) {
    $('p-pic').style.setProperty('--caption-px', Math.max(14, Math.min(pb.clientWidth, pb.clientHeight) * 0.045) + 'px')
    if (img.naturalWidth && !img.hidden) {
      const cs = getComputedStyle(pb), w = pb.clientWidth - parseFloat(cs.paddingLeft) * 2, h = pb.clientHeight - parseFloat(cs.paddingTop) * 2
      const k = Math.min(w / img.naturalWidth, h / img.naturalHeight)
      img.style.width = img.naturalWidth * k + 'px'
      img.style.height = img.naturalHeight * k + 'px'
    }
  }
  fitNotes()
}

// notes: Fit = largest size where every whole word fits, capped by the notes panel's own size
export function fitNotes() {
  const el = $('notes-text'), fixed = sizePx('notes')
  $('p-notes').classList.toggle('fixed', !!fixed)
  if (!el.clientHeight) return
  el.style.paddingTop = ''
  if (fixed) el.style.fontSize = fixed + 'px'
  else fitNotesSize(el)
  // vertical alignment: push the text down by the spare height
  const v = alignOf('notes').split(' ')[0], cs = getComputedStyle(el), range = document.createRange()
  range.selectNodeContents(el)
  const spare = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - range.getBoundingClientRect().height
  if (spare > 0 && v !== 'top') el.style.paddingTop = `calc(var(--body-pad) + ${spare * (v === 'middle' ? 0.5 : 1)}px)`
}
function fitNotesSize(el) {
  let lo = 12, hi = Math.max(12, Math.min(el.clientHeight / 3, el.clientWidth / 8))
  for (let i = 0; i < 10; i++) {
    const mid = (lo + hi) / 2
    el.style.fontSize = mid + 'px'
    if (el.scrollHeight <= el.clientHeight && el.scrollWidth <= el.clientWidth) lo = mid; else hi = mid
  }
  el.style.fontSize = Math.floor(lo) + 'px'
}
const resizeObs = new ResizeObserver(() => fitDisplay())
for (const k of PANES) resizeObs.observe($('p-' + k).querySelector('.pane-body'))
