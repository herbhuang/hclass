# Feature Specification: Neo-Brutalist Canvas Controls & Layout Alignment

**Feature Branch**: `003-neobrutalist-canvas-controls`

**Created**: 2026-10-08

**Status**: Draft

**Input**: User description: "clear, now improve 1. count down, and timer widge should have hover button to reset time. 2. all info should be on the top right. [edit][lock][full screen] use ASCII and/or words thats it. 3. improve the easy use for UI/UX. follow minimal, neo-brutalist, flat design, make all color consistent across setting and pages. 4. for [edit][lock] different is when locked, nothing can be moved or edit at all (just like normal way right now in this version). unlock, still mostly not moving, but allow hover button to sync, reset, size up or down. allow drag to move, size up or down, 5. add some shader flex to emphasize the motions like Grain Gradient dithering style. 6. broder or frame of widget should auto match with the content. 7 add multile centering, alignment features when editting, when click edit, many tools come out: add, center, move, alignment, resize etc. 8 add magnect alignment to grid (allow on or off) when move or resize"

## User Scenarios & Testing *(mandatory)*

Verification is performed by manual observation in the browser (per project constitution Principle IV, no automated tests).

### User Story 1 - Neo-Brutalist Aesthetic & Top-Right ASCII Controls (Priority: P1) 🎯 MVP

Users want a distinctive, minimal, flat neo-brutalist visual style across all widgets, toolbars, and settings panels with high-contrast borders, solid drop shadows, and clean ASCII/text-only controls located strictly in the top right.

**Why this priority**: Establishes the foundational design language and fulfills the core aesthetic requirement, making controls immediately predictable and visually cohesive.

**Independent Test**: Can be tested by opening the clock in a browser: observe all toolbar items positioned in the top right formatted as plain bracketed words/ASCII (`[EDIT]`, `[LOCK]`, `[FULL]`, `[SET]`), solid flat borders, neo-brutalist hard shadows, and color scheme consistency across settings and canvas.

**Acceptance Scenarios**:

1. **Given** the canvas in normal viewing, **When** examining the interface controls, **Then** all status indicators and buttons are anchored at the top-right corner using textual or ASCII formatting (e.g. `[LOCK]`, `[EDIT]`, `[FULL]`) without emojis or graphical icons.
2. **Given** any active color theme preset, **When** inspecting widgets, toolbars, dialogs, and buttons, **Then** all borders, backgrounds, and hard offset shadows adhere strictly to the active palette with flat neo-brutalist styling (2px solid borders, sharp corners or crisp minimal radii, zero soft blur glows).

---

### User Story 2 - Lock vs Unlock Modes & Widget Hover Micro-Controls (Priority: P1)

Users want an unmistakable distinction between locked display mode (where accidental dragging or edits are impossible) and unlocked edit mode, where hovering over widgets exposes inline quick-action buttons for resetting countdowns, syncing, and sizing up/down.

**Why this priority**: Direct manipulation of widget parameters (especially resetting countdown timers and stepping size) via contextual hover controls drastically reduces friction compared to modal dialogs.

**Independent Test**: Can be tested by toggling between `[LOCK]` and `[UNLOCK]`: in locked mode, pointer clicks and drags have no effect; in unlocked mode, hovering over a countdown reveals a `[RESET]` button that re-arms the timer, and `[+]` / `[-]` buttons that adjust widget scale immediately.

**Acceptance Scenarios**:

1. **Given** the canvas is in `[LOCK]` mode, **When** clicking or dragging anywhere on widgets, **Then** no widgets move, no resize handles are active, and no hover action buttons appear.
2. **Given** the canvas is in `[UNLOCK]` mode, **When** hovering over a countdown or timer widget, **Then** a visible `[RESET]` button appears; clicking it re-arms the countdown to its default duration.
3. **Given** the canvas is in `[UNLOCK]` mode, **When** hovering over any widget, **Then** quick-size buttons `[+]` and `[-]` appear allowing one-click scaling up or down by 0.1x increments.
4. **Given** a clock widget in `[UNLOCK]` mode, **When** hovering, **Then** a `[SYNC]` hover button appears to immediately trigger a time synchronization refresh.

---

### User Story 3 - Centering & Layout Alignment Suite (Priority: P2)

Users want one-click tools to center widgets horizontally, vertically, or both, as well as align widgets along canvas edges during editing so layouts look disciplined and intentional.

**Why this priority**: Freehand dragging often leaves layouts slightly crooked or off-center; explicit alignment actions let users compose balanced dashboards instantly.

**Independent Test**: Can be tested by unlocking the canvas, selecting/focusing a widget, and clicking `[C-X]` (Center Horizontally), `[C-Y]` (Center Vertically), or `[CENTER]` in the expanded edit toolbar, observing the widget snap precisely to center coordinates.

**Acceptance Scenarios**:

1. **Given** a widget placed off-center, **When** the user clicks `[C-X]`, **Then** the widget's horizontal position is set to `(100 - width) / 2` so it is centered horizontally.
2. **Given** a widget placed off-center, **When** the user clicks `[C-Y]`, **Then** the widget's vertical position is set to `(100 - height) / 2` so it is centered vertically.
3. **Given** a widget placed anywhere on screen, **When** the user clicks `[CENTER]`, **Then** the widget is centered both horizontally and vertically.
4. **Given** multiple widgets on the canvas, **When** using alignment tools (e.g. Align Top, Align Bottom, Align Left, Align Right), **Then** selected or active widgets align to the designated viewport anchor.

---

### User Story 4 - Magnetic Snap-to-Grid Alignment (Priority: P2)

Users want a magnetic snap grid that constrains dragging and resizing to consistent increments, with the ability to toggle snapping on and off on demand.

**Why this priority**: Magnetic grid snapping allows clean modular layout arrangements without pixel hunting, a cornerstone of neo-brutalist layout design.

**Independent Test**: Can be tested by toggling `[SNAP: ON]` in the edit toolbar: drag or resize a widget and verify that coordinate values snap to discrete grid steps (e.g. 5% increments); toggle `[SNAP: OFF]` and verify fluid pixel-level positioning.

**Acceptance Scenarios**:

1. **Given** magnetic grid snap is `[SNAP: ON]`, **When** dragging or resizing a widget, **Then** the widget's `x`, `y`, `w`, and `h` percentages snap to nearest multiples of the grid step (default 5%).
2. **Given** magnetic grid snap is `[SNAP: OFF]`, **When** dragging or resizing a widget, **Then** coordinates update smoothly with fine-grained fractional precision.
3. **Given** the user toggles the snap state button, **Then** the button updates its label between `[SNAP: ON]` and `[SNAP: OFF]` and remembers the preference during the session.

---

### User Story 5 - Auto-Matching Frame & Grain Dithering Texture (Priority: P3)

Users want widget borders/frames to tightly hug the content rather than leaving excessive empty letterboxing, complemented by a subtle neo-brutalist grain gradient dithering texture to accentuate motion and depth.

**Why this priority**: Tightly bounded frames create the signature neo-brutalist poster aesthetic, and dithered grain provides tactile warmth while keeping performance near-zero overhead.

**Independent Test**: Can be tested by inspecting widget frames around clock numerals, text, and images to verify they conform to content boundaries; and observing the dither grain overlay providing subtle textured contrast behind the canvas elements.

**Acceptance Scenarios**:

1. **Given** any widget on the canvas, **When** its content changes or scales, **Then** its border/frame neatly wraps the content without arbitrary padding gaps.
2. **Given** the canvas display, **When** viewing the background, **Then** an optimized grain gradient dithering texture provides a tactile neo-brutalist dither effect without degrading animation frame rates.

---

### Edge Cases

- **Lock/Unlock during active drag**: If the canvas mode is toggled while pointer drag is in progress, the drag gesture cancels cleanly without orphaned coordinate offsets.
- **Multiple widgets centered simultaneously**: Centering actions apply cleanly to the currently focused or last-interacted widget without disrupting other widgets.
- **Magnetic snap at boundary extremes**: When dragged near screen edges with snap enabled, coordinates clamp safely between 0% and 100% without overflowing or wrapping around.
- **Zero-duration countdown reset**: Resetting a countdown widget re-initializes `to` timestamp to `Date.now() + configured_duration` (or 1 hour default if unconfigured).
- **Narrow screen viewports**: The top-right toolbar folds cleanly into multiple rows or a compact ASCII menu bar without overflowing offscreen.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST render all primary status indicators and toolbar actions at the top right of the viewport.
- **FR-002**: System MUST render all toolbar controls using plain text words and ASCII bracketed notation (e.g. `[EDIT]`, `[LOCK]`, `[FULL]`, `[SET]`, `[+]`, `[-]`, `[RESET]`) without icon glyphs or emojis.
- **FR-003**: System MUST apply a consistent neo-brutalist visual style across all widgets, toolbars, and dialogs: solid 2px borders, sharp or minimal border radii, flat surfaces, and solid offset drop shadows (`2px 2px 0px`).
- **FR-004**: System MUST maintain two distinct canvas operational modes: **LOCKED** (interactive gestures disabled, display only) and **UNLOCKED** (editing, repositioning, alignment, and hover micro-controls enabled).
- **FR-005**: System MUST provide an interactive toggle button between `[LOCK]` and `[UNLOCK]` in the top-right toolbar.
- **FR-006**: In UNLOCKED mode, system MUST display contextual hover action buttons on widget containers:
  - For countdown/timer widgets: a `[RESET]` hover button that resets the timer.
  - For all widgets: size increment `[+]` and decrement `[-]` buttons that adjust scale.
  - For clock widgets: a `[SYNC]` hover button that triggers time synchronization.
  - Quick action buttons: `[EDIT]` and `[DEL]`.
- **FR-007**: In LOCKED mode, system MUST hide all resize handles, hover micro-controls, and drag cursors, preventing all unintentional repositioning.
- **FR-008**: System MUST provide one-click widget centering actions in the edit toolbar:
  - Center Horizontally (`[C-X]`): sets `x = (100 - w) / 2`.
  - Center Vertically (`[C-Y]`): sets `y = (100 - h) / 2`.
  - Center Both (`[CENTER]`): centers both horizontal and vertical axes simultaneously.
- **FR-009**: System MUST provide a magnetic grid snapping feature with a toggleable `[SNAP: ON]` / `[SNAP: OFF]` control in the toolbar.
- **FR-010**: When magnetic grid snapping is enabled, widget movement and resizing MUST snap coordinates (`x`, `y`, `w`, `h`) to multiples of 5%.
- **FR-011**: System MUST auto-fit widget frames/borders to closely match the bounding box of their internal typography and content.
- **FR-012**: System MUST incorporate a lightweight grain gradient dithering shader/texture overlay across the canvas to provide a neo-brutalist tactile aesthetic.
- **FR-013**: System MUST support keyboard shortcuts for lock mode toggle (e.g. `l` for lock/unlock) in addition to existing shortcuts (`e` edit, `s` settings, `f` full screen).
- **FR-014**: System MUST maintain full color consistency: toolbar, buttons, dialogs, borders, and shadows MUST dynamically coordinate with the active theme preset (`midnight`, `paper`, `nord`, `amber`, `light`, `rose`).
- **FR-015**: System MUST remain zero-dependency and 100% self-contained in `index.html`.
- **FR-016**: System MUST persist the lock state preference and magnetic grid preference in local storage.
- **FR-017**: System MUST allow configuring custom font families globally (e.g. system sans, brutalist monospace, serif, or custom font-family string) via settings, applying immediately across canvas widgets.

### Key Entities

- **CanvasMode**: State of user interactivity:
  - `locked`: Boolean flag indicating whether canvas edits/drags/hover controls are disabled.
  - `snap`: Boolean flag indicating whether magnetic grid snapping is active (default `true` in edit mode).
  - `snapGrid`: Integer percentage step (e.g. `5`).
- **WidgetHoverControls**: Runtime overlay buttons displayed on individual widgets in unlocked mode (`[RESET]`, `[SYNC]`, `[+]`, `[-]`, `[EDIT]`, `[DEL]`).
- **LayoutAlignmentAction**: Alignment operation targeting active widget: `center-x`, `center-y`, `center-both`, `align-top`, `align-bottom`, `align-left`, `align-right`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can center any widget horizontally, vertically, or both in exactly 1 click.
- **SC-002**: A user can re-arm / reset an expired or running countdown timer in 1 click via its hover micro-control.
- **SC-003**: 100% of toolbar buttons and dialog action triggers use plain text / ASCII brackets (`[...]`) without graphic icons.
- **SC-004**: Moving or resizing with `[SNAP: ON]` guarantees widget alignment within exactly 0% deviation from 5% grid lines.
- **SC-005**: In `[LOCK]` mode, zero accidental drag or resize events occur across 100% of tested click/drag gestures.
- **SC-006**: Idle CPU utilization remains near zero with the grain dithering overlay applied, without continuous animation render loops.

## Assumptions

- **Reset behavior**: For countdown widgets, resetting will restart the countdown from the current moment for its originally set span (or 1 hour if not specified).
- **Top-right placement**: All toolbar elements (status, theme selector, lock toggle, edit tools, settings, full screen) will be aligned neatly along the top-right edge in a unified neo-brutalist bar.
- **Grain texture**: Implemented using an SVG filter dithering pattern or high-performance CSS data URI texture to prevent continuous GPU wakeups.
- **Auto-matching frames**: Widget dimensions will visually hug inner text/content with clean 2px borders, while preserving percent-based positioning.
- **No automated test harness**: Per project constitution Principle IV (No Waste), validation is performed through direct manual observation.
