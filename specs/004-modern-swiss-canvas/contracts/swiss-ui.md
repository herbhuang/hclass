# UI Contract: Modern Swiss Design System & Controls

**Feature**: `004-modern-swiss-canvas`
**Date**: 2026-10-14
**Status**: Completed

## 1. Top-Right Toolbar Contract

### 1.1 Placement & Auto-Hiding Behavior

- **Position**: Fixed top-right corner (`top: 16px; right: 16px`).
- **Visual Styling**: Modern Swiss pill/panel with subtle hairline border (`1px solid var(--border)`), backdrop blur (`backdrop-filter: blur(12px)`), refined surface background (`var(--surface)` with slight alpha or solid), and soft elevation shadow (`box-shadow: 0 4px 16px rgba(0,0,0,0.06)`).
- **Auto-Hiding Rules**:
  1. **Idle Fade-Out**: When no user activity (mouse moves, clicks, keyboard events) occurs for 3.0 seconds, the toolbar transitions to `opacity: 0; pointer-events: none; transform: translateY(-8px);`.
  2. **Reveal Trigger**: Moving the pointer within 80px of the top edge (`e.clientY <= 80`), hovering directly over `#bar`, or pressing any key reveals the toolbar immediately (`opacity: 1; pointer-events: auto; transform: translateY(0);`).
  3. **Edit Mode & Dialog Exception**: When `edit === true` or any `<dialog>` is open, auto-hide is suspended and the toolbar remains visible.
  4. **Smooth Ease**: All visibility transitions use `0.25s cubic-bezier(0.16, 1, 0.3, 1)`.

---

## 2. Iconography & Button System (No ASCII Brackets)

All actions utilize clean, consistent vector SVG icons (16×16px viewport, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`) with accessible `title` and `aria-label` tooltips:

| Action | Icon Metaphor | SVG Path / Concept |
|---|---|---|
| **Lock / Unlock** | Padlock | Closed padlock when locked; open shackle padlock when unlocked |
| **Edit Mode** | Sliders / Pen | Minimalist slider controls or editing pencil |
| **Snap Grid** | Grid / Magnet | Clean 2x2 dotted or lined grid symbol |
| **Theme** | Palette / Sun-Moon | Minimalist half-shaded circle or color disc |
| **Font** | Type / Typography | Geometric "Aa" or serif/sans type glyph |
| **Add Clock** | Clock + Plus | Small clock dial with plus badge |
| **Add Timer** | Hourglass / Timer | Minimalist timer with plus badge |
| **Add Image** | Image frame | Clean rectangle with mountain/sun |
| **Add Text** | Text cursor / Paragraph | Clean "T" glyph |
| **Align Center X** | Center horizontal | Two bars flanking a centered vertical line |
| **Align Center Y** | Center vertical | Two vertical bars flanking a centered horizontal line |
| **Align Center Both** | Crosshair / Center | Center dot flanked by 4 alignment guides |
| **Settings** | Gear | Minimal 6-spoke gear wheel |
| **Full Screen** | Expand / Maximize | 4 corner chevron arrows pointing outward |
| **JSON / State** | Code brackets | Minimalist `{}` or `</>` glyph |
| **Export** | Download / Arrow Down | Arrow pointing into tray |
| **Import** | Upload / Arrow Up | Arrow pointing out of tray |

*Rule*: Zero bracketed notation (`[...]`) will appear anywhere in the toolbar or widget micro-controls.

---

## 3. Ephemeral Toast Notification Contract

### 3.1 Layout & Lifecycle
- **Location**: Floating bottom-center (`bottom: 24px; left: 50%; transform: translateX(-50%)`).
- **Styling**: Compact pill with smooth border radius (e.g. `20px` or `8px`), `var(--surface)` background, subtle hairline border, `var(--fg)` text with medium font weight (`500`), and soft shadow.
- **Duration**: Automatically visible for 2500ms, then smoothly fades out (`opacity: 0; transform: translate(-50%, 8px)`).
- **Function**: Replaces legacy persistent `#note`.
- **API**:
  ```javascript
  function toast(message, duration = 2500) { ... }
  ```
