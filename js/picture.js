import { $ } from './dom.js'
import { IS_MAC } from './config.js'
import { fitDisplay } from './fit.js'
import { set } from './render.js'
import { presenting } from './present.js'
import { state } from './state.js'

// ---------- picture: paste, drop or choose; big images are scaled down ----------
$('paste-key').textContent = IS_MAC ? '⌘V' : 'Ctrl+V'
function loadPicture(file) {
  if (!file?.type.startsWith('image/')) return
  const reader = new FileReader()
  reader.onload = () => {
    const img = new Image()
    img.onload = () => {
      let src = reader.result
      const k = Math.min(1, 2000 / Math.max(img.width, img.height))
      if (k < 1 || src.length > 3e6) {
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
        src = c.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.9)
      }
      set({ pic: src, picName: file.name.replace(/\.[^.]+$/, ''), show: { ...state.show, pic: true } })
    }
    img.src = reader.result
  }
  reader.readAsDataURL(file)
}
// small pictures (QR codes) are scaled up with sharp pixels
$('pic').onload = () => { $('pic').classList.toggle('crisp', $('pic').naturalWidth < 800); fitDisplay() }
$('b-pick').onclick = () => $('file').click()
$('file').onchange = () => { loadPicture($('file').files[0]); $('file').value = '' }
$('b-clear').onclick = () => set({ pic: '', picName: '' })
addEventListener('paste', e => {
  if (presenting || e.target.isContentEditable || e.target.closest?.('input')) return
  const file = [...(e.clipboardData?.files || [])].find(f => f.type.startsWith('image/'))
  if (file) { e.preventDefault(); loadPicture(file) }
})
addEventListener('dragover', e => { e.preventDefault(); $('p-pic').classList.add('over') })
addEventListener('dragleave', e => { if (!e.relatedTarget) $('p-pic').classList.remove('over') })
addEventListener('drop', e => { e.preventDefault(); if (presenting) return; $('p-pic').classList.remove('over'); loadPicture(e.dataTransfer?.files[0]) })
