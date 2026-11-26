# Research: Neo-Brutalist Canvas Controls & Layout Alignment

## R1. Neo-Brutalist Aesthetic & ASCII Top-Right Toolbar

- **Decision**: Restyle the entire interface with a flat neo-brutalist design system:
  - Solid 2px-3px borders (`border: 2px solid var(--fg)`).
  - Hard offset drop shadows with zero blur (`box-shadow: 2px 2px 0px var(--fg)` or `3px 3px 0px var(--fg)`).
  - Sharp corners (`border-radius: 0px` or minimal `2px-3px`).
  - Text-only ASCII bracket labels: `[EDIT]`, `[LOCK]`, `[UNLOCK]`, `[FULL]`, `[SET]`, `[+]`, `[-]`, `[C-X]`, `[C-Y]`, `[CENTER]`, `[SNAP:ON]`, `[SNAP:OFF]`.
  - All status indicators (`#st`), controls, and toolbars grouped tightly in the top-right corner.
- **Rationale**:
  - Eliminates graphical icon assets and fuzzy gradients in favor of high-impact brutalist minimalism.
  - Consistent across light and dark palettes: shadows and borders use `var(--fg)` and surfaces use `var(--bg)` or high-contrast theme fills.
  - Zero dependencies, pure native CSS.
- **Alternatives considered**:
  - Heavy icon fonts: Bloats page size and contradicts ASCII requirement.
  - Soft skeuomorphic shadows: Clashes with neo-brutalist flat philosophy.

## R2. Lock vs. Unlock Modes & Widget Hover Micro-Controls

- **Decision**:
  - State stores `settings.locked: boolean` (default `false` in edit mode, toggleable via `[LOCK]` / `[UNLOCK]` button and `l` shortcut).
  - In `LOCKED` mode: Widgets are purely display-oriented. Pointer events on widgets are transparent (`pointer-events: none` on control overlays), cursor is default, no drag or resize affordances exist.
  - In `UNLOCKED` mode: Widgets display an absolute neo-brutalist toolbar overlay on hover:
    - Countdown widgets: `[RESET]` button resets countdown target (`w.to`) to `now() + duration`.
    - Clock widgets: `[SYNC]` button triggers instant time sync.
    - All widgets: `[+]` scales by +0.1, `[-]` scales by -0.1, `[EDIT]` opens edit dialog, `[DEL]` removes widget.
    - Dragging the widget moves it; corner handle resizes it.
- **Rationale**:
  - Prevents accidental displacements on touchscreens and presentation displays.
  - Quick adjustments (resetting timers, nudging size) happen immediately without opening dialogs.
- **Alternatives considered**:
  - Global modal for all operations: Too slow and interrupts dashboard viewing.
  - Free dragging at all times: High risk of accidental misclicks.

## R3. Centering & Alignment Suite

- **Decision**:
  - When edit/unlocked mode is active, the top-right toolbar displays alignment actions that operate on the currently active / focused widget:
    - `[C-X]` (Center Horizontally): `patch(id, { x: clamp(Math.round((100 - w.w) / 2), 0, 100) })`.
    - `[C-Y]` (Center Vertically): `patch(id, { y: clamp(Math.round((100 - w.h) / 2), 0, 100) })`.
    - `[CENTER]` (Center Both): applies both `x` and `y` centering simultaneously.
    - Edge alignments: `[TOP]` (`y: 0`), `[BOTTOM]` (`y: 100 - w.h`), `[LEFT]` (`x: 0`), `[RIGHT]` (`x: 100 - w.w`).
- **Rationale**:
  - Eliminates tedious manual alignment.
  - Math is instant and works identically across all screen resolutions.
- **Alternatives considered**:
  - Multi-select lasso drag: Complex multi-element state, violates constitution simplicity; single active widget targeting is simple and covers 95% of use cases.

## R4. Magnetic Snap-to-Grid

- **Decision**:
  - Support `settings.snap: boolean` (default `true`) with a toggle button `[SNAP:ON]` / `[SNAP:OFF]`.
  - Grid step is 5% (`GRID_STEP = 5`).
  - During pointer drag and resize in unlocked mode:
    - If `snap` is enabled: `x = Math.round(rawX / 5) * 5`, `y = Math.round(rawY / 5) * 5`, `w = Math.round(rawW / 5) * 5`, `h = Math.round(rawH / 5) * 5`.
    - If `snap` is disabled: Coordinates clamp to fractional 0.1% precision.
- **Rationale**:
  - Guarantees clean modular layout alignment without pixel jitter.
  - Zero external layout engine needed.
- **Alternatives considered**:
  - Freeform only: Hard to align cards side by side cleanly.
  - Rigid CSS grid system: Destroys flexible freeform canvas positioning.

## R5. High-Performance Grain Gradient Dithering Shader

- **Decision**:
  - Create a static SVG dithering noise filter (`<filter id="dither-grain">`) using `<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/>` and `<feColorMatrix type="saturate" values="0"/>`, applied via a pseudo-element overlay (`pointer-events: none; opacity: 0.04; mix-blend-mode: overlay;`).
  - Completely static — no continuous animation loop or GPU busy-tick.
- **Rationale**:
  - Provides subtle tactile neo-brutalist paper/film grain texture.
  - CPU cost is zero after initial rasterization, adhering to Constitution Principle II (High Performance).
- **Alternatives considered**:
  - WebGL fragment shader: High power consumption and continuous GPU animation loop.
  - External PNG image: Requires external asset network requests.

## R6. Auto-Matching Content Frame

- **Decision**:
  - Give widget boxes a neo-brutalist border frame (`border: 2px solid var(--fg); box-shadow: 2px 2px 0px var(--fg);`) that conforms tightly to content.
  - Set container padding to compact values (`padding: 4px 8px`) and allow inner numerals to use `max-content` dimensions with container query bounds.
- **Rationale**:
  - Produces crisp, framed modular cards rather than arbitrary floating boxes.
- **Alternatives considered**:
  - Fixed aspect ratio boxes: Leaves empty whitespace around different length numerals.

## R7. Custom Font Support

- **Decision**:
  - Add `settings.font: string` (default `'system'`, supporting `'system'`, `'mono'`, `'serif'`, or a custom font name string).
  - Define CSS custom property `--font-family` on `:root`:
    - `system`: `system-ui, -apple-system, sans-serif`
    - `mono`: `ui-monospace, "SF Mono", Menlo, Consolas, monospace`
    - `serif`: `Georgia, Cambria, "Times New Roman", serif`
    - custom string: User can enter any local system font (e.g. `'Space Mono'`, `'JetBrains Mono'`, `'Inter'`) in the Settings dialog.
  - Updates apply instantly to all widgets, numerals, and controls via `--font-family`.
- **Rationale**:
  - Fulfills user request `/speckit-plan also allow custom fonts`.
  - Works offline using local system fonts without external font CDN dependencies.
- **Alternatives considered**:
  - Google Fonts loader: Requires internet access, introduces external network calls, violates offline principle.
