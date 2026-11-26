# Tasks: Sharp Precision Typography & Grid Refinements

**Branch**: `005-sharp-precision-typography`  
**Input**: Design documents from `specs/005-sharp-precision-typography/`  
**Constitution Notice**: Per project constitution Principle IV (No Waste), automated test tasks and test files are excluded; verification is performed directly by running the program per [quickstart.md](quickstart.md).

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify baseline application state and prepare implementation environment.

- [x] T001 Verify baseline application functionality and state loading in [index.html](/index.html) per [quickstart.md](/specs/005-sharp-precision-typography/quickstart.md)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core data model, schema normalization, and WebMCP definitions that MUST be complete before user story UI implementation.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T002 Update `TYPES` defaults and `ENUM` definitions in [index.html](/index.html) to include `fontSize` (default `72` for clock, `64` for countdown, `24` for text, `320` for image), `showTz: false`, and `date: 'MM-dd ddd'` per [data-model.md](/specs/005-sharp-precision-typography/data-model.md)
- [x] T003 Update state normalization and legacy migration in `normalize()` in [index.html](/index.html) converting legacy `scale` (`0.2` to `5.0`) to `fontSize` (`Math.round(scale * base)`), legacy date keywords (`'long'`, `'medium'`, `'short'`, `'full'`) to pattern equivalents, and defaulting `showTz` to `false` per [data-model.md](/specs/005-sharp-precision-typography/data-model.md)
- [x] T004 Update WebMCP tool registrations in `registerTools()` in [index.html](/index.html) to support `fontSize`, `showTz`, and pattern-based `date` parameters per [contracts/webmcp-tools.md](/specs/005-sharp-precision-typography/contracts/webmcp-tools.md)

**Checkpoint**: Foundation ready — state normalization and core schema updated without breaking existing storage.

---

## Phase 3: User Story 1 - Sharp Rectilinear Geometry with Zero Rounded Corners (Priority: P1) 🎯 MVP

**Goal**: Implement razor-sharp 90-degree right angles (`border-radius: 0px`) across all visual boundaries, containers, widgets, toolbar, buttons, inputs, dialogs, toasts, and resize handles.

**Independent Test**: Load application in browser; inspect `.w`, `.w.w-image`, `.w-ctrls`, `#bar`, `button`, `select`, `#toast`, `dialog`, and form inputs; verify 100% of elements exhibit `border-radius: 0px` per [quickstart.md](/specs/005-sharp-precision-typography/quickstart.md#scenario-1-sharp-rectilinear-visual-inspection-zero-rounded-corners).

### Implementation for User Story 1

- [x] T005 [US1] Enforce `border-radius: 0px` across all UI container rules (`.w`, `.w.w-image`, `.w-ctrls`, `.w-ctrls button`, `.w .h`, `#bar`, `button,select`, `#toast`, `dialog`, `textarea`, `:is(#wd-f,#set-f) :is(input,select,textarea)`, `dialog button`) in [index.html](/index.html) per [contracts/ui-contracts.md](/specs/005-sharp-precision-typography/contracts/ui-contracts.md#1-rectilinear-geometry--border-radius-contract)
- [x] T006 [US1] Update SVG icon definitions in `ICONS` in [index.html](/index.html) to remove rounded corner attributes (`rx="0"`, `ry="0"`) on lock, image, alignment, and export icons
- [x] T007 [US1] Verify selection halos, active focus outlines, and drag-over boundaries in [index.html](/index.html) maintain sharp 90-degree right angles with zero curvature

**Checkpoint**: User Story 1 complete. Canvas and all UI components adhere to authentic rectilinear Swiss geometry.

---

## Phase 4: User Story 2 - Standard CSS Font Sizes for Widgets & Typography (Priority: P1)

**Goal**: Store, compute, and render widget dimensions using explicit CSS pixel values (`fontSize: number` representing `px`) replacing abstract scale multipliers (`--s`), with standard step increments for interactive controls.

**Independent Test**: Open widget editor for clock or text; verify font size is displayed in pixels; change value and confirm computed DOM `font-size` matches; use `+`/`-` or `Shift+Arrow` to step by 4px per [quickstart.md](/specs/005-sharp-precision-typography/quickstart.md#scenario-2-standard-css-font-size-controls--inspector-verification).

### Implementation for User Story 2

- [x] T008 [US2] Update CSS typography rules in [index.html](/index.html) replacing `--s` calculations with `--font-size` variable on `.w`, setting `.t` and `.p` to `var(--font-size)`, `.d` and `.l` to proportional `em` sizes (`max(11px, 0.22em)`), and `.w img` width to `var(--font-size)` per [contracts/ui-contracts.md](/specs/005-sharp-precision-typography/contracts/ui-contracts.md#2-typographic-scale--standard-css-sizing-contract)
- [x] T009 [US2] Update widget rendering logic in `render()` in [index.html](/index.html) to set `--font-size: ${w.fontSize}px` on each widget root element instead of `--s`
- [x] T010 [US2] Update widget scale buttons (`inc`, `dec`), resize handle drag calculations, and keyboard shortcuts (`Shift + ArrowUp/Down/Left/Right`) in [index.html](/index.html) to step `fontSize` by `4px` (or `16px` for image widgets), clamped between `10` and `240` (or `50` and `1200` for images)
- [x] T011 [US2] Update widget edit form in `openWidget()` and `FIELDS` in [index.html](/index.html) to replace `scale` with `fontSize`, labeled `'Font size (px)'` with `min: 10`, `max: 240`, `step: 4`

**Checkpoint**: User Story 2 complete. All widget sizing operates on standard CSS pixel values.

---

## Phase 5: User Story 3 - Tabular Numeral Stability Preventing AM/PM Layout Shift (Priority: P1)

**Goal**: Eliminate horizontal jitter and lateral displacement of the AM/PM suffix when seconds tick across non-monospace fonts (Modern Swiss Sans, Classic Serif) by enforcing OpenType tabular figures and DOM separation.

**Independent Test**: Configure a 12-hour clock with seconds enabled using Modern Swiss Sans; watch seconds transition from narrow digits (`11`) to wide digits (`08`); verify horizontal position of `AM`/`PM` exhibits 0px of jitter per [quickstart.md](/specs/005-sharp-precision-typography/quickstart.md#scenario-3-tabular-numeral-stability-on-second-ticks-ampm-jitter-elimination).

### Implementation for User Story 3

- [x] T012 [US3] Add `.t-digits` and `.t-ampm` CSS styles in [index.html](/index.html) with `font-variant-numeric: tabular-nums`, `font-feature-settings: "tnum" 1`, and inline baseline alignment per [contracts/ui-contracts.md](/specs/005-sharp-precision-typography/contracts/ui-contracts.md#3-tabular-numeral-stability-contract)
- [x] T013 [US3] Refactor clock time DOM generation and update handler in `build()` and `r.upd()` in [index.html](/index.html) using `Intl.DateTimeFormat.prototype.formatToParts()` to separate time numerals into `<span class="t-digits">` and meridiem suffix into `<span class="t-ampm">`
- [x] T014 [US3] Verify numeral advance width consistency and AM/PM positional stability across font switching (system, mono, serif) in [index.html](/index.html)

**Checkpoint**: User Story 3 complete. Numeral rendering is tabular and AM/PM suffix remains stationary during ticking.

---

## Phase 6: User Story 4 - Pattern-Based Date Formatting with Presets & Custom Patterns (Priority: P2)

**Goal**: Support pattern token date replacement (`YYYY`, `YY`, `MM`, `M`, `DD`, `dd`, `D`, `d`, `ddd`, `dddd`, `MMM`, `MMMM`) for both built-in presets and user-entered custom formats ("self sets").

**Independent Test**: Select preset `MM-dd ddd` or enter custom pattern `YYYY/MM/dd ddd` in clock widget settings; verify date output updates immediately with accurate localized tokens per [quickstart.md](/specs/005-sharp-precision-typography/quickstart.md#scenario-4-pattern-based-date-formatting-presets--custom-self-sets).

### Implementation for User Story 4

- [x] T015 [US4] Implement `formatDatePattern(ms, pattern, tz)` in [index.html](/index.html) replacing tokens (`YYYY`, `YY`, `MMMM`, `MMM`, `MM`, `M`, `dddd`, `ddd`, `DD`, `dd`, `D`, `d`) with cached localized components and graceful fallback to `'MM-dd ddd'` per [contracts/ui-contracts.md](/specs/005-sharp-precision-typography/contracts/ui-contracts.md#4-date-pattern-tokens-contract)
- [x] T016 [US4] Integrate `formatDatePattern()` into clock widget update loop `r.upd()` in [index.html](/index.html)
- [x] T017 [US4] Update widget edit form in `openWidget()` in [index.html](/index.html) to provide preset options (`MM-dd ddd`, `YYYY-MM-DD`, `MM/dd`, `ddd, MMM D`, `none`, `custom`) with a text input for custom date patterns
- [x] T018 [US4] Update settings modal in `openSettings()` and `set-f` submit handler in [index.html](/index.html) to support date pattern selection and persistence

**Checkpoint**: User Story 4 complete. Date formatting supports full tokenized presets and custom formats.

---

## Phase 7: User Story 5 - Opt-In Timezone Display with Multi-Timezone Selection (Priority: P2)

**Goal**: Remove default display of the local timezone city name ("Chicago"); show timezone label only when explicitly enabled (`showTz: true`) or when a custom label is provided.

**Independent Test**: Load default clock; confirm zero timezone labels render; open settings, enable "Show time zone", select `UTC` or `America/New_York`, and verify label renders accurately per [quickstart.md](/specs/005-sharp-precision-typography/quickstart.md#scenario-5-opt-in-timezone-display).

### Implementation for User Story 5

- [x] T019 [US5] Update clock widget label rendering in `build()` in [index.html](/index.html) so the `.l` element renders only if `w.label` is non-empty OR if `w.showTz` is `true`, eliminating the default fallback to `tz.split('/').pop()` per [contracts/ui-contracts.md](/specs/005-sharp-precision-typography/contracts/ui-contracts.md#5-timezone-display-contract)
- [x] T020 [US5] Add `showTz` checkbox field (`['showTz', 'check', 'Show time zone']`) and timezone picker in `FIELDS.clock` and `openWidget()` in [index.html](/index.html)
- [x] T021 [US5] Update JSON dialog schema and state reset defaults in [index.html](/index.html) ensuring default clock initializes with `showTz: false` and empty label

**Checkpoint**: User Story 5 complete. Default clock canvas is clean with zero unwanted timezone text.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Cleanup, dead code elimination, and end-to-end validation.

- [x] T022 Remove unused legacy `--s` CSS variables and dead multiplier code from [index.html](/index.html)
- [x] T023 Verify State JSON export and import in [index.html](/index.html) matches schema in [contracts/state-schema.json](/specs/005-sharp-precision-typography/contracts/state-schema.json)
- [x] T024 Execute complete manual verification of all 5 scenarios per [quickstart.md](/specs/005-sharp-precision-typography/quickstart.md)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — executes immediately.
- **Foundational (Phase 2)**: Depends on Setup — BLOCKS all user stories.
- **User Story 1 (Phase 3 - P1)**: Depends on Foundational completion.
- **User Story 2 (Phase 4 - P1)**: Depends on Foundational completion.
- **User Story 3 (Phase 5 - P1)**: Depends on Foundational completion.
- **User Story 4 (Phase 6 - P2)**: Depends on Foundational completion.
- **User Story 5 (Phase 7 - P2)**: Depends on Foundational completion.
- **Polish (Phase 8)**: Depends on all user stories being complete.

### User Story Dependencies

- **US1 (Sharp Corners)**: Independent; affects CSS styling across all components.
- **US2 (Standard CSS Font Sizes)**: Independent; operates on widget sizing properties.
- **US3 (Tabular Numerals & AM/PM)**: Independent; refactors clock numeral DOM rendering.
- **US4 (Date Pattern Formatting)**: Independent; adds pure JS date formatter and UI bindings.
- **US5 (Opt-In Timezone)**: Independent; conditions `.l` label rendering and adds checkbox.

---

## Parallel Execution Opportunities

- Tasks T005, T008, T012 modify distinct CSS sections in [index.html](/index.html) and can be authored together.
- Tasks T015 (date formatter) and T019 (timezone display condition) are independent functional additions in [index.html](/index.html).
- Once Phase 2 is complete, User Stories 1, 2, 3, 4, and 5 can be implemented sequentially or in logical blocks.

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001)
2. Complete Phase 2: Foundational (T002 - T004)
3. Complete Phase 3: User Story 1 (T005 - T007)
4. **STOP and VALIDATE**: Verify all border radii are 0px per [quickstart.md](/specs/005-sharp-precision-typography/quickstart.md#scenario-1-sharp-rectilinear-visual-inspection-zero-rounded-corners) (MVP delivered!).

### Incremental Delivery

1. Deliver US1 (Sharp Rectilinear Geometry) → Test independently.
2. Deliver US2 (Standard CSS Font Sizes) → Test sizing controls and inspector values.
3. Deliver US3 (Tabular Numeral Stability) → Verify zero AM/PM jitter on second transitions.
4. Deliver US4 (Pattern-Based Date Formatting) → Test presets and custom date tokens.
5. Deliver US5 (Opt-In Timezone Display) → Verify absent default city label and opt-in selection.
6. Deliver Polish (Cleanup & State Schema verification).
