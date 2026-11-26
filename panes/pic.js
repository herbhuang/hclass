import { $, isTyping } from '../core/dom.js'
import { state, ui, set, saveFailed } from '../core/store.js'
import { command } from '../core/commands.js'

state.pic ??= ''
state.picName ??= ''
let sec, sub
const IS_MAC = /mac|iphone|ipad/i.test(navigator.userAgentData?.platform || navigator.platform || navigator.userAgent)

// big pictures are scaled down so they fit in localStorage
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

// as large as the panel allows, keeping its shape; the prompt follows the caption size
function fit() {
  const pb = sec.querySelector('.pane-body'), img = $('pic')
  if (!pb.clientHeight) return
  sec.style.setProperty('--caption-px', Math.max(14, Math.min(pb.clientWidth, pb.clientHeight) * 0.045) + 'px')
  if (!img.naturalWidth || img.hidden) return
  const cs = getComputedStyle(pb), w = pb.clientWidth - parseFloat(cs.paddingLeft) * 2, h = pb.clientHeight - parseFloat(cs.paddingTop) * 2
  const k = Math.min(w / img.naturalWidth, h / img.naturalHeight)
  img.style.width = img.naturalWidth * k + 'px'
  img.style.height = img.naturalHeight * k + 'px'
}

command('pick', null, () => $('file').click())
command('clear-pic', null, () => set({ pic: '', picName: '' }))

export default {
  id: 'pic', name: 'Picture', shown: false, sized: false, options: [],
  tools: `<button class="link" data-cmd="pick" title="Choose a picture file">Choose…</button>
    <button class="link" id="b-clear" data-cmd="clear-pic" title="Remove the picture">Clear</button>`,
  body: `<img id="pic" alt="" hidden>
    <div class="pic-empty" id="pic-empty">Paste a picture with <kbd>${IS_MAC ? '⌘V' : 'Ctrl+V'}</kbd><br>or drop it here, or choose a file</div>
    <input type="file" id="file" accept="image/*" hidden>`,

  init(el) {
    sec = el
    sub = sec.querySelector('.head-sub')
    // small pictures (QR codes) are scaled up with sharp pixels
    $('pic').onload = () => { $('pic').classList.toggle('crisp', $('pic').naturalWidth < 800); fit() }
    $('file').onchange = () => { loadPicture($('file').files[0]); $('file').value = '' }
    addEventListener('paste', e => {
      if (ui.presenting || isTyping(e.target)) return
      const file = [...(e.clipboardData?.files || [])].find(f => f.type.startsWith('image/'))
      if (file) { e.preventDefault(); loadPicture(file) }
    })
    addEventListener('dragover', e => { e.preventDefault(); if (!ui.presenting) sec.classList.add('over') })
    addEventListener('dragleave', e => { if (!e.relatedTarget) sec.classList.remove('over') })
    addEventListener('drop', e => { e.preventDefault(); if (ui.presenting) return; sec.classList.remove('over'); loadPicture(e.dataTransfer?.files[0]) })
  },
  render() {
    const img = $('pic')
    if (img.getAttribute('src') !== state.pic) state.pic ? img.src = state.pic : img.removeAttribute('src')
    img.hidden = !state.pic
    img.alt = state.picName
    $('pic-empty').hidden = !!state.pic
    $('b-clear').hidden = !state.pic
    sub.textContent = saveFailed ? 'too big to keep after reload' : state.picName
  },
  fit,
}
