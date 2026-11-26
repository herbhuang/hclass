import { onKey, wireButtons } from './core/commands.js'
import { draw, tick } from './shell/view.js'
import { present, wake } from './shell/present.js'
import { closePop } from './shell/pop.js'
import './shell/prefs.js'
import './shell/style.js'

wireButtons()
addEventListener('keydown', e => {
  if (e.key === 'Escape') { present(false); closePop(); e.target.isContentEditable && e.target.blur(); return }
  if (e.target.isContentEditable || e.target.closest?.('input') || e.ctrlKey || e.metaKey || e.altKey) return
  onKey(e)
})
draw()
setInterval(tick, 200)
wake()
