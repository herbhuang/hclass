# Feature Specification: Refine Canvas UX & Theming

**Feature Branch**: `002-refine-canvas-ux`

**Created**: 2026-10-07

**Status**: Draft

**Input**: User description: "improve the UI/UX. add more details to make it look finer and more elegant. allow drag in any image or paste any text as a canvas. simplify set up. prepare several theme / preset of color pattelee. improve accessibility."

## User Scenarios & Testing *(mandatory)*

Verification is manual by interacting with the page in a web browser (per project constitution, no automated tests).

### User Story 1 - Preset Themes & Color Palettes (Priority: P1)

Users want to switch between curated, high-contrast, visually pleasing color palettes with a single click, without having to manually invent and enter hex color codes.

**Why this priority**: Immediate visual uplift and personal aesthetic choice are core to the requested elegant UX overhaul. Presets establish baseline contrast and styling harmony across the whole canvas.

**Independent Test**: Can be tested by opening the palette selector in the interface, choosing any preset theme (e.g., Midnight OLED, Warm Paper, Nord Slate, Cyber Amber, Pure Light, Rose Pine), and observing the entire canvas background, foreground text, and widget accents adapt harmoniously and persist across page reload.

**Acceptance Scenarios**:

1. **Given** a user viewing the canvas, **When** they open the theme selector and choose a preset theme (e.g., "Nord Slate"), **Then** the canvas background and foreground colors instantly change to match that theme's coordinated colors.
2. **Given** an active theme preset applied to the canvas, **When** the page is reloaded or closed and reopened, **Then** the chosen theme and its active colors are preserved.
3. **Given** a user who wants custom colors, **When** they manually customize canvas colors or a specific widget's color, **Then** custom color values remain supported alongside presets.

---

### User Story 2 - Direct Drag-and-Drop Image & Paste Text onto Canvas (Priority: P1)

Users want a frictionless way to add content to their canvas without navigating multi-step menus: dragging an image file or link directly onto the window drops an image widget, and pasting copied text directly spawns a formatted text widget.

**Why this priority**: Canvas applications feel fluid and modern when standard OS drag-and-drop and clipboard gestures work natively, transforming the experience from a static form to a living workspace.

**Independent Test**: Can be tested by dragging an image file from the desktop onto the browser window and seeing an image widget appear at the drop location; and by pressing Ctrl+V / Cmd+V with text on the clipboard and seeing a new text widget appear.

**Acceptance Scenarios**:

1. **Given** a user has an image file on their computer or an image URL from another browser tab, **When** they drag and drop it onto the canvas, **Then** a new image widget is created and positioned near the drop coordinates, displaying the dropped image.
2. **Given** a user has text copied to their system clipboard and the canvas has focus, **When** they trigger the paste command (Cmd+V / Ctrl+V), **Then** a new text widget is created displaying the pasted text.
3. **Given** an invalid or unsupported dropped file (e.g., non-image binary file), **When** dropped onto the canvas, **Then** the canvas gracefully rejects it with a non-intrusive status notification without crashing or corrupting existing widgets.

---

### User Story 3 - Simplified Setup & Visual Settings (Priority: P2)

Users want an intuitive, friendly settings panel to configure common preferences (time zone, 12/24-hour mode, active theme, time server sync) through form controls rather than needing to inspect or hand-craft raw JSON state.

**Why this priority**: Requiring raw JSON editing for basic configuration creates friction and is intimidating for casual users. A clean visual setup dialog makes the application accessible to all audiences while preserving power-user JSON tools.

**Independent Test**: Can be tested by clicking the "Settings" button in the toolbar, changing display and time options using standard checkboxes, dropdowns, and buttons, clicking save, and seeing all changes take effect immediately.

**Acceptance Scenarios**:

1. **Given** a user clicking the Settings button, **When** the visual Settings dialog opens, **Then** they can view and adjust time zone, clock display format (12h vs 24h, seconds toggle, date format), current color theme preset, and time sync options through accessible form fields.
2. **Given** a user making changes in the visual Settings dialog, **When** they confirm and save, **Then** all modified options are validated, applied to the canvas, and saved.
3. **Given** an advanced user wishing to inspect or export raw state, **When** they access JSON mode, **Then** direct import, export, and JSON state editing remain accessible.

---

### User Story 4 - Visual Refinement & Elegant Presentation (Priority: P2)

Users want the clock canvas to feel polished, elegant, and typographically refined, with subtle depth, refined borders, uncluttered controls, clean selection indicators in edit mode, and pleasing proportions.

**Why this priority**: "Finer and more elegant" requires attention to detail in typography, spacing, toolbar layout, widget border styling, and micro-interactions so the display can serve as an attractive desktop or ambient smart-display centerpiece.

**Independent Test**: Can be tested by toggling between display mode and edit mode, viewing widgets across different screen sizes, and verifying typography scale, smooth control transitions, and clean layout presentation.

**Acceptance Scenarios**:

1. **Given** normal display mode, **When** the user is viewing the canvas without hovering the controls, **Then** all editing handles, toolbars, and extraneous Chrome fade out smoothly, leaving an unobstructed, distraction-free clock display.
2. **Given** edit mode active, **When** widgets are selected or hovered, **Then** resize handles and action buttons appear with crisp, clear iconography, distinct focus outlines, and subtle borders.
3. **Given** any widget resized or repositioned, **Then** content text, numerals, and imagery maintain balanced visual padding and typographic hierarchy.

---

### User Story 5 - Accessibility & Keyboard Interaction (Priority: P2)

Users with assistive technologies or keyboard-only navigation want to operate the clock, customize widgets, manage presets, and read time without relying on mouse gestures.

**Why this priority**: Meeting modern accessibility standards (WCAG 2.1 AA) ensures all users can perceive, navigate, and control the canvas reliably.

**Independent Test**: Can be tested by navigating the entire interface using only the keyboard (`Tab`, `Shift+Tab`, `Arrow` keys, `Enter`, `Escape`), verifying that all interactive elements have visible focus rings, aria labels are descriptive, and screen readers can announce widget contents and state changes.

**Acceptance Scenarios**:

1. **Given** a keyboard-only user, **When** they navigate through the page using `Tab`, **Then** a visible, high-contrast focus indicator clearly highlights each interactive control, button, dialog, and widget in a logical sequence.
2. **Given** edit mode enabled with a widget focused via keyboard, **When** the user presses arrow keys (with or without modifier keys), **Then** the widget moves or resizes predictably, and pressing `Escape` dismisses modals or deselects widgets.
3. **Given** a screen-reader user inspecting widgets, **When** focusing a clock or countdown, **Then** appropriate ARIA labels and live regions provide understandable verbal time and countdown descriptions without overwhelming the screen reader.
4. **Given** a user with the operating system preference `prefers-reduced-motion` enabled, **When** interacting with the page, **Then** transitions and animations are simplified or eliminated.

---

### Edge Cases

- **Large dropped image files**: If an image file exceeds reasonable local storage limits (e.g. > 2 MB), the system downscales or rejects with a helpful message rather than overflowing browser storage.
- **Dropping multiple files simultaneously**: When multiple files are dropped at once, the system processes image files sequentially without freezing the UI or overlapping all widgets into an unrecoverable stack.
- **Pasting clipboard with mixed content**: When pasted content contains rich HTML or binary blobs, plain text is extracted cleanly for text widgets.
- **Unsupported drag payloads**: Dropping non-image files (e.g., zip files, PDFs) does not cause unhandled exceptions; an informative notice is shown.
- **Theme switching with custom widget overrides**: If a widget had a custom font color set explicitly, the user is offered a seamless experience where canvas background changes while honoring or harmonizing widget overrides.
- **Rapid keyboard shortcuts**: Repeatedly pressing toggle keys (`e`, `f`) or arrow keys does not result in corrupted layout state or out-of-bounds coordinates.
- **Small screen / mobile viewports**: Visual setup panel and toolbar flex gracefully on narrow screens without cutting off action buttons.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a curated collection of at least 5 built-in theme presets featuring coordinated foreground, background, and accent color palettes (including Dark/OLED, Light/Paper, Slate/Nord, Amber/Terminal, and Warm/Earth).
- **FR-002**: System MUST allow users to select and apply any theme preset with a single interaction, immediately updating canvas background and foreground styles.
- **FR-003**: System MUST persist the chosen theme preset in local browser storage so it is restored on subsequent visits.
- **FR-004**: System MUST allow dragging and dropping image files (PNG, JPEG, WebP, SVG, GIF) directly onto the canvas area to automatically create an image widget.
- **FR-005**: System MUST allow dragging and dropping web image links directly onto the canvas area to create an image widget referencing that image.
- **FR-006**: System MUST place newly dropped image widgets near the drop location coordinates on the canvas.
- **FR-007**: System MUST allow users to paste text from the system clipboard (via Ctrl+V / Cmd+V) to create a new text widget containing the pasted string.
- **FR-008**: System MUST provide a dedicated visual "Settings" dialog that allows users to configure global clock preferences (time zone, time format, active theme preset, time synchronization) without editing raw JSON.
- **FR-009**: System MUST continue to support the advanced JSON editor dialog, import, and export for full state backup, sharing, and deep customization.
- **FR-010**: System MUST visually refine typography, spacing, borders, and controls to provide an elegant, distraction-free aesthetic with subtle hover reveal in full screen/viewing mode.
- **FR-011**: System MUST provide prominent, high-contrast focus rings (`:focus-visible`) for all interactive elements to support keyboard navigation.
- **FR-012**: System MUST allow full keyboard operation for editing widgets: navigating between widgets, moving widgets with arrow keys, resizing widgets with Shift+arrow keys, deleting with Delete/Backspace, and opening settings with Enter.
- **FR-013**: System MUST ensure color combinations in built-in theme presets satisfy WCAG 2.1 AA contrast ratio requirements (minimum 4.5:1 for normal text, 3:1 for large clock numerals).
- **FR-014**: System MUST announce significant state changes (such as theme changed, file dropped, reset confirmed, or sync status) via accessible status announcements.
- **FR-015**: System MUST respect user system preferences for `prefers-reduced-motion` by disabling smooth fade transitions when the preference is active.
- **FR-016**: System MUST bound dropped image file data stored in state to prevent exceeding browser storage quotas, notifying the user if an image is too large.
- **FR-017**: System MUST validate all inputs in the visual Settings dialog before applying, providing clear, human-readable error feedback on invalid values.
- **FR-018**: System MUST maintain backward compatibility with existing saved canvas configurations.

### Key Entities *(include if feature involves data)*

- **ThemePreset**: Represents a named color palette configuration. Attributes include:
  - `id`: Unique identifier (e.g., `midnight`, `nord`, `paper`, `amber`, `light`, `rose`).
  - `name`: Human-readable label (e.g., "Midnight OLED", "Nord Slate").
  - `bg`: Canvas background color hex/CSS value.
  - `fg`: Default canvas foreground text color hex/CSS value.
  - `accent`: Coordinated accent color for highlights, active states, and borders.
- **CanvasSettings**: Global canvas configuration entity. Extended attributes include:
  - `theme`: Selected preset theme ID or `custom`.
  - `bg`: Active background color.
  - `fg`: Active foreground text color.
  - `tz`: Global time zone preference.
  - `sync`: Time synchronization configuration.
  - `agent`: Agent access permission level.
- **CanvasWidget**: Individual widget entity on the canvas (Clock, Countdown, Image, Text). Extended attributes include:
  - `type`: `clock` | `countdown` | `image` | `text`.
  - `x`, `y`, `w`, `h`: Percentage-based layout coordinates.
  - `scale`: Content size scale factor.
  - `fg`: Optional custom color override.
  - Type-specific payload attributes (e.g., image `src` supporting both URLs and data URIs; text content).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can switch the entire canvas appearance to a new curated color theme in 2 clicks or fewer.
- **SC-002**: Dragging an image file from the desktop onto the canvas creates and displays the new image widget in under 1 second.
- **SC-003**: Pasting copied text anywhere on the canvas creates a visible text widget in under 500 milliseconds.
- **SC-004**: 100% of core interactive actions (viewing time, selecting themes, configuring settings, moving widgets, toggling edit/full screen) can be executed using keyboard alone without a pointer device.
- **SC-005**: All built-in color theme presets meet or exceed WCAG 2.1 AA contrast ratios (at least 4.5:1 for body and secondary text, 3:1 for large display digits).
- **SC-006**: A first-time user can configure their time zone, 12h/24h format, and theme preset via the visual settings dialog in under 30 seconds without consulting documentation or touching JSON.

## Assumptions

- **Single-page zero-dependency architecture**: Per project constitution, all enhancements will remain self-contained within the single hostable page without introducing external runtime frameworks, large icon bundles, or heavy dependencies.
- **Image storage bounds**: Dropped local images will be converted to compact data URIs for persistent storage; image files larger than 2 MB will be rejected with a user notification to prevent exceeding typical browser `localStorage` quotas (typically ~5 MB total).
- **Clipboard access**: Text paste will utilize standard DOM paste events triggered when the canvas or page is active.
- **Preset palette scope**: Applying a theme preset updates the global canvas background and default foreground colors. Widgets with explicitly configured custom foreground colors will keep their explicit color unless reset.
- **No automated test harness**: Per project constitution Principle IV (No Waste), no unit testing or browser automation libraries will be introduced; validation is performed through direct browser interaction.
