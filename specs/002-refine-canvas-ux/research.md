# Research: Refine Canvas UX & Theming

## R1. Curated Theme Presets & Color Architecture

- **Decision**: Define a lightweight dictionary of built-in theme presets (`midnight`, `paper`, `nord`, `amber`, `light`, `rose`), each specifying `name`, `bg`, `fg`, and `accent`. `settings.theme` records the active preset ID (or `'custom'`). When a user picks a preset, `settings.bg` and `settings.fg` are updated to match the preset's values. Widgets without explicit custom `fg` inherit `--fg` and `--accent` via CSS variables (`--bg`, `--fg`, `--accent`).
- **Rationale**:
  - Preserves 100% backward compatibility with `settings.bg` and `settings.fg` in existing states and WebMCP tools.
  - Guarantees high visual cohesion without requiring extensive code.
  - All default presets have verified WCAG 2.1 AA contrast ratios (at least 7:1 for normal text, far exceeding the 4.5:1 minimum).
- **Alternatives considered**:
  - Complex CSS theme stylesheet switching: excessive overhead and breaks single-file self-contained architecture.
  - Only allowing raw hex code entry: hostile UX, users cannot quickly pick coordinated palettes.

## R2. Drag-and-Drop Image Placement

- **Decision**: Add drag-and-drop listeners (`dragover`, `drop`) on `#canvas` (and `window`).
  - When image files are dropped (`dataTransfer.files`), inspect MIME types (`image/*`). For valid images under 2 MB, read as Base64 Data URL via `FileReader.readAsDataURL()` and add a new image widget with `{ src: dataUrl, x, y, w: 30, h: 30 }` centered at drop coordinates. If file exceeds 2 MB, reject with a user-facing note (`"Image exceeds 2 MB storage limit"`).
  - When an image link is dragged from another tab or web page (`text/uri-list` or image HTML), extract the URL and create an image widget with `{ src: url, x, y, w: 30, h: 30 }`.
  - Drop coordinates are computed as `Math.round(e.clientX / innerWidth * 100)` and `Math.round(e.clientY / innerHeight * 100)`, clamped between 0 and 70%.
- **Rationale**:
  - Works instantly across desktop OS file managers and web browsers without server uploads.
  - Data URLs persist in `localStorage` alongside all other state.
  - The 2 MB threshold protects against quota exhaustion while accommodating typical photos and illustrations.
- **Alternatives considered**:
  - `URL.createObjectURL`: Not persistent across browser restarts or page reloads.
  - IndexedDB storage for arbitrarily large blobs: Adds async storage complexity and breaks plain JSON export/import simplicity.

## R3. Clipboard Paste for Text Widgets

- **Decision**: Listen for standard window `paste` events. If the active element is an input, textarea, or dialog, let default behavior take place. Otherwise, extract plain text via `e.clipboardData.getData('text/plain')`. If non-empty, create a new `text` widget positioned in the canvas center (or last pointer position) with sensible bounds (`w: 40, h: 20`, clamp coordinates), and immediately enter edit focus on it.
- **Rationale**:
  - Enables instant sticky notes, quotes, reminders, or ASCII art with a single keystroke (Cmd+V / Ctrl+V).
  - Zero external dependencies.
- **Alternatives considered**:
  - Dedicated "Paste" modal: Unnecessary friction; native clipboard paste is expected modern canvas UX.
  - Capturing rich HTML: Security and formatting complexity; plain text is cleaner and fits the minimal philosophy.

## R4. Simplified Visual Settings Dialog

- **Decision**: Implement a dedicated `<dialog id="dlg-set">` triggered by a `"Settings"` button in the toolbar.
  - Provides friendly controls:
    - Theme Preset: `<select>` populated from the preset dictionary.
    - Time Zone: `<input list="tzs">` with autocomplete datalist.
    - Clock Display: Checkboxes for 12-hour mode, seconds, and date style.
    - Time Sync: Toggle checkbox with server address field.
    - Agent Access: `<select>` (off, read, full).
  - On submit, updates `state.settings` cleanly through `commit()` with validation.
  - Retain the raw JSON dialog (`#dlg`) behind a `"JSON"` button for advanced import/export and power users.
- **Rationale**:
  - Everyday users can adjust settings in seconds without fear of breaking JSON syntax.
  - Keeps power features intact.
- **Alternatives considered**:
  - Replacing the JSON dialog entirely: Destroys fast copy/paste backup and WebMCP inspection.
  - In-place hover dropdowns: Cluttered toolbar on mobile viewports; a standard dialog handles all screen sizes reliably.

## R5. Visual Refinement & Typographic Polish

- **Decision**:
  - Introduce subtle backdrop blur (`backdrop-filter: blur(12px)`) and semi-transparent dark/light panels (`background: color-mix(...)` / `rgba`) for the toolbar and dialogs.
  - Use modern system font stacks with tabular numerals (`font-variant-numeric: tabular-nums`) and proportional letter-spacing for labels.
  - Refine widget controls in edit mode: rounded action buttons (`✎`, `×`), subtle corner resize handle with affordance, and elegant dashed outline.
  - Auto-fade toolbar smoothly when idle in viewing mode, fading back in on mouse movement or keyboard focus.
- **Rationale**:
  - Delivers a "finer and more elegant" look while keeping pure native CSS and minimal lines of code.
  - Retains zero-dependency, single-file performance.
- **Alternatives considered**:
  - Heavy icon library (FontAwesome, Lucide): Bloats file by 50-100 KB; Unicode symbols styled cleanly with CSS are sufficient and zero cost.
  - Canvas 2D/WebGL rendering: Overkill for text and images; CSS container queries already solve resolution-independent scaling.

## R6. Accessibility (a11y) & Keyboard Navigation

- **Decision**:
  - Ensure all theme presets have contrast ratios ≥ 7:1 (surpassing WCAG AA 4.5:1).
  - Prominent focus rings using `:focus-visible` with high-contrast outlines and offset.
  - Keyboard control enhancements:
    - `Tab` / `Shift+Tab` cycles through widgets and toolbar buttons in logical visual order.
    - `Arrow` keys move widgets; `Shift + Arrow` keys resize widgets.
    - `Enter` opens widget edit form; `Escape` closes any open dialog.
    - Global shortcut `s` opens visual Settings; `e` toggles Edit mode; `f` toggles Full screen.
  - Accessible announcements: Update `#st` and `#note` with `role="status"` and `aria-live="polite"` so screen readers announce file drops, theme changes, and sync states.
  - Support `@media (prefers-reduced-motion: reduce)` to disable fade and transition effects.
- **Rationale**:
  - Fulfills user requirement for improved accessibility and WCAG 2.1 AA compliance.
  - Keyboard-first productivity benefits all power users.
- **Alternatives considered**:
  - Continuous time announcements via ARIA live: Would cause severe verbal spam for screen reader users; time remains readable on demand when focused.
