import { root } from './dom.js'

export const PALETTES = {
  teemoo: { name: 'Teemoo', dark: false, vars: {
    bg: '#fdf6e3', surface: '#f6efdc', raised: '#fffaf0', text: '#3d4f57', strong: '#1f2f36', muted: '#7d8d92', line: '#d9d1bb', 'line-strong': '#93a1a1', hover: '#efe7d0', tint: '#e9e2cc', blue: '#1f6fb8', red: '#c0392b',
    'band-clock': '#2a7f9e', 'band-timer': '#c4541b', 'band-pic': '#5f7a00', 'band-notes': '#7b3f9e', 'band-warn': '#a06f00', 'band-done': '#c0392b', 'float-shadow': '0 6px 24px rgba(0, 0, 0, 0.18)',
  } },
  night: { name: 'Night', dark: true, vars: {
    bg: '#13191c', surface: '#1a2226', raised: '#1e272c', text: '#c5cfd2', strong: '#eef3f4', muted: '#7f8f95', line: '#2d393f', 'line-strong': '#4f6068', hover: '#232e33', tint: '#1d2f35', blue: '#6aa8e8', red: '#ff8a7a',
    'band-clock': '#2b6e86', 'band-timer': '#a9481a', 'band-pic': '#4f6a10', 'band-notes': '#6a3a87', 'band-warn': '#8a6100', 'band-done': '#a8322a', 'float-shadow': '0 6px 24px rgba(0, 0, 0, 0.5)',
  } },
  chalk: { name: 'Chalkboard', dark: true, vars: {
    bg: '#20372c', surface: '#1a2f25', raised: '#243f32', text: '#d8e2d9', strong: '#f6f3e8', muted: '#9fb8a8', line: '#2f4d3e', 'line-strong': '#5b7d6b', hover: '#2a4739', tint: '#2a4739', blue: '#8ec5ff', red: '#ff9b8a',
    'band-clock': '#3f7f9c', 'band-timer': '#c46a2f', 'band-pic': '#7f8f2a', 'band-notes': '#8f62aa', 'band-warn': '#b08a1c', 'band-done': '#c0392b', 'float-shadow': '0 6px 24px rgba(0, 0, 0, 0.5)',
  } },
  contrast: { name: 'High contrast', dark: false, vars: {
    bg: '#ffffff', surface: '#f0f0f0', raised: '#ffffff', text: '#111111', strong: '#000000', muted: '#4a4a4a', line: '#c8c8c8', 'line-strong': '#000000', hover: '#e6e6e6', tint: '#eeeeee', blue: '#0047ab', red: '#b00020',
    'band-clock': '#0047ab', 'band-timer': '#c2410c', 'band-pic': '#2e7d32', 'band-notes': '#6a1b9a', 'band-warn': '#9a6700', 'band-done': '#b00020', 'float-shadow': '0 6px 24px rgba(0, 0, 0, 0.18)',
  } },
  mono: { name: 'Grey', dark: false, vars: {
    bg: '#f7f7f5', surface: '#ededea', raised: '#fbfbf9', text: '#333333', strong: '#111111', muted: '#777777', line: '#d6d6d2', 'line-strong': '#8a8a86', hover: '#e8e8e4', tint: '#e8e8e4', blue: '#333333', red: '#aa3333',
    'band-clock': '#2b2b2b', 'band-timer': '#4a4a4a', 'band-pic': '#3a3a3a', 'band-notes': '#5a5a5a', 'band-warn': '#7a5a00', 'band-done': '#aa3333', 'float-shadow': '0 6px 24px rgba(0, 0, 0, 0.18)',
  } },
}

export const DEFAULT_FONT = 'Menlo'
const GENERIC = ['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-monospace', 'ui-rounded', 'ui-serif', 'ui-sans-serif']
export const fontStack = name => {
  const n = (name || '').replace(/["';]/g, '').trim() || DEFAULT_FONT
  return `${GENERIC.includes(n) ? n : `"${n}"`}, ui-monospace, monospace`
}

export function applyTheme(prefs) {
  const pal = PALETTES[prefs.palette]
  for (const [name, v] of Object.entries(pal.vars)) root.style.setProperty('--' + name, v)
  root.style.setProperty('--font', fontStack(prefs.font))
  root.style.colorScheme = pal.dark ? 'dark' : 'light'
}
