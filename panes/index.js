import { $, el, stage } from '../core/dom.js'
import { state, S, alignOf } from '../core/store.js'
import { migrateAlign } from '../core/align.js'
import { fitReadout, validSize, contentBox } from './size.js'
import clock from './clock.js'
import timer from './timer.js'
import pic from './pic.js'
import notes from './notes.js'

// A panel is { id, name, options, sized, align?, tools?, body, init?, render?, tick?, measure?, fit? }.
// tick() returns the readout's shape (digits as 0); a new shape refits. Readouts implement measure(box) and are
// sized together (one shared digit size); other panels size themselves in fit(). This list is the default order.
export const panes = [clock, timer, pic, notes]
export const paneEl = k => $('p-' + k)

export const defaultStyle = p => ({ ...Object.fromEntries(p.options.map(([key, , opts]) => [key, opts[0][0]])), size: '', align: p.align ?? 'default' })

const ids = panes.map(p => p.id)
state.style = Object.fromEntries(panes.map(p => {
  const def = defaultStyle(p), old = state.style?.[p.id] || {}
  const s = Object.fromEntries(Object.keys(def).map(key => [key, old[key] ?? def[key]]))
  if (s.align !== 'default') s.align = migrateAlign(s.align, def.align.split(' ')[0] === 'top' ? 'top' : 'middle') || 'default'
  if (!validSize(String(s.size))) s.size = ''
  return [p.id, s]
}))
state.show = Object.fromEntries(panes.map(p => [p.id, !!state.show?.[p.id]]))
state.order = [...new Set([...(Array.isArray(state.order) ? state.order : []).filter(k => ids.includes(k)), ...ids])]

for (const p of panes) {
  const sec = el('section', 'pane')
  sec.id = 'p-' + p.id
  sec.dataset.pane = p.id
  sec.setAttribute('aria-label', p.name)
  sec.style.setProperty('--pane-band', `var(--band-${p.id})`)
  sec.innerHTML = `<div class="pane-head">${p.name} <span class="head-sub"></span><div class="pane-tools">${p.tools ?? ''}<button class="link b-style" data-pane="${p.id}">Style</button></div><button class="link more" aria-label="More actions" title="More actions">⋯</button></div><div class="pane-body">${p.body}</div>`
  stage.append(sec)
  p.init?.(sec)
  sec.querySelector('.more').onclick = () => sec.classList.toggle('menu-open')
  sec.querySelector('.pane-tools').addEventListener('click', e => { if (e.target.closest('button')) sec.classList.remove('menu-open') })
}
addEventListener('pointerdown', e => {
  for (const sec of stage.querySelectorAll('.pane.menu-open')) if (!sec.querySelector('.pane-head').contains(e.target)) sec.classList.remove('menu-open')
})

// tools that don't fit in the head fold into the ⋯ menu
function fitHead(sec) {
  const head = sec.querySelector('.pane-head')
  sec.classList.remove('crowded')
  if (head.scrollWidth > head.clientWidth) sec.classList.add('crowded'); else sec.classList.remove('menu-open')
}
const heads = new ResizeObserver(es => es.forEach(e => fitHead(e.target.parentElement)))
for (const p of panes) heads.observe(paneEl(p.id).querySelector('.pane-head'))

export function drawPanes() {
  for (const p of panes) {
    const sec = paneEl(p.id)
    sec.hidden = !state.show[p.id]
    ;[sec.dataset.valign, sec.dataset.align] = alignOf(p.id).split(' ')
    for (const [key] of p.options) sec.dataset[key] = S(p.id)[key]
    p.render?.()
    fitHead(sec)
  }
}

export function fitPanes() {
  const readouts = []
  for (const p of panes) {
    if (!p.measure) { p.fit?.(); continue }
    const body = paneEl(p.id).querySelector('.pane-body')
    if (!body.clientHeight) continue
    readouts.push([body.parentElement, p.measure(contentBox(body))])
  }
  const fits = readouts.map(([, m]) => m.shared).filter(Boolean)
  const shared = fits.length ? Math.min(...fits) : 0
  for (const [sec, m] of readouts) fitReadout(sec, m, shared)
}
const resized = new ResizeObserver(() => fitPanes())
for (const p of panes) resized.observe(paneEl(p.id).querySelector('.pane-body'))
