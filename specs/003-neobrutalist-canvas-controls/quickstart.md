# Quickstart: Neo-Brutalist Canvas Controls Verification

This document provides step-by-step manual verification scenarios for the neo-brutalist canvas overhaul. Per Constitution Principle IV, correctness is verified through direct browser observation.

## Prerequisites

- Modern desktop web browser.
- Open `index.html` directly or via static server.

---

## Scenario 1: Neo-Brutalist Aesthetic & Top-Right ASCII UI

1. Open `index.html`.
2. Inspect the top-right corner of the canvas:
   - **Expected**: All buttons and status indicators are located in the top-right toolbar using bracketed ASCII text: `[LOCK]`, `[EDIT]`, `[SET]`, `[FULL]`, etc.
   - **Expected**: All borders are solid 2px with hard offset drop shadows (`2px 2px 0px`), creating a flat neo-brutalist poster aesthetic.
   - **Expected**: A subtle tactile grain gradient dithering texture is visible across the background.

---

## Scenario 2: Lock vs. Unlock Modes & Widget Hover Controls

1. In default locked mode (`[LOCK]` visible):
   - Try to drag or resize a widget.
   - **Expected**: Widgets are immovable; resize handles and hover controls are completely hidden.
2. Click `[LOCK]` or press key `l` to switch to unlocked mode (`[UNLOCK]` active):
3. Hover over a countdown widget:
   - **Expected**: A micro-control ribbon appears above the widget with `[RESET]`, `[-]`, `[+]`, `[EDIT]`, `[DEL]`.
4. Click `[RESET]`:
   - **Expected**: The countdown re-arms to its full duration immediately without opening a modal.
5. Click `[+]` and `[-]`:
   - **Expected**: The widget scales up or down by 0.1x increments with each click.
6. Hover over a clock widget:
   - **Expected**: A `[SYNC]` hover button is available; clicking it triggers a time sync check.

---

## Scenario 3: Centering & Alignment Suite

1. Enter edit mode by clicking `[EDIT]` or pressing `e`.
2. Notice the expanded edit toolbar with alignment actions: `[C-X]`, `[C-Y]`, `[CENTER]`, `[TOP]`, `[BOTTOM]`, `[LEFT]`, `[RIGHT]`.
3. Drag a widget to any random off-center position.
4. Click `[C-X]`:
   - **Expected**: The widget snaps to horizontal center (`x = (100 - w) / 2`).
5. Click `[C-Y]`:
   - **Expected**: The widget snaps to vertical center (`y = (100 - h) / 2`).
6. Click `[CENTER]`:
   - **Expected**: The widget centers on both axes simultaneously.

---

## Scenario 4: Magnetic Snap-to-Grid

1. In edit mode, verify the snap toggle button says `[SNAP: ON]`.
2. Drag or resize a widget:
   - **Expected**: Coordinate values snap cleanly in 5% increments (e.g. 10%, 15%, 20%), preventing fractional offsets.
3. Click `[SNAP: ON]` to toggle to `[SNAP: OFF]`.
4. Drag or resize the widget:
   - **Expected**: Movement is smooth and freeform with fractional percentage precision.
5. Reload the page:
   - **Expected**: Snap preference is remembered.

---

## Scenario 5: Custom Font Selection

1. Click `[SET]` to open Settings dialog.
2. Under "Font Family", choose "Brutalist Monospace" (or enter a custom font name like "Courier New" or "Space Mono").
3. Click `[SAVE]`:
   - **Expected**: Numerals and typography across the canvas instantly adopt the chosen font family.
4. Reload the page:
   - **Expected**: The custom font choice persists across reload.
