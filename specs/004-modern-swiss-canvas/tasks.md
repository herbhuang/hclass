# Tasks: Modern Swiss Canvas & Content-Adaptive Widgets

**Input**: Design documents from `/specs/004-modern-swiss-canvas/`
**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/](contracts/)
**Tests**: None (Constitution IV: No Waste). Correctness is verified manually via [quickstart.md](quickstart.md).
**Organization**: Grouped by user story. All changes are contained within `index.html`.

## Format: `- [ ] [TaskID] [P?] [Story?] Description with file path`

- **[Story]**: `[US1]`–`[US4]` mapping to user stories in [spec.md](spec.md)
- Target file path `index.html` is explicitly stated in every task description

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Baseline preparation and state inspection

- [X] T001 In `index.html`, inspect baseline markup, styles, and script sections for feature 004 Modern Swiss canvas integration

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Modern Swiss theme definitions, noise shader removal, and toast foundation

**⚠️ CRITICAL**: Must complete before user story implementations begin

- [X] T002 In `index.html`, update THEMES map with modern Swiss palettes (swiss-dark, swiss-light, slate, sand) and update `normalize()` to default theme to 'swiss-dark' and font to 'system' per `specs/004-modern-swiss-canvas/contracts/state.md`
- [X] T003 In `index.html`, remove the SVG noise filter markup (`#dither`, `#dither-grain`) and remove its corresponding CSS styles per `specs/004-modern-swiss-canvas/research.md`
- [X] T004 In `index.html`, implement the ephemeral toast notification system (`#toast` container and `toast()` function) and completely remove the persistent bottom-left status bar (`#note`) per `specs/004-modern-swiss-canvas/contracts/swiss-ui.md`

**Checkpoint**: Foundation ready — Swiss themes and typography active, noise filter removed, toast feedback available.

---

## Phase 3: User Story 1 - Content-Adaptive Widget Frames & Dynamic Sizing (Priority: P1) 🎯 MVP

**Goal**: Widget outlines tightly hug enclosed content (text, image, clock, countdown) with zero empty letterbox space, while scaling and alignment function smoothly.

**Independent Test**: Scenario 1 in [quickstart.md](quickstart.md) (create text widget, verify tight sentence wrapping; drop square image, verify 1:1 tight frame; scale clock, verify synchronized numeral and frame scaling).

- [X] T005 [US1] In `index.html` `<style>`, refactor `.w` widget container styles to use intrinsic sizing (`width: fit-content; height: fit-content;`) with Swiss-styled padding, removing fixed percentage dimensions per `specs/004-modern-swiss-canvas/contracts/content-fit-layout.md`
- [X] T006 [US1] In `index.html`, update text widget rendering in `build()` and `<style>` so text boxes hug single-line or multi-line content tightly without premature line-wrapping or empty margins
- [X] T007 [US1] In `index.html`, update image widget rendering in `build()` and canvas drop handler so image containers conform to natural image aspect ratios without letterboxing per `specs/004-modern-swiss-canvas/contracts/content-fit-layout.md`
- [X] T008 [US1] In `index.html`, update clock and countdown typography (`.t`, `.d`, `.l`) and scaling logic in `build()` and `place()` so frames wrap numerals and labels snugly across all scale adjustments
- [X] T009 [US1] In `index.html`, update alignment calculations (`cx`, `cy`, `center`, edge aligns) and drag boundaries in `place()` and `alignActive()` to compute offsets dynamically using `getBoundingClientRect()` percentages per `specs/004-modern-swiss-canvas/contracts/content-fit-layout.md`

**Checkpoint**: User Story 1 (MVP) functional — all widget boundaries tightly match their content with zero letterboxing.

---

## Phase 4: User Story 2 - Modern Swiss Visual Aesthetic & Responsive Micro-Animations (Priority: P1)

**Goal**: Refined Swiss aesthetic with hairline borders, soft elevations, clear typography, and responsive micro-animations (150ms–250ms).

**Independent Test**: Scenario 2 in [quickstart.md](quickstart.md) (observe clean calm canvas, hairline borders, soft shadows, fluid hover transitions, and Swiss theme switcher).

- [X] T010 [US2] In `index.html` `<style>`, rewrite global theme variables (`--bg`, `--surface`, `--fg`, `--muted`, `--border`, `--accent`) and apply subtle hairline borders and soft shadow elevations across canvas elements and dialogs per `specs/004-modern-swiss-canvas/contracts/swiss-ui.md`
- [X] T011 [US2] In `index.html` `<style>`, add responsive micro-animations and transitions (150ms-250ms cubic-bezier eases) for buttons, widgets, dialogs, and hover states per `specs/004-modern-swiss-canvas/research.md`
- [X] T012 [US2] In `index.html`, update dialog styles (`#dlg`, `#wd`, `#dlg-set`) with clean Modern Swiss typography, refined inputs, and balanced form spacing

**Checkpoint**: User Story 2 functional — UI exhibits a modern Swiss visual design language with smooth micro-animations.

---

## Phase 5: User Story 3 - Auto-Hiding Toolbar & Vector Iconography (Priority: P2)

**Goal**: Top-right toolbar auto-hides after 3s idle and reveals on proximity, using clean vector SVG icons instead of bracketed ASCII text.

**Independent Test**: Scenario 3 in [quickstart.md](quickstart.md) (leave mouse idle for 3s, verify toolbar fades out; move near top edge, verify it reveals; verify 0% ASCII bracket buttons).

- [X] T013 [US3] In `index.html`, define reusable inline vector SVG icons (padlock, sliders, plus-badge, gear, expand, alignment bars, theme, font) to replace all bracketed ASCII labels per `specs/004-modern-swiss-canvas/contracts/swiss-ui.md`
- [X] T014 [US3] In `index.html`, update top-right toolbar (`#bar`) markup and widget hover control ribbons to render vector SVG icons with descriptive `title` and `aria-label` tooltips, eliminating all bracketed ASCII text
- [X] T015 [US3] In `index.html`, implement proximity and activity-based auto-hiding logic for `#bar` (3.0s idle timeout, reveal on `clientY < 80px` or hover or edit mode) per `specs/004-modern-swiss-canvas/contracts/swiss-ui.md`

**Checkpoint**: User Story 3 functional — ambient auto-hiding toolbar and crisp vector iconography.

---

## Phase 6: User Story 4 - Elimination of Bottom-Left Status Bar & Ephemeral Feedback (Priority: P2)

**Goal**: Complete removal of legacy status box and migration of all user notifications to ephemeral floating toasts.

**Independent Test**: Scenario 4 in [quickstart.md](quickstart.md) (inspect bottom-left corner to confirm absence of status box; perform action and verify toast slides in and auto-dismisses).

- [X] T016 [US4] In `index.html`, replace all legacy `note()` and `$('st')` invocations with `toast()` calls across storage, theme cycling, sync, alignment, and drag-and-drop handlers per `specs/004-modern-swiss-canvas/contracts/swiss-ui.md`
- [X] T017 [US4] In `index.html` `<style>`, style the `#toast` container with a modern floating pill design (centered bottom, subtle glass blur, smooth slide-up and fade-out animation)

**Checkpoint**: User Story 4 functional — bottom-left corner completely clear; all notifications are ephemeral.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Verification and final cleanup

- [X] T018 In `index.html`, verify backward compatibility for legacy themes and local storage state persistence
- [X] T019 Execute manual browser verification against all scenarios in `specs/004-modern-swiss-canvas/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Can start immediately.
- **Foundational (Phase 2)**: Depends on Setup (Phase 1) — BLOCKS all user stories.
- **User Story 1 (Phase 3 - P1)**: Depends on Foundational completion. Delivers MVP layout framing.
- **User Story 2 (Phase 4 - P1)**: Depends on Foundational completion. Delivers Swiss styling and micro-animations.
- **User Story 3 (Phase 5 - P2)**: Depends on User Story 2 styling completion.
- **User Story 4 (Phase 6 - P2)**: Depends on Foundational toast infrastructure (T004).
- **Polish (Phase 7)**: Depends on all user story implementations being completed.

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Phase 1: Setup (`T001`)
2. Complete Phase 2: Foundational (`T002`–`T004`)
3. Complete Phase 3: User Story 1 (`T005`–`T009`)
4. **Validate**: Check Scenario 1 in [quickstart.md](quickstart.md) — verify tight widget outlines for text, image, and clock.

### Incremental Delivery
1. Add User Story 2 (`T010`–`T012`): Swiss aesthetic and responsive micro-animations.
2. Add User Story 3 (`T013`–`T015`): Auto-hiding toolbar and vector SVG iconography.
3. Add User Story 4 (`T016`–`T017`): Ephemeral toast notifications and clear bottom-left area.
4. Execute Polish & Verification (`T018`–`T019`).
