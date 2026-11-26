# State Contract: Schema, Themes, and Normalization

**Feature**: `004-modern-swiss-canvas`
**Date**: 2026-10-14
**Status**: Completed

## 1. Storage Key & Format
The state persists in `localStorage.getItem('hclock')` as a valid JSON object conforming to version `1`.

---

## 2. Modern Swiss Themes Definition

```javascript
const THEMES = {
  'swiss-dark': {
    name: 'Swiss Dark',
    bg: '#111215',
    surface: '#1a1b20',
    fg: '#f3f4f6',
    muted: '#8e919e',
    border: 'rgba(255, 255, 255, 0.08)',
    accent: '#3b82f6'
  },
  'swiss-light': {
    name: 'Swiss Light',
    bg: '#f8f9fa',
    surface: '#ffffff',
    fg: '#111215',
    muted: '#6b7280',
    border: 'rgba(0, 0, 0, 0.08)',
    accent: '#2563eb'
  },
  'slate': {
    name: 'Modern Slate',
    bg: '#181b22',
    surface: '#222734',
    fg: '#e6edf3',
    muted: '#7d8590',
    border: 'rgba(255, 255, 255, 0.1)',
    accent: '#58a6ff'
  },
  'sand': {
    name: 'Warm Sand',
    bg: '#f5f4ef',
    surface: '#ffffff',
    fg: '#232220',
    muted: '#737069',
    border: 'rgba(0, 0, 0, 0.08)',
    accent: '#c25e00'
  },
  'midnight': {
    name: 'Midnight OLED',
    bg: '#000000',
    surface: '#121212',
    fg: '#ffffff',
    muted: '#a1a1aa',
    border: 'rgba(255, 255, 255, 0.12)',
    accent: '#38bdf8'
  },
  'light': {
    name: 'Pure White',
    bg: '#ffffff',
    surface: '#f4f4f5',
    fg: '#09090b',
    muted: '#71717a',
    border: 'rgba(0, 0, 0, 0.1)',
    accent: '#0284c7'
  }
}
```

---

## 3. Font System

```javascript
const FONTS = {
  system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  mono: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace',
  serif: 'Georgia, Cambria, "Times New Roman", serif'
}
```
Default font changes from `mono` to `system`.

---

## 4. Backward Compatibility & Normalization
- Any state loaded with legacy theme values (`paper`, `nord`, `amber`, `rose`) maps cleanly to valid themes without errors.
- Unspecified `border` and `surface` tokens default dynamically to the current theme preset.
- Unspecified `scale` on existing widgets defaults to `1.0`.
