import { state, S } from '../core/store.js'
import { fontStack } from '../core/theme.js'

export const validSize = v => v === '' || (/^\d+(\.\d+)?$/.test(v) && +v >= 6 && +v <= 900)
export function contentBox(el) {
  const cs = getComputedStyle(el)
  return { w: el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), h: el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) }
}
export const sizePx = k => S(k).size ? +S(k).size * 4 / 3 : 0

// Readouts (clock, timer): "Fit" gives every text readout one shared digit size, the largest all of them allow.
const CAPTION = 0.2
const ctx = document.createElement('canvas').getContext('2d')
export const textWidth = str => { ctx.font = `700 100px ${fontStack(state.prefs.font)}`; return ctx.measureText(str).width }

// The ratios below mirror the CSS: .caption (line-height 1.2, margin .15em), .track (.5em + .15em, kept free above and below so the digits stay centred),
// the ring / dial caption gap (.04 D) and .ampm (.32em, .25em margin).
// mode: text | bar | ring | dial. width = the readout's width at 100px, digits counted as "0" (tabular).
export function measureReadout(k, { w, h }, mode, width, caption) {
  width = Math.max(width, 1)
  if (mode === 'text' || mode === 'bar') {
    const below = (caption ? CAPTION * 1.2 + 0.15 : 0) + (mode === 'bar' ? 2 * 0.65 : 0)
    const fit = Math.min(w * 100 / width, h / (1 + below))
    return { mode, fit, shared: sizePx(k) ? 0 : fit }
  }
  // the circle plus its caption line fill the box: D + 0.04 D gap + 1.2 caption ≤ h
  const D = caption ? Math.min(w, (h - 1.2 * Math.min(h * 0.06, 40)) / 1.04) : Math.min(w, h)
  return { mode, D, h, fit: Math.min(0.62 * D * 100 / width, 0.3 * D) }
}

export function fitReadout(sec, m, shared) {
  const st = sec.style, fixed = sizePx(sec.dataset.pane)
  if (m.mode === 'text' || m.mode === 'bar') {
    const px = fixed || shared || m.fit
    st.setProperty('--display-px', px + 'px')
    st.setProperty('--caption-px', Math.max(12, px * CAPTION) + 'px')
  } else {
    st.setProperty(m.mode === 'ring' ? '--ring-d' : '--dial-d', m.D + 'px')
    st.setProperty('--display-px', (fixed || m.fit) + 'px')
    st.setProperty('--caption-px', Math.max(12, Math.min((fixed || shared || m.D * 0.25) * CAPTION, (m.h - m.D * 1.04) / 1.2)) + 'px')
  }
}
