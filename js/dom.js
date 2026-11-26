export const $ = id => document.getElementById(id)
export const stage = $('stage'), root = document.documentElement
export const tabsEl = document.querySelector('.tabs')
export const el = (tag, cls, txt) => Object.assign(document.createElement(tag), { className: cls || '', textContent: txt ?? '' })
