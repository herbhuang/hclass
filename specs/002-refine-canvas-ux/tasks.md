# Tasks: Refine Canvas UX & Theming

**Input**: Design documents from `/specs/002-refine-canvas-ux/`
**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/)
**Tests**: None (Constitution IV: No Waste). Correctness is verified manually via [quickstart.md](quickstart.md).
**Organization**: Grouped by user story. All changes are contained within `index.html`.

## Format: `- [ ] [TaskID] [P?] [Story?] Description with file path`

- **[Story]**: `[US1]`–`[US5]` mapping to user stories in [spec.md](spec.md)
- Every task includes an explicit file path (`index.html`)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Baseline preparation and structure verification

- [X] T001 Inspect baseline `index.html` structure and verify existing canvas elements, dialogs, and event listeners

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core constants, theming dictionary, normalization, and state extensions required by all user stories

**⚠️ CRITICAL**: Must complete before user story implementations begin

- [X] T002 In `index.html`, define the `THEMES` dictionary containing the 6 curated presets (`midnight`, `paper`, `nord`, `amber`, `light`, `rose`) with their `name`, `bg`, `fg`, and `accent` values per `specs/002-refine-canvas-ux/contracts/themes.md`
- [X] T003 In `index.html`, update `normalize(input)` to validate `settings.theme` (default `"midnight"`), `settings.accent` (default `"#38bdf8"`), and allow Base64 Data URLs (`data:image/...`) in widget `src` alongside HTTP/HTTPS URLs per `specs/002-refine-canvas-ux/data-model.md`
- [X] T004 In `index.html`, update `:root` CSS variables and `render()` to dynamically expose `--bg`, `--fg`, and `--accent` so widgets and UI panels inherit coordinated palette colors

**Checkpoint**: Foundation ready — state validates theme presets and data URLs; CSS variables update on render.

---

## Phase 3: User Story 1 - Preset Themes & Color Palettes (Priority: P1) 🎯 MVP

**Goal**: Curated, high-contrast theme presets that can be applied with a single click and persist across reloads.

**Independent Test**: Scenario 1 in [quickstart.md](quickstart.md) (select preset, verify color transition, reload page, verify persistence).

- [X] T005 [US1] In `index.html`, implement `applyTheme(id)` helper function that retrieves the preset from `THEMES`, updates `settings.theme`, `settings.bg`, `settings.fg`, and `settings.accent`, and calls `commit()`
- [X] T006 [US1] In `index.html`, add a quick Theme switcher control to the toolbar (`#bar`) allowing one-click cycling or selection across the 6 presets
- [X] T007 [US1] In `index.html`, update `render()` so that widgets without an explicit `fg` override inherit `--fg` and accent highlights automatically while meeting WCAG 2.1 AA/AAA contrast ratios

**Checkpoint**: User Story 1 (MVP) functional — users can switch between 6 curated color themes with persistence.

---

## Phase 4: User Story 2 - Direct Drag-and-Drop Image & Paste Text onto Canvas (Priority: P1)

**Goal**: Frictionless creation of image widgets via file/link drop and text widgets via clipboard paste.

**Independent Test**: Scenarios 2 and 3 in [quickstart.md](quickstart.md) (drag image file onto canvas; paste text from clipboard).

- [X] T008 [US2] In `index.html`, add `dragover`, `dragleave`, and `drop` event listeners to `#canvas` with a visual drop highlight class (`.drag-over`)
- [X] T009 [US2] In `index.html`, implement local image file drop handling in `drop` listener: validate `file.type.startsWith('image/')`, enforce 2 MB size guard with status notice if exceeded, convert file via `FileReader.readAsDataURL()`, compute drop coordinates, spawn an `image` widget, and call `commit()`
- [X] T010 [US2] In `index.html`, implement image URL drop handling in `drop` listener: extract URL from `text/uri-list` or HTML payload, compute drop coordinates, spawn an `image` widget, and call `commit()`
- [X] T011 [US2] In `index.html`, implement window `paste` event listener: extract plain text from `e.clipboardData.getData('text/plain')`, spawn a centered `text` widget when focus is not inside an input/dialog, focus the new widget, and announce status via `#note`

**Checkpoint**: User Stories 1 and 2 functional — files and URLs drop cleanly onto the canvas, and pasted text spawns text widgets.

---

## Phase 5: User Story 3 - Simplified Setup & Visual Settings (Priority: P2)

**Goal**: Intuitive visual settings dialog for time zone, clock display, themes, and sync without requiring raw JSON edits.

**Independent Test**: Scenario 4 in [quickstart.md](quickstart.md) (open Settings dialog, adjust 12h/24h, seconds, and theme, save, verify update).

- [X] T012 [US3] In `index.html`, add `<dialog id="dlg-set">` markup with form `#set-f` containing controls for Theme preset, Time zone autocomplete, 12-hour format, show seconds, date style, time sync, and agent access per `specs/002-refine-canvas-ux/contracts/ui-interactions.md`
- [X] T013 [US3] In `index.html`, add a "Settings" button (`#b-settings`) to the toolbar (`#bar`) that populates and displays `#dlg-set`
- [X] T014 [US3] In `index.html`, implement form submission and validation for `#dlg-set`: update `state.settings` and primary clock widget options, call `commit()`, show validation errors in `#set-err`, and close `#dlg-set` on success

**Checkpoint**: User Story 3 functional — friendly visual configuration dialog works seamlessly alongside JSON mode.

---

## Phase 6: User Story 4 - Visual Refinement & Elegant Presentation (Priority: P2)

**Goal**: Elegant typography, glassmorphic styling, refined edit handles, and distraction-free viewing auto-fade.

**Independent Test**: Scenario 6 in [quickstart.md](quickstart.md) (verify typography, glassmorphic toolbar/dialogs, edit handles, and ambient idle fade).

- [X] T015 [US4] In `index.html` `<style>`, refine typography and UI chrome: apply tabular numerals, letter-spacing, glassmorphic panels (`backdrop-filter: blur(12px)`), translucent backgrounds via `color-mix`, and subtle rounded borders
- [X] T016 [US4] In `index.html` `<style>`, refine edit mode visual indicators: dashed outlines, rounded action buttons (`✎`, `×`) with hover lift, and corner resize handle affordance
- [X] T017 [US4] In `index.html`, implement viewing mode ambient auto-fade: add an idle timer that fades the toolbar (`#bar`) to 0 opacity after 2 seconds of inactivity, restoring visibility on mouse move, touch, or keyboard focus

**Checkpoint**: User Story 4 functional — canvas presents a refined, elegant ambient aesthetic.

---

## Phase 7: User Story 5 - Accessibility & Keyboard Interaction (Priority: P2)

**Goal**: Full keyboard navigability, high-contrast focus rings, screen-reader announcements, and reduced motion support.

**Independent Test**: Scenario 5 in [quickstart.md](quickstart.md) (navigate interface via Tab, move/resize widgets with arrows, open Settings with 's', verify focus rings).

- [X] T018 [US5] In `index.html` `<style>`, implement prominent high-contrast `:focus-visible` outlines using `var(--accent)` with a 3px width and 2px offset
- [X] T019 [US5] In `index.html`, update keyboard navigation: add shortcut `s` for Settings, ensure `Tab` / `Shift+Tab` cycles widgets and toolbar in logical sequence, and support `Escape` to close open dialogs
- [X] T020 [US5] In `index.html`, configure ARIA live regions (`role="status"`, `aria-live="polite"`) on `#st` and `#note` to announce file drops, theme changes, and sync status
- [X] T021 [US5] In `index.html` `<style>`, add `@media (prefers-reduced-motion: reduce)` media query rules to disable transitions, fades, and transforms

**Checkpoint**: User Story 5 functional — full keyboard accessibility and WCAG 2.1 AA compliance achieved.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Validation, code cleanup, and end-to-end verification

- [X] T022 In `index.html`, perform code cleanup, verify error handling on edge cases, and ensure no console warnings
- [X] T023 Perform manual verification of all 6 scenarios in `specs/002-refine-canvas-ux/quickstart.md` and confirm adherence to [constitution.md](/.specify/memory/constitution.md)

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1: Setup
    │
    ▼
Phase 2: Foundational (BLOCKS all user stories)
    │
    ├───────────────────────┬───────────────────────┐
    ▼                       ▼                       ▼
Phase 3: US1 (Theming)  Phase 4: US2 (Drag/Paste)  Phase 5: US3 (Settings)
    │                       │                       │
    └───────────────────────┼───────────────────────┘
                            ▼
                    Phase 6: US4 (Visual Refinement)
                            ▼
                    Phase 7: US5 (Accessibility)
                            ▼
                    Phase 8: Polish & Verification
```

- **Setup (Phase 1)**: Initial inspection.
- **Foundational (Phase 2)**: Dictates constants, normalization, and CSS variables; blocks all stories.
- **US1 (P1)**: Delivers immediate theming MVP.
- **US2 (P1)**: Implements drag-and-drop and clipboard paste.
- **US3 (P2)**: Implements visual settings dialog.
- **US4 (P2)**: Enhances visual styling across all controls.
- **US5 (P2)**: Adds accessibility, keyboard shortcuts, and ARIA announcements.
- **Polish (Phase 8)**: Validates all quickstart scenarios.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 (Setup) and Phase 2 (Foundational).
2. Complete Phase 3 (User Story 1: Curated Theme Presets).
3. **Validate MVP**: Test preset switching and persistence per Scenario 1 in `quickstart.md`.

### Incremental Delivery

1. Phase 1 + 2: Foundational state ready.
2. Phase 3: Deliver Theme Presets (MVP).
3. Phase 4: Deliver Drag-and-Drop Images and Text Paste.
4. Phase 5: Deliver Visual Settings Dialog.
5. Phase 6: Deliver Visual Polish & Glassmorphic Refinement.
6. Phase 7: Deliver Full Keyboard Accessibility & Screen Reader Live Regions.
7. Phase 8: Final validation against `quickstart.md`.
