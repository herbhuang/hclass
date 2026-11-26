# Feature Specification: Modern Swiss Canvas & Content-Adaptive Widgets

**Feature Branch**: `004-modern-swiss-canvas`

**Created**: 2026-10-14

**Status**: Draft

**Input**: User description: "I think there's some problem with the implementation. So first, for example, I want to make sure the frame, like the outline of each widget, they are automatically fit into the size of the content. For example, if the text only have one sentence, then the size of this widget just be the size of the text. Similarly, if I drag a squared picture and then the size is just like the outside of the picture. And this should also apply to the main clock. They can also be adjusted accordingly. And second, I don't like the current theme. I think it's just too strong, and I don't like the color overall. I want to make sure they are streamlined and unrelated materials were removed. And I want some responsive animations and a very minimal but clear design. To make it look nicer. And for the left button, the bottom left corner, I don't know why there's still a status bar. On the top right, those, like I would call it toolbar, they should hide and automatically hidden. And then I don't like right now, it has all the text I A S C I I. I want a more detailed and clear design with a modern Swiss look design."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Content-Adaptive Widget Frames & Dynamic Sizing (Priority: P1)

Users want widget frames (borders, backgrounds, and outline boxes) to hug their enclosed content tightly without arbitrary empty margins or mismatched aspect ratios. When a user creates a single line of text, the widget frame matches the exact text dimensions; when dragging in a square image, the frame matches the image aspect ratio without letterboxing; and the clock and countdown displays fit snugly around their numerals while remaining smoothly resizable.

**Why this priority**: Correct frame fitting is fundamental to the visual integrity of the canvas. Eliminating dead letterbox space allows widgets to feel deliberate, cohesive, and adaptable.

**Independent Test**: Can be tested independently by adding a short sentence text widget, an image widget with specific dimensions, and a clock widget, and observing that each bounding box tightly encloses its visual content without excess padding or clipping, and scales dynamically when content or scale changes.

**Acceptance Scenarios**:

1. **Given** a text widget with one sentence, **When** it renders on the canvas, **Then** its bounding outline tightly encloses the sentence width and height without large empty letterboxes.
2. **Given** an image widget with a 1:1 square image, **When** dropped or loaded into the canvas, **Then** the widget's outline conforms directly to the square perimeter of the image without black bars or blank space.
3. **Given** a clock or countdown widget, **When** rendered or scaled, **Then** its container boundaries closely match the bounding box of the active numerals and sub-labels, updating smoothly if the scale factor is adjusted.
4. **Given** an existing widget, **When** the user resizes or alters its scale, **Then** the content and frame scale proportionally together while maintaining tight boundary containment.

---

### User Story 2 - Modern Swiss Visual Aesthetic & Streamlined Canvas (Priority: P1)

Users want a refined, elegant "Modern Swiss" aesthetic that replaces the harsh neo-brutalist styling (heavy solid drop shadows, stark black borders, high-contrast aggressive colors, and gritty dither grain overlays). The canvas should feature timeless typography, clean neutral color palettes, disciplined whitespace, hairline borders or subtle elevations, and smooth, responsive micro-animations for hover, focus, and state transitions.

**Why this priority**: The visual appeal and atmosphere of the canvas is the primary product surface. A calm, modern Swiss design provides superior clarity, sophistication, and focus for a desk clock/dashboard.

**Independent Test**: Can be tested independently by toggling through the new refined theme palette, verifying the removal of dither noise and aggressive block shadows, and observing fluid CSS animations on hover and interaction states.

**Acceptance Scenarios**:

1. **Given** the canvas and any open controls, **When** viewed by the user, **Then** unrelated decorative clutter (such as the SVG noise/grain dithering overlay and heavy offset shadows) is absent, replaced by clean lines and balanced whitespace.
2. **Given** any theme selection, **When** switching themes, **Then** the canvas applies refined, modern palettes (e.g. Swiss Dark, Swiss Light, Slate, Sand) with balanced contrast rather than overpowering harshness.
3. **Given** interactive elements (buttons, widgets, dialogs), **When** hovered, focused, or toggled, **Then** subtle, responsive transitions (150ms-250ms smooth eases) provide tactile, elegant visual feedback.

---

### User Story 3 - Auto-Hiding Toolbar & Modern Iconographic Controls (Priority: P2)

Users want an unobtrusive viewing experience where the top-right toolbar automatically fades away when not in use and seamlessly reappears on cursor movement or user interaction. Furthermore, users want modern, detailed iconography and clean Swiss typography rather than coarse ASCII bracketed text (e.g. `[EDIT]`, `[LOCK]`, `[+]`).

**Why this priority**: A desk clock should function as an ambient display. An auto-hiding toolbar frees the screen from clutter, while modern iconography elevates the design language from raw ASCII to professional Swiss UI.

**Independent Test**: Can be tested independently by remaining idle on the canvas to observe the toolbar auto-hiding after a short delay, moving the pointer near the top edge to observe it smoothly reappearing, and verifying that controls use clean vector iconography/typography instead of ASCII brackets.

**Acceptance Scenarios**:

1. **Given** an active canvas with no mouse movement or interaction for 3 seconds, **When** idle, **Then** the top-right toolbar smoothly fades out to 0 opacity.
2. **Given** a hidden toolbar, **When** the user moves the pointer near the top/right edge or presses an interaction key, **Then** the toolbar smoothly transitions back into view.
3. **Given** the toolbar and widget micro-controls, **When** inspected, **Then** all action triggers display clean, precise vector iconography (or modern minimalist typographic labels) with zero bracketed ASCII text (`[LOCK]`, `[EDIT]`, `[+]`, etc.).

---

### User Story 4 - Elimination of Bottom-Left Status Bar & Ephemeral Feedback (Priority: P2)

Users want the permanent bottom-left status bar completely removed so it no longer leaves an unexplained, lingering box on screen. Any actionable notices or confirmation messages (such as "State copied" or "Settings applied") should appear as lightweight, auto-dismissing toast notifications that float and fade away cleanly.

**Why this priority**: The persistent status element in the bottom-left corner is visually distracting and serves no purpose during normal clock viewing.

**Independent Test**: Can be tested independently by loading the application to confirm the bottom-left corner is completely clear of any status bar, triggering an action (such as exporting state or toggling settings), and verifying that a sleek toast notification appears temporarily and automatically vanishes.

**Acceptance Scenarios**:

1. **Given** the application in normal or idle state, **When** observing the bottom-left corner of the viewport, **Then** no status bar or empty box element is present.
2. **Given** an action that produces feedback (e.g. copy, export, reset, error), **When** triggered, **Then** an ephemeral toast notification surfaces smoothly, persists for 2–3 seconds, and automatically fades out without user intervention.

---

### Edge Cases

- **Dynamic text length updates**: When text content is edited in real-time, the container dimensions dynamically recalculate and expand/shrink without overflowing or line-wrapping unexpectedly.
- **Images with extreme aspect ratios**: Very wide panorama or tall banner images adapt their widget frame cleanly without breaking the canvas bounds or stretching disproportionately.
- **Auto-hide toolbar during modal interactions**: While a settings or JSON dialog is open, the toolbar or active control context stays accessible or closes cleanly without flickering between hidden/revealed states.
- **Touch and mobile pointers**: On touch-enabled devices where hover is unavailable, tapping the screen reveals the auto-hiding toolbar, and tapping outside re-hides it after the standard idle duration.
- **System reduced-motion preference**: When `prefers-reduced-motion` is active, all responsive animations smoothly degrade to instant state switches without transition delays.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST dynamically size widget frames to fit their contained content:
  - For text widgets: the outline MUST wrap the rendered text bounding box tightly without excessive empty padding.
  - For image widgets: the outline MUST match the intrinsic or configured aspect ratio of the image without empty letterbox bands.
  - For clock and countdown widgets: the frame MUST wrap the typography tightly and scale synchronously with user-configured font scale.
- **FR-002**: System MUST permit manual scaling of content-fitted widgets while ensuring the frame continues to tightly enclose the scaled content.
- **FR-003**: System MUST eliminate all neo-brutalist harsh decorative artifacts:
  - Remove SVG grain/dithering noise overlay.
  - Remove coarse 2px offset solid drop shadows (`2px 2px 0px`).
  - Replace stark black/white harsh contrast with modern Swiss color palettes emphasizing subtle borders, soft shadows, and clean hierarchy.
- **FR-004**: System MUST provide modern Swiss theme presets (such as Swiss Dark, Swiss Light, Minimal Slate, Warm Sand) featuring refined neutral tones and high legibility.
- **FR-005**: System MUST apply fluid, responsive micro-animations (e.g., 150ms–250ms transitions on opacity, transform, and background color) to all interactive UI components.
- **FR-006**: System MUST automatically hide the top-right toolbar when user input is idle (e.g., after 3 seconds of inactivity) and smoothly reveal it on pointer movement near the top region or keyboard focus.
- **FR-007**: System MUST replace all ASCII bracketed notation (e.g., `[EDIT]`, `[LOCK]`, `[SNAP: ON]`, `[SET]`, `[FULL]`, `[+]`, `[-]`, `[C-X]`) with modern, detailed vector SVG iconography or clean typographic buttons.
- **FR-008**: System MUST completely remove the persistent bottom-left status bar element.
- **FR-009**: System MUST present status alerts, confirmations, and errors through an unobtrusive ephemeral toast notification system that automatically fades out after 2.5 seconds.
- **FR-010**: System MUST maintain clean International Typographic Style (Swiss design) font standards by default (e.g., system sans-serif font stack prioritizing Inter, SF Pro, Helvetica Neue, Helvetica, Arial).
- **FR-011**: System MUST preserve all existing canvas functionality: widget dragging, repositioning, snap-to-grid, widget addition, JSON import/export, and local storage state persistence.
- **FR-012**: System MUST adhere to project constitution Principle I & IV: 100% self-contained in `index.html` with zero external runtime dependencies and no automated test code.

### Key Entities

- **WidgetBoundings**: Represents the tight bounding box dimensions (width, height) derived from internal content (text length, image natural dimensions, or typography scale).
- **ToolbarVisibilityState**: Represents the visibility state of the top-right toolbar (`revealed`, `idle-hiding`, `hidden`) governed by user activity and idle timers.
- **SwissTheme**: Set of aesthetic tokens including background, surface, text-primary, text-secondary, hairline-border, subtle-shadow, and accent color.
- **ToastNotification**: Ephemeral notification object comprising a message string, status type (`info`, `success`, `error`), and auto-dismiss timer.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of text and image widgets display zero empty letterboxing, conforming within 4px of intrinsic content bounds.
- **SC-002**: The top-right toolbar auto-hides within 3.0 seconds (±0.5s) of inactivity and reappears within 200ms upon pointer movement.
- **SC-003**: 0% of UI elements contain ASCII bracket syntax (`[...]`); all controls utilize clean icons or Swiss typographic labels.
- **SC-004**: Zero persistent status boxes remain visible in the viewport when idle; the bottom-left area remains 100% clear.
- **SC-005**: UI interaction transitions (hover, active, reveal) complete smoothly with frame rates at 60fps and zero perceptible jank.
- **SC-006**: Idle CPU utilization remains strictly near 0% when the toolbar is hidden and animations are idle.

## Assumptions

- **Default Font Stack**: Uses modern Swiss sans-serif typography (`Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`) by default, while retaining user options for monospace or serif.
- **Toolbar Idle Delay**: 3 seconds is the default idle timeout for auto-hiding the toolbar, balancing immediate discoverability with an uncluttered ambient display.
- **Toast Placement**: Ephemeral toast notifications will appear floating near the bottom-center or top-center of the screen with a subtle backdrop blur/surface and vanish after 2.5 seconds.
- **Verification Method**: In accordance with Constitution Principle IV (No Waste), no automated test suites will be introduced; validation is performed directly by manual browser observation.
