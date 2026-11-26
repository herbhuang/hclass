export const $ = id => document.getElementById(id)
export const el = (tag, cls, txt) => Object.assign(document.createElement(tag), { className: cls || '', textContent: txt ?? '' })
export const isTyping = t => t.isContentEditable || !!t.closest?.('input')
export const text = (node, v) => { if (node.textContent !== v) node.textContent = v }
export const stage = $('stage'), root = document.documentElement
