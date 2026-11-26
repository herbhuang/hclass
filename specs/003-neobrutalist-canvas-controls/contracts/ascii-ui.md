# Contract: ASCII UI & Neo-Brutalist Layout

This document defines the user interface specifications, typography, ASCII control grammar, and neo-brutalist styling rules.

## Visual Styling Rules

1. **Borders**: All UI cards, buttons, dialogs, and widgets use a crisp solid border: `2px solid var(--fg)`.
2. **Hard Shadows**: Neo-brutalist solid offset shadows with zero blur: `box-shadow: 2px 2px 0px var(--fg)` (and `3px 3px 0px var(--fg)` for dialogs).
3. **Surfaces**: Solid backgrounds using `var(--bg)` or high-contrast theme fills.
4. **Corners**: Sharp corners (`border-radius: 0px` or minimal `2px`).
5. **Dither Grain**: Canvas background includes an SVG fractal noise dither overlay (`<filter id="dither-grain">`).

## Top-Right Toolbar Grammar

All toolbar actions are located at the top-right corner of the canvas:

```text
[STATUS] [THEME: MIDNIGHT] [FONT: MONO] [SNAP: ON] [LOCK] [EDIT] [SET] [FULL]
```

When `[EDIT]` / Unlocked is active, the toolbar expands with the alignment & creation tools:

```text
[+ CLK] [+ TMR] [+ IMG] [+ TXT] | [C-X] [C-Y] [CENTER] [TOP] [BOTTOM] [LEFT] [RIGHT] | [JSON] [EXP] [IMP] [RESET]
```

### Button Label Grammar

All buttons use uppercase text enclosed in brackets `[...]`:
- `[LOCK]` / `[UNLOCK]`: Toggles locked canvas mode.
- `[EDIT]` / `[DONE]`: Toggles editing state.
- `[SNAP: ON]` / `[SNAP: OFF]`: Toggles magnetic grid snapping.
- `[SET]`: Opens visual Settings dialog.
- `[FULL]`: Toggles full screen.
- `[C-X]`: Center active widget horizontally.
- `[C-Y]`: Center active widget vertically.
- `[CENTER]`: Center active widget on both axes.
- `[JSON]`: Opens raw JSON editor.
- `[EXP]`: Exports state file.
- `[IMP]`: Imports state file.
- `[RESET]`: Resets state to default.

## Widget Hover Micro-Controls (Unlocked Mode)

When the canvas is in UNLOCKED mode, hovering over an individual widget displays an inline top-right action ribbon:

```text
+----------------------------------------------------+
|  [RESET] [SYNC] [-] [+] [EDIT] [DEL]               |
|                                                    |
|                   12:45:00                         |
|                                                    |
+----------------------------------------------------+
```

- `[RESET]`: Displayed on countdown widgets. Resets countdown timer to its duration.
- `[SYNC]`: Displayed on clock widgets. Triggers an immediate time sync.
- `[-]`: Decreases widget scale by 0.1.
- `[+]`: Increases widget scale by 0.1.
- `[EDIT]`: Opens the widget configuration form dialog.
- `[DEL]`: Deletes the widget.
- In LOCKED mode, this hover ribbon is completely hidden and pointer events are disarmed.
