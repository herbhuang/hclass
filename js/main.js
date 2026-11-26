import { $ } from './dom.js'
import { PALETTES } from './config.js'
import { state, save } from './state.js'
import { toggle, reset, addMinute } from './timer.js'
import { fitNotes } from './fit.js'
import { set, change, buildDial, render, tick } from './render.js'
import { cycleTile, setLayout, stackPanes } from './layout.js'
import { togglePane } from './taskbar.js'
import { openPop, closePop } from './pop.js'
import { presenting, present, fullscreen, wake } from './present.js'
import './picture.js'

$('b-go').onclick = toggle
$('b-reset').onclick = reset
$('b-set').onclick = () => openPop('set', $('b-set'))
$('b-add').onclick = addMinute
$('b-present').onclick = () => present(!presenting)
$('b-full').onclick = fullscreen
$('notes-text').oninput = () => { state.note = $('notes-text').textContent; save(); fitNotes() }
$('b-notes-clear').onclick = () => set({ note: '' })
addEventListener('keydown', e => {
  if (e.key === 'Escape') { present(false); closePop(); e.target.isContentEditable && e.target.blur(); return }
  if (e.target.isContentEditable || e.target.closest?.('input') || e.ctrlKey || e.metaKey || e.altKey) return
  const ids = Object.keys(PALETTES)
  const keys = {
    '1': () => togglePane(state.order[0]), '2': () => togglePane(state.order[1]), '3': () => togglePane(state.order[2]), '4': () => togglePane(state.order[3]),
    ' ': toggle, r: reset, u: () => openPop('set', $('b-set')), '+': addMinute, '=': addMinute, p: () => present(!presenting), f: fullscreen, s: stackPanes,
    d: () => { state.prefs.palette = ids[(ids.indexOf(state.prefs.palette) + 1) % ids.length]; change() },
    g: () => setLayout(state.layout === 'free' ? 'tile' : 'free'),
    t: cycleTile,
    n: () => { set({ show: { ...state.show, notes: true } }); $('notes-text').focus() },
  }
  const key = e.key.toLowerCase(), run = keys[key]
  if (!run || (presenting && !' r+=pf'.includes(key))) return   // while presenting only the timer keys work
  e.preventDefault()
  run()
})
buildDial()
render()
setInterval(tick, 200)
wake()
