# Layout Contract: Content-Adaptive Widget Frames & Dynamic Sizing

**Feature**: `004-modern-swiss-canvas`
**Date**: 2026-10-14
**Status**: Completed

## 1. Principle: Content-Adaptive Frames

Widgets must never impose fixed, arbitrary aspect ratios with large empty letterboxes. The container boundary (`.w`) hugs the inner content tightly while retaining fluid positioning and manual scaling.

---

## 2. Widget Sizing Rules

### 2.1 Text Widgets
- **Container Sizing**: `width: fit-content; height: fit-content; max-width: 90vw;`
- **Internal Content**: Single line or paragraph text rendered with clean padding (e.g. `8px 14px`).
- **Scaling**: Adjusting `w.scale` (via `+` / `-` buttons, keyboard `Shift+Up/Down`, or handle) scales `font-size: calc(1rem * var(--s, 1))`. The outer `.w` container immediately expands or shrinks to match the text length and height without wrapping prematurely or creating empty margins.

### 2.2 Image Widgets
- **Container Sizing**: `width: fit-content; height: fit-content;`
- **Internal Image**: Rendered with:
  ```css
  .w img {
    display: block;
    width: auto;
    height: auto;
    max-width: calc(35vw * var(--s, 1));
    max-height: calc(35vh * var(--s, 1));
    object-fit: contain;
  }
  ```
- **Aspect Ratio Conformity**: A 1:1 square image produces an exact 1:1 square frame. A 16:9 landscape image produces an exact 16:9 frame. No letterbox bands or empty backgrounds exist around the image.

### 2.3 Clock & Countdown Widgets
- **Container Sizing**: `width: fit-content; height: fit-content;`
- **Internal Content**: Time numerals (`.t`), secondary date (`.d`), and time zone/label (`.l`) are laid out with tight vertical rhythm.
- **Font Sizing**: Numerals scale dynamically based on `var(--s, 1)` and viewport width:
  ```css
  .t {
    font-size: calc(clamp(2rem, 8vw, 12rem) * var(--s, 1));
    font-weight: 400;
    line-height: 1.0;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  ```
- **Frame Conformity**: The widget outline wraps the numerals and labels snugly with balanced Swiss padding (`12px 20px`), ensuring no excess void space.

---

## 3. Coordinate Positioning & Alignment Math

### 3.1 Anchor & Clamping
- A widget's position is anchored at its top-left via `x%` and `y%`:
  ```javascript
  el.style.left = w.x + '%'
  el.style.top = w.y + '%'
  ```
- To clamp widgets within the viewport edges:
  ```javascript
  const rect = el.getBoundingClientRect()
  const pw = (rect.width / window.innerWidth) * 100
  const ph = (rect.height / window.innerHeight) * 100
  w.x = Math.max(0, Math.min(100 - pw, w.x))
  w.y = Math.max(0, Math.min(100 - ph, w.y))
  ```

### 3.2 Alignment Suite Calculations
When centering or aligning, the actual rendered dimensions in percent (`pw`, `ph`) are used:
- **Center Horizontally (`cx`)**: `w.x = Math.max(0, (100 - pw) / 2)`
- **Center Vertically (`cy`)**: `w.y = Math.max(0, (100 - ph) / 2)`
- **Center Both (`center`)**: Calculates both `cx` and `cy` synchronously.
- **Magnetic Snap**: If `state.settings.snap` is true, rounded to nearest 5%:
  `w.x = Math.round(w.x / 5) * 5`
