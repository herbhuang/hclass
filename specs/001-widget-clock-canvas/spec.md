# Feature Specification: Widget Clock Canvas

**Feature Branch**: `001-widget-clock-canvas`

**Created**: 2026-10-06

**Status**: Draft

**Input**: User description: "I need a signle file ( or a very limited number of files) hostable, single page, minial, high performance, accessible, webpage that 1. show a full screen clock of local time. 1a. allow set up, format, date, sync with time server, etc 1b. auto detect timezone and time 2. make everything like a component or canvas: I want to work like a widget where I can add additional widget to the canvas. for example a. count down b. a picture c. text box d. other time or clock etc. 3. can export(using json to contorl all settings) setting and save setting using local browser 4. enable and allow WebMCP"

## Clarifications

### Session 2026-10-06

- Q: Where should the clock check the correct time when time sync is turned on? → A: The
  hosting server by default, plus an optional custom time-service address.
- Q: Should changes an AI agent makes through WebMCP happen immediately, or wait for approval?
  → A: A setting selects agent access: off, read-only, or full (default full); allowed actions
  run immediately.
- Q: How should a picture uploaded from your device be stored? → A: Not stored; image widgets
  use web links only, and only the link is saved.
- Q: How should settings and widget options be edited on the page? → A: Dedicated controls for
  common actions (add/remove widget, edit mode, full screen, export, import, reset) plus drag to
  move/resize; all other options via the in-page JSON editor.
- Q: Can widget options be edited without JSON? → A: Yes; a per-widget form (added after
  first build). Global settings stay JSON-only.

## User Scenarios & Testing *(mandatory)*

Verification is manual, by opening the page (per constitution, no automated tests).

### User Story 1 - Full-screen local clock (Priority: P1)

A user opens the page and immediately sees a large, full-screen clock showing their local time
in their detected time zone, with no setup.

**Why this priority**: This is the core product; everything else builds on it.

**Independent Test**: Open the page on a fresh browser; correct local time and date appear and
tick every second.

**Acceptance Scenarios**:

1. **Given** a first visit, **When** the page loads, **Then** the clock shows the device's local
   time and detected time zone filling the screen.
2. **Given** the clock is shown, **When** the user toggles full screen, **Then** the clock fills
   the display with no browser chrome.
3. **Given** the JSON editor, **When** the user changes 12/24-hour, seconds visibility, date
   visibility, or date format and applies, **Then** the display updates immediately.
4. **Given** time-server sync is enabled, **When** sync succeeds, **Then** the displayed time is
   corrected by the measured offset and the last sync result is visible in settings.

---

### User Story 2 - Widget canvas (Priority: P2)

The user switches to edit mode and adds, moves, resizes, configures, and removes widgets:
clock (any time zone), countdown, image, and text.

**Why this priority**: Turns a single clock into a personal dashboard, the main differentiator.

**Independent Test**: In edit mode, add one of each widget type, arrange them, leave edit mode;
all render and update correctly.

**Acceptance Scenarios**:

1. **Given** edit mode, **When** the user adds a widget, **Then** it appears on the canvas with
   sensible defaults, can be moved and resized by dragging, deleted by a control, and configured
   in the JSON editor.
2. **Given** a countdown widget with a target time, **When** the target is reached, **Then** it
   shows zero and a visible "done" state.
3. **Given** a clock widget set to another time zone, **When** displayed, **Then** it shows that
   zone's time and label.
4. **Given** edit mode is off, **When** viewing, **Then** no editing controls are visible.

---

### User Story 3 - Save, export, import (Priority: P3)

All settings and layout persist across reloads and can be exported to and imported from a single
JSON document.

**Why this priority**: Prevents loss of work and enables sharing or backup.

**Independent Test**: Configure the canvas, reload — unchanged. Export JSON, reset, import —
layout restored exactly.

**Acceptance Scenarios**:

1. **Given** any change, **When** the page reloads, **Then** the same state is restored.
2. **Given** an export, **When** that JSON is imported in another browser, **Then** the same
   canvas appears.
3. **Given** invalid JSON, **When** imported, **Then** an error is shown and current state is
   unchanged.
4. **Given** the user edits JSON directly in the page, **When** applied, **Then** the canvas
   reflects it.

---

### User Story 4 - AI agent control via WebMCP (Priority: P4)

An AI agent in a WebMCP-capable browser discovers the page's tools and can read state, add,
update, and remove widgets, and change settings.

**Why this priority**: Requested integration; depends on stories 1–3 being in place.

**Independent Test**: In a WebMCP-capable browser, an agent lists the tools and adds a countdown
widget; it appears on the canvas.

**Acceptance Scenarios**:

1. **Given** a WebMCP-capable browser, **When** the page loads, **Then** its tools are
   registered and discoverable.
2. **Given** an agent call to add a widget, **When** executed, **Then** the widget appears and is
   persisted like a user change.
3. **Given** a browser without WebMCP, **When** the page loads, **Then** everything else works
   normally with no errors.
4. **Given** agent access is read-only, **When** an agent calls a changing tool, **Then** the call
   is refused with a clear message and state is unchanged.
5. **Given** agent access is off, **When** the page loads, **Then** no tools are registered.

### Edge Cases

- Page opened from a local file (no hosting server): default sync is unavailable; sync uses
  the custom address if set, otherwise device time.
- Time server unreachable or slow: keep device time, show sync failure, retry later.
- Device sleeps or tab is hidden: time is correct immediately on return.
- Daylight saving transition: clocks and countdowns stay correct.
- Image link broken or offline: widget shows a placeholder with the link's alt text.
- Browser storage unavailable (private mode): page works; user is told settings won't persist.
- Imported JSON from an older or newer format version: unknown fields ignored, missing fields
  defaulted.
- Widgets dragged off-screen or screen resized: widgets stay reachable.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The page MUST be deliverable as a single file (at most a few files) servable from
  any static host or opened locally, with no build step and no server logic.
- **FR-002**: On first load the system MUST auto-detect the device time zone and display a
  full-screen local clock.
- **FR-003**: Users MUST be able to configure (via the JSON editor) clock format: 12/24-hour, seconds on/off, date
  on/off, date format, time zone override, font size, and colors.
- **FR-004**: Users MUST be able to enable time-server sync with a configurable interval. The
  default source is the server hosting the page; users MAY set a custom time-service address
  instead. The system MUST apply the measured offset to all time displays and show last sync
  status.
- **FR-005**: The display MUST be a canvas of widgets; the default canvas contains one local
  clock widget.
- **FR-006**: Supported widget types: clock (any time zone), countdown (to a target date-time),
  image (by web link only), text (static text with size and color).
- **FR-007**: In edit mode, users MUST be able to add and delete widgets with dedicated controls
  and move/resize them by dragging (and by keyboard). Edit mode MUST be toggled by a visible
  control and a keyboard shortcut.
- **FR-007a**: Dedicated controls exist for: add widget, delete widget, edit widget, edit mode,
  full screen, export, import, reset. The edit-widget form (✎ button or Enter on a focused
  widget) covers each widget's type options and size, with a searchable time zone list and a
  date-time picker for countdowns. Global settings (sync, theme, agent access) are edited in the
  JSON editor.
- **FR-008**: Widget positions and sizes MUST be relative to the viewport so layouts adapt to
  any screen size.
- **FR-009**: All state (settings and widgets) MUST be represented by one JSON document that is
  the single source of truth.
- **FR-010**: The system MUST save state to browser local storage automatically on every change.
- **FR-011**: Users MUST be able to export state as a JSON file, import a JSON file, edit the
  JSON in-page, and reset to defaults.
- **FR-012**: Imported JSON MUST be validated; invalid input MUST NOT alter current state.
- **FR-013**: The system MUST register WebMCP tools when the browser supports it: get state, set
  state, add widget, update widget, remove widget, update settings.
- **FR-013a**: A setting MUST control agent access: off (no tools registered), read-only (only
  get state), or full (all tools). Default is full; allowed calls run without confirmation.
- **FR-014**: Agent changes MUST go through the same path as user changes (validated, rendered,
  persisted).
- **FR-015**: The page MUST be accessible: full keyboard operation of all controls, visible
  focus, screen-reader labels, sufficient contrast, and respect for reduced-motion preference.
- **FR-016**: Clock text MUST NOT be announced every second to screen readers.
- **FR-017**: The page MUST function offline after load, except time sync and remote images.
- **FR-018**: A browser full-screen toggle MUST be available.

### Key Entities

- **State**: the whole JSON document — format version, global settings, list of widgets.
- **Settings**: time zone, time-sync source/interval/enabled, theme (background, colors), agent
  access (off / read-only / full).
- **Widget**: id, type, position, size, and type-specific options (time zone and format for
  clock; target and label for countdown; link, alt text, and fit for image; content and style for text).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Correct local time is visible within 1 second of opening the page on a typical
  connection.
- **SC-002**: The total page payload is under 50 KB, excluding user images.
- **SC-003**: With sync enabled, displayed time is within 0.5 s of the hosting server, or within
  0.1 s of a custom time service that reports sub-second time.
- **SC-004**: A user can add and position a new widget in under 30 seconds.
- **SC-004a**: An invalid edit in the JSON editor shows an error naming the problem and leaves
  the canvas unchanged.
- **SC-005**: Export → reset → import restores an identical canvas 100% of the time.
- **SC-006**: Every control is reachable and operable by keyboard alone.
- **SC-007**: Idle page causes no visible CPU load; clock ticks never skip or stutter.

## Assumptions

- Target: modern evergreen desktop and mobile browsers.
- "Time server" means a web-reachable time source; raw NTP is not available to web pages.
- Single user per browser; no accounts, no cloud sync, no sharing beyond JSON files.
- Image data is never stored; only image links are saved and exported.
- WebMCP follows the current browser-native draft; where unsupported, the feature is silently
  absent.
- No external libraries or fonts are required.
- Analog clock face, alarms, sound, and multiple canvases/pages are out of scope for v1.
