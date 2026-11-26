import { stage, el } from '../core/dom.js'
import { state, S, set } from '../core/store.js'
import { panes, defaultStyle } from '../panes/index.js'
import { validSize } from '../panes/size.js'
import { openPop, closePop, field, textInput, inline, button, radios, alignField } from '../core/pop.js'

function buildStyle(k) {
  const p = panes.find(x => x.id === k), form = p.options.map(([key, name, opts]) => radios(name, opts, S(k)[key], v => { S(k)[key] = v; set() }))
  if (p.sized) {
    const size = textInput({ value: S(k).size, placeholder: 'Fit', label: 'Font size in points', inputMode: 'decimal' })
    size.oninput = () => {
      const v = size.value.trim().replace(/\s*pt$/i, '')
      const ok = validSize(v)
      size.classList.toggle('invalid', !ok)
      if (ok) { S(k).size = v; set() }
    }
    form.push(field('Font size', inline(false, size, el('span', '', 'pt'))))
  }
  form.push(alignField(S(k).align, state.prefs.align, v => { S(k).align = v; set() }))
  return {
    title: `${p.name} style`, band: k, form,
    foot: [button('Reset panel', () => { state.style[k] = defaultStyle(p); set() }), button('Done', closePop, 'primary')],
  }
}

stage.addEventListener('click', e => {
  const b = e.target.closest('.b-style')
  if (b) openPop(b.dataset.pane, b, () => buildStyle(b.dataset.pane))
})
