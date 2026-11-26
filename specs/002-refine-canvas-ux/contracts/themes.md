# Contract: Theme Presets

This document specifies the curated color theme presets provided by hclock. Every preset is engineered to satisfy WCAG 2.1 AA contrast requirements (minimum 4.5:1 for normal text, 3:1 for large display numerals) and deliver distinct aesthetic profiles.

## Curated Preset Catalog

| ID | Name | Background (`bg`) | Foreground (`fg`) | Accent (`accent`) | Contrast Ratio | Visual Profile |
|---|---|---|---|---|---|---|
| `midnight` | Midnight OLED | `#000000` | `#ffffff` | `#38bdf8` | 21.0:1 (AAA) | High contrast pure black, battery-friendly, crisp modern white |
| `paper` | Warm Paper | `#fbf7ee` | `#221e1a` | `#d97706` | 14.8:1 (AAA) | Warm sepia/book stock, soft on the eyes, rich terracotta amber |
| `nord` | Nord Slate | `#2e3440` | `#eceff4` | `#88c0d0` | 10.3:1 (AAA) | Arctic dark slate, muted frost blue accent, calming studio vibe |
| `amber` | Cyber Amber | `#0b0f14` | `#f59e0b` | `#fbbf24` | 10.1:1 (AAA) | Retro terminal / cyberpunk CRT aesthetic, vivid warm gold |
| `light` | Pure Light | `#ffffff` | `#0f172a` | `#2563eb` | 17.5:1 (AAA) | Clean architectural daylight, deep ink text, cobalt blue accent |
| `rose` | Rose Pine | `#191724` | `#e0def4` | `#ebbcba` | 11.2:1 (AAA) | Muted dark mauve, dusty lilac text, soft rose accent |

## Dynamic Application

When a theme is active:
- CSS variables `--bg`, `--fg`, and `--accent` on `:root` are set to the theme's colors.
- Toolbars, dialog backdrops, and borders use `color-mix` with `--fg` and `--bg` (e.g. `color-mix(in srgb, var(--fg) 10%, transparent)`), ensuring automatic harmony across all presets without separate stylesheets.
- Widgets inherit `--fg` unless their individual `fg` property is explicitly customized.
