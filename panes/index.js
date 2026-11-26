import { $, el, stage } from '../core/dom.js'
import { state, S, alignOf } from '../core/store.js'
import { migrateAlign } from '../core/align.js'
import clock from './clock.js'
import timer from './timer.js'
import pic from './pic.js'
import notes from './notes.js'

// A panel is { id, name, shown, options, sized, align?, tools?, body, init?, render?, tick?, measure?, fit? }.
// tick() returns the readout's shape (digits as 0); a new shape refits. measure() + fit(m, shared) size readouts
// together; fit() alone sizes a panel by itself. This list is the default order.
export const panes = [clock, timer, pic, notes]
export const paneEl = k => $('p-' + k)

export const defaultStyle = p => ({ ...Object.fromEntries(p.options.map(([key, , opts]) => [key, opts[0][0]])), size: '', align: p.align ?? 'default' })

// saved panel state: drop unknown panels and options, fill in new ones
const ids = panes.map(p => p.id)
state.style = Object.fromEntries(panes.map(p => {
  const def = defaultStyle(p), old = state.style?.[p.id] || {}
  const s = Object.fromEntries(Object.keys(def).map(key => [key, old[key] ?? def[key]]))
  if (s.align !== 'default') s.align = migrateAlign(s.align, def.align.split(' ')[0] === 'top' ? 'top' : 'middle') || 'default'
  if (!/^\d+(\.\d+)?$/.test(String(s.size))) s.size = ''
  return [p.id, s]
}))
state.show = Object.fromEntries(panes.map(p => [p.id, state.show?.[p.id] ?? p.shown]))
state.order = [...new Set([...(Array.isArray(state.order) ? state.order : []).filter(k => ids.includes(k)), ...ids])]

const tabs = document.querySelector('.tabs')
for (const p of panes) {
  const sec = el('section', 'pane')
  sec.id = 'p-' + p.id
  sec.dataset.pane = p.id
  sec.setAttribute('aria-label', p.name)
  sec.style.setProperty('--pane-band', `var(--band-${p.id})`)
  sec.innerHTML = `<div class="pane-head">${p.name} <span class="head-sub"></span><div class="pane-tools">${p.tools ?? ''}<button class="link b-style" data-pane="${p.id}">Style</button></div></div><div class="pane-body">${p.body}</div>`
  stage.append(sec)
  const tab = el('button', 'tab bar-btn')
  tab.dataset.pane = p.id
  tab.title = `Click to show / hide the ${p.name.toLowerCase()}. Drag to reorder: left is in front.`
  tab.style.setProperty('--pane-band', `var(--band-${p.id})`)
  tab.append(el('span', 'tab-num'), p.name)
  tabs.append(tab)
  p.init?.(sec)
}

export function drawPanes() {
  for (const p of panes) {
    const sec = paneEl(p.id)
    sec.hidden = !state.show[p.id]
    ;[sec.dataset.valign, sec.dataset.align] = alignOf(p.id).split(' ')
    for (const [key] of p.options) sec.dataset[key] = S(p.id)[key]
    p.render?.()
  }
}

export function fitPanes() {
  const readouts = []
  for (const p of panes) {
    if (!p.measure) { p.fit?.(); continue }
    const body = paneEl(p.id).querySelector('.pane-body')
    if (!body.clientHeight) continue
    const cs = getComputedStyle(body)
    const box = { w: body.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), h: body.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) }
    readouts.push([p, p.measure(box)])
  }
  const fits = readouts.map(([, m]) => m.shared).filter(Boolean)
  const shared = fits.length ? Math.min(...fits) : 0
  for (const [p, m] of readouts) p.fit(m, shared)
}
const resized = new ResizeObserver(() => fitPanes())
for (const p of panes) resized.observe(paneEl(p.id).querySelector('.pane-body'))
