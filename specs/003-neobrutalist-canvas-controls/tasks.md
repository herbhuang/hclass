# Tasks: Neo-Brutalist Canvas Controls & Layout Alignment

**Input**: Design documents from `/specs/003-neobrutalist-canvas-controls/`
**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/)
**Tests**: None (Constitution IV: No Waste). Correctness is verified manually via [quickstart.md](quickstart.md).
**Organization**: Grouped by user story. All changes are contained within `index.html`.

## Format: `- [ ] [TaskID] [P?] [Story?] Description with file path`

- **[Story]**: `[US1]`–`[US5]` mapping to user stories in [spec.md](spec.md)
- Target file path `index.html` is explicitly stated in every task description

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Baseline preparation and state inspection

- [X] T001 Inspect baseline `index.html` markup, styles, and script sections for feature 003 integration

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Schema normalization, font definitions, and static grain dithering filter

**⚠️ CRITICAL**: Must complete before user story implementations begin

- [X] T002 In `index.html`, update `normalize(input)` to validate `settings.locked` (default `true`), `settings.snap` (default `true`), `settings.font` (default `'mono'`), and countdown `duration` (default `3600`) per `specs/003-neobrutalist-canvas-controls/contracts/state.md`
- [X] T003 In `index.html`, define font family presets map (`mono`, `system`, `serif`) and update `render()` to expose `--font-family` on `:root`
- [X] T004 In `index.html`, add the static SVG grain dithering filter (`#dither-grain`) markup and background texture overlay in `<style>` per `specs/003-neobrutalist-canvas-controls/research.md`

**Checkpoint**: Foundation ready — state supports lock, snap, and custom fonts; dither filter available.

---

## Phase 3: User Story 1 - Neo-Brutalist Aesthetic & Top-Right ASCII Controls (Priority: P1) 🎯 MVP

**Goal**: Full neo-brutalist styling with 2px solid borders, hard offset shadows, and top-right bracketed ASCII text buttons.

**Independent Test**: Scenario 1 in [quickstart.md](quickstart.md) (open page, observe top-right bracketed ASCII controls, hard shadows, and neo-brutalist borders).

- [X] T005 [US1] In `index.html` `<style>`, rewrite control and button styles to neo-brutalist design: 2px solid `var(--fg)`, hard offset shadow `2px 2px 0px var(--fg)`, flat background `var(--bg)`, sharp corners, and high-contrast hover states
- [X] T006 [US1] In `index.html`, update the top-right toolbar (`#bar`) layout and markup to use bracketed ASCII text for all buttons: `[LOCK]`, `[EDIT]`, `[SET]`, `[FULL]`, and quick theme switcher
- [X] T007 [US1] In `index.html` `<style>`, update dialogs (`#dlg`, `#wd`, `#dlg-set`) with neo-brutalist flat styling: solid 2px borders, 3px 3px 0px hard offset shadows, and ASCII bracketed buttons (`[SAVE]`, `[CLOSE]`, `[APPLY]`)

**Checkpoint**: User Story 1 (MVP) functional — entire UI renders with flat neo-brutalist aesthetics and top-right ASCII controls.

---

## Phase 4: User Story 2 - Lock vs Unlock Modes & Widget Hover Micro-Controls (Priority: P1)

**Goal**: Explicit lock state disabling interactions, and unlocked state exposing widget hover micro-controls (`[RESET]`, `[SYNC]`, `[+]`, `[-]`, `[EDIT]`, `[DEL]`).

**Independent Test**: Scenario 2 in [quickstart.md](quickstart.md) (toggle `[LOCK]`/`[UNLOCK]`, test countdown `[RESET]`, test `[+]`/`[-]` scale adjustments, test `[SYNC]`).

- [X] T008 [US2] In `index.html`, implement `toggleLock()` function and wire it to the `[LOCK]` / `[UNLOCK]` toolbar button and keyboard shortcut `l`
- [X] T009 [US2] In `index.html` `<style>`, style the locked mode: when `settings.locked` is true, disable drag/resize pointer interactions, hide resize handles, and suppress hover controls
- [X] T010 [US2] In `index.html`, implement widget hover action ribbon markup and injection in `build()` for unlocked mode: `[RESET]`, `[SYNC]`, `[-]`, `[+]`, `[EDIT]`, `[DEL]` per `specs/003-neobrutalist-canvas-controls/contracts/ascii-ui.md`
- [X] T011 [US2] In `index.html`, implement event handlers for widget hover micro-controls: `[RESET]` re-arms countdown target to `now() + duration`, `[SYNC]` invokes `sync()`, `[+]` and `[-]` increment/decrement widget `scale` by 0.1, `[EDIT]` opens widget dialog, and `[DEL]` removes widget

**Checkpoint**: User Story 2 functional — widgets can be locked for display or unlocked for hover micro-controls and direct manipulation.

---

## Phase 5: User Story 3 - Centering & Layout Alignment Suite (Priority: P2)

**Goal**: One-click alignment tools in the edit toolbar to center horizontally, vertically, or both, and align to edges.

**Independent Test**: Scenario 3 in [quickstart.md](quickstart.md) (select widget, click `[C-X]`, `[C-Y]`, `[CENTER]`, verify exact coordinate centering).

- [X] T012 [US3] In `index.html`, implement alignment functions (`centerX`, `centerY`, `centerBoth`, `alignTop`, `alignBottom`, `alignLeft`, `alignRight`) that operate on the active widget per `specs/003-neobrutalist-canvas-controls/contracts/alignment-grid.md`
- [X] T013 [US3] In `index.html`, add the alignment action buttons (`[C-X]`, `[C-Y]`, `[CENTER]`, `[TOP]`, `[BOT]`, `[LFT]`, `[RGT]`) to the edit toolbar section in `#bar`, wiring click handlers to the alignment functions
- [X] T014 [US3] In `index.html`, track the active widget (`activeWidgetId`) on widget click/focus and keyboard navigation to ensure alignment actions target the user's selected widget

**Checkpoint**: User Story 3 functional — widgets snap to horizontal, vertical, and viewport edge alignments in one click.

---

## Phase 6: User Story 4 - Magnetic Snap-to-Grid Alignment (Priority: P2)

**Goal**: Toggleable magnetic grid snapping that constrains drag and resize operations to 5% increments.

**Independent Test**: Scenario 4 in [quickstart.md](quickstart.md) (toggle `[SNAP: ON]`, drag/resize widget, verify 5% quantization; toggle `[SNAP: OFF]`, verify smooth fractional movement).

- [X] T015 [US4] In `index.html`, implement `toggleSnap()` function and wire it to the `[SNAP: ON]` / `[SNAP: OFF]` toolbar button
- [X] T016 [US4] In `index.html`, update pointerdown/pointermove drag and resize handlers to quantize coordinates (`x`, `y`, `w`, `h`) to 5% grid multiples when `settings.snap` is true per `specs/003-neobrutalist-canvas-controls/contracts/alignment-grid.md`

**Checkpoint**: User Story 4 functional — magnetic grid snapping ensures modular 5% layout positioning.

---

## Phase 7: User Story 5 - Auto-Matching Frame, Grain Dithering Texture & Custom Fonts (Priority: P3)

**Goal**: Tightly wrapped content frames and custom font configuration (system, brutal mono, serif, custom name).

**Independent Test**: Scenario 5 in [quickstart.md](quickstart.md) (open Settings, select/enter custom font, save, verify typography updates across canvas).

- [X] T017 [US5] In `index.html` `<style>`, update widget card styling so borders and frames auto-hug internal content (`fit-content` / tight container box) with 2px solid border and hard shadow
- [X] T018 [US5] In `index.html`, add Font Family selection controls (Monospace, System Sans, Serif, Custom) in the Settings dialog (`#dlg-set`), saving to `settings.font` and dynamically updating `--font-family`

**Checkpoint**: User Story 5 functional — auto-fitting content frames and custom typography active.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Validation, edge cases, and end-to-end verification

- [X] T019 In `index.html`, perform code cleanup, verify keyboard shortcuts (`l`, `e`, `s`, `f`, `Escape`), and verify edge case handling
- [X] T020 Perform manual verification of all 5 scenarios in `specs/003-neobrutalist-canvas-controls/quickstart.md` and confirm adherence to [constitution.md](/.specify/memory/constitution.md)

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
Phase 3: US1 (Brutalist)Phase 4: US2 (Lock/Hover)Phase 5: US3 (Alignment)
    │                       │                       │
    └───────────────────────┼───────────────────────┘
                            ▼
                    Phase 6: US4 (Magnetic Grid)
                            ▼
                    Phase 7: US5 (Frames & Fonts)
                            ▼
                    Phase 8: Polish & Verification
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 (Setup) and Phase 2 (Foundational).
2. Complete Phase 3 (User Story 1: Neo-brutalist styling & top-right ASCII controls).
3. **Validate MVP**: Test top-right ASCII controls and neo-brutalist aesthetic per Scenario 1 in `quickstart.md`.

### Incremental Delivery

1. Phase 1 + 2: Foundational state ready.
2. Phase 3: Deliver Neo-Brutalist Aesthetic & ASCII Toolbar (MVP).
3. Phase 4: Deliver Lock/Unlock Mode & Widget Hover Micro-Controls.
4. Phase 5: Deliver Centering & Alignment Suite.
5. Phase 6: Deliver Magnetic Snap-to-Grid.
6. Phase 7: Deliver Auto-Matching Frames & Custom Fonts.
7. Phase 8: Final validation against `quickstart.md`.
