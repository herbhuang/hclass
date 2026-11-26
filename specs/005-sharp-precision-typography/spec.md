# Feature Specification: Sharp Precision Typography & Grid Refinements

**Feature Branch**: `005-sharp-precision-typography`

**Created**: 2026-10-14

**Status**: Draft

**Input**: User description: "now it looks better. then, 1. font size, or widget size should be reflect the actual css font size. not self created ones. 2.use the MMddd kind of formatting for bother presest and self sets. 3. remove the time zone "chicago" by defaults, allow enable, and enable different 4. when non-mono font with second, it pushes PM aways. 5. do no use round corner"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Sharp Rectilinear Geometry with Zero Rounded Corners (Priority: P1)

Users see a clean, disciplined Swiss grid design with crisp 90-degree right angles across every visual element on the canvas. No rounded corners, pill shapes, or softened borders appear anywhere in the interface.

**Why this priority**: Directly implements the user's explicit aesthetic mandate ("do no use round corner"), establishing the visual foundation for authentic rectilinear Swiss typography and grid layout.

**Independent Test**: Load the application in any browser. Inspect the canvas elements, widget boundaries, toolbar, control buttons, dialog windows, form inputs, and notification toasts. Confirm all border radii are 0px with razor-sharp corners.

**Acceptance Scenarios**:

1. **Given** a widget on the canvas, **When** it renders in locked, unlocked, or active edit state, **Then** its outer border outline has sharp 90-degree right angles with zero border-radius.
2. **Given** the top-right toolbar, dialog modals, form input fields, and floating toast notifications, **When** they are displayed, **Then** all containers and interior buttons display sharp right-angled corners with no rounded edges.

---

### User Story 2 - Standard CSS Font Sizes for Widgets & Typography (Priority: P1)

Users configure and adjust widget text sizes using standard, recognizable CSS font size values (explicit pixel dimensions or standard typographic scale values) instead of proprietary arbitrary scale factors (e.g. `0.2` to `5.0`). The size applied in the stylesheet directly mirrors standard CSS font sizing.

**Why this priority**: Eliminates confusing custom multipliers and gives users direct, predictable control over typographic scale using standard CSS font size concepts.

**Independent Test**: Open the widget configuration dialog for a clock or text widget. Observe that font size is represented in explicit standard CSS pixels (e.g., `48px`, `64px`, `72px`, `96px`). Change the value, and confirm the computed CSS font-size in the DOM matches the specified value directly.

**Acceptance Scenarios**:

1. **Given** a clock or text widget, **When** the user inspects or edits its size, **Then** the size is presented as an explicit CSS font size (in pixels) rather than an arbitrary multiplier.
2. **Given** the widget scaling controls (`+` / `-` buttons or keyboard shortcuts), **When** triggered, **Then** the font size steps through standard CSS pixel increments (e.g. stepping by 4px or 8px) and updates the computed CSS `font-size` directly.
3. **Given** an image widget, **When** its size is adjusted, **Then** its dimensions reflect standard CSS sizing (e.g., max-width/max-height in pixels or viewport percentages) rather than an abstract multiplier.

---

### User Story 3 - Tabular Numeral Stability Preventing AM/PM Layout Shift (Priority: P1)

When using non-monospace fonts (such as Modern Swiss Sans or Classic Serif) with seconds enabled, the time display maintains fixed-width tabular figures for all changing digits. As seconds tick from `00` to `59`, the numerals change without varying their width, completely eliminating horizontal jitter and keeping adjacent suffixes (such as `AM` or `PM`) rock-solid in place.

**Why this priority**: Solves a critical visual distraction where proportional digit variations push the `PM`/`AM` indicator back and forth every second.

**Independent Test**: Select a non-monospace font (Modern Swiss Sans) on a 12-hour clock with seconds enabled. Watch the seconds tick across different digits (e.g. from `11` to `08`). Confirm that the `AM`/`PM` label remains stationary without horizontal jitter.

**Acceptance Scenarios**:

1. **Given** a clock widget with seconds visible and a proportional (non-monospace) font, **When** the seconds tick across varying numeral widths (such as narrow `1` and wide `8` or `0`), **Then** each digit position maintains equal, fixed tabular spacing.
2. **Given** a 12-hour clock displaying `AM` or `PM`, **When** the time updates every second, **Then** the horizontal position of the `AM`/`PM` designation does not shift, jitter, or get pushed away.

---

### User Story 4 - Pattern-Based Date Formatting with Presets & Custom Patterns (Priority: P2)

Users can format dates using flexible pattern tokens (such as `MM-dd ddd`, `YYYY-MM-DD`, `MM/dd`, `ddd, MMM D`) for both built-in presets and user-entered custom formats ("self sets"), replacing rigid predefined format options.

**Why this priority**: Provides the requested date representation flexibility while making both common standard formats and tailored personal preferences easily accessible.

**Independent Test**: Open widget settings for a clock. Select a preset pattern such as `MM-dd ddd` or enter a custom pattern string like `YYYY/MM/dd ddd`. Verify the rendered date updates immediately to reflect the pattern accurately (e.g., `10-14 Wed`).

**Acceptance Scenarios**:

1. **Given** a clock widget with date display enabled, **When** the user selects a preset, **Then** the options include standard tokenized patterns including `MM-dd ddd`, `YYYY-MM-DD`, `MM/dd`, `ddd, MMM D`, and `none`.
2. **Given** a user wishing to define a custom format, **When** they enter a custom pattern string into the date format field, **Then** the clock formats the date accordingly using standard tokens (`YYYY`, `YY`, `MM`, `M`, `DD`, `dd`, `D`, `d`, `ddd`, `dddd`, `MMM`, `MMMM`).
3. **Given** an invalid or empty pattern, **When** evaluated, **Then** it gracefully falls back to a clean default pattern without error or broken text.

---

### User Story 5 - Opt-In Timezone Display with Multi-Timezone Selection (Priority: P2)

Clock widgets no longer display the local timezone city name (e.g. "Chicago") by default. Clocks show only the time and optional date unless the user explicitly enables timezone display and chooses their desired timezone or custom label.

**Why this priority**: Cleans up extraneous default clutter on the canvas while preserving full capability to display any chosen timezone when needed.

**Independent Test**: Add a new clock widget to the canvas or view the default clock. Confirm that no timezone label (such as "Chicago") is shown below the time. Open the widget settings, enable timezone display, select a different timezone (e.g. `UTC` or `America/New_York`), and verify the label is now displayed.

**Acceptance Scenarios**:

1. **Given** a default clock or newly added clock widget, **When** rendered, **Then** no timezone city name is shown beneath the numerals unless explicitly configured.
2. **Given** a clock widget, **When** the user opens its settings, **Then** they can explicitly enable timezone display and select any supported IANA timezone or set a custom label.
3. **Given** a clock with an explicitly configured custom timezone, **When** rendered, **Then** it calculates and displays the time according to that timezone accurately.

---

### Edge Cases

- **Extreme CSS Font Sizes**: What happens when a user sets an unusually small (e.g., `8px`) or large (e.g., `240px`) font size?
  - The layout must clamp values to reasonable view boundaries (min `10px`, max `200px`) and wrap within the viewport safely without clipping or layout breakage.
- **Malformed Custom Date Pattern**: What happens when a user enters unrecognized or arbitrary punctuation in the custom date pattern?
  - Literal characters (hyphens, slashes, spaces, colons) are preserved verbatim, recognized tokens are substituted with date values, and invalid expressions fall back safely to standard date output.
- **Font Without Tabular Numeral Support**: What happens if a user selects a custom web font or fallback font that lacks native OpenType tabular figures?
  - The styling must enforce digit spacing via CSS `font-variant-numeric: tabular-nums`, `font-feature-settings: "tnum" 1`, and layout containment so numerals remain visually isolated from the AM/PM designation.
- **Zero Border-Radius with Focus & Hover Rings**: How do active focus outlines and selection rings render with zero border radius?
  - Focus outlines and hover halos must maintain sharp 90-degree right angles matching the rectangular boundary precisely.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST render all canvas widgets, containers, buttons, controls, dialogs, form inputs, and notifications with sharp right-angled corners (`border-radius: 0px`).
- **FR-002**: Widget typographic size MUST be stored and computed using standard CSS font sizes in pixels (`fontSize`), replacing arbitrary multiplier scales (`--s`).
- **FR-003**: The widget editor MUST present typographic sizing as standard CSS pixel values with intuitive numeric input and standard step increments.
- **FR-004**: Widget increment and decrement controls (`+`, `-`, and keyboard arrow shortcuts) MUST step font sizes in standard CSS pixel increments (e.g., 4px or 8px).
- **FR-005**: Clock time displays MUST enforce fixed-width tabular figures (`tabular-nums` / `"tnum" 1`) across all font families (including Swiss Sans and Classic Serif) to prevent horizontal shifting of digits and adjacent AM/PM suffixes during second transitions.
- **FR-006**: Date formatting MUST support pattern token replacement (supporting tokens `YYYY`, `YY`, `MM`, `M`, `DD`, `dd`, `D`, `d`, `ddd`, `dddd`, `MMM`, `MMMM`) for both built-in presets and custom user-provided pattern strings.
- **FR-007**: Date presets MUST include common patterns including `MM-dd ddd`, `YYYY-MM-DD`, `MM/dd`, and `ddd, MMM D`, alongside a `none` option.
- **FR-008**: Clock widgets MUST NOT display a timezone name (e.g. "Chicago") by default.
- **FR-009**: Clock widgets MUST allow users to explicitly opt into displaying timezone information and select any valid timezone from standard options or provide a custom label.
- **FR-010**: All changes MUST remain 100% self-contained in `index.html` with zero external library dependencies, complying with the project constitution.

### Key Entities

- **Widget (Clock)**:
  - `fontSize`: Standard CSS font size in pixels (e.g., `72` representing `72px`).
  - `dateFormat`: Pattern string (preset token or custom pattern, e.g. `'MM-dd ddd'`).
  - `showTz`: Boolean indicating whether timezone information is displayed (defaults to `false`).
  - `tz`: IANA timezone string (empty string = local timezone).
  - `label`: Optional custom label string.
- **Widget (Text / Countdown)**:
  - `fontSize`: Standard CSS font size in pixels (e.g., `24` representing `24px`).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of visible interface boundaries (widgets, toolbar, buttons, inputs, dialogs, toasts) exhibit sharp 90-degree right angles with zero border-radius.
- **SC-002**: When seconds tick on a 12-hour clock using a proportional font, the horizontal position of the AM/PM designation exhibits 0px of jitter or lateral shift.
- **SC-003**: The default clock displays zero timezone labels (e.g. "Chicago" is absent by default).
- **SC-004**: Users can specify both preset and custom date formats using pattern tokens (e.g., `MM-dd ddd`), with formatted output rendering in under 1ms per tick.
- **SC-005**: All widget font sizes reflect standard CSS pixel values directly visible in computed styles.

## Assumptions

- Users prefer standard CSS pixel sizes (`px`) for explicit, predictable visual scaling across different display densities.
- Standard date pattern tokens (`MM`, `dd`, `ddd`, `YYYY`) match common formatting conventions across modern platforms and are immediately intuitive.
- Existing persisted user states will be automatically migrated to convert legacy `--s` scale values into standard CSS pixel sizes and legacy date formats into token pattern equivalents.
