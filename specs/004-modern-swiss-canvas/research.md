# Technical Research: Modern Swiss Canvas & Content-Adaptive Widgets

**Feature**: `004-modern-swiss-canvas`
**Date**: 2026-10-14
**Status**: Completed

## 1. Content-Adaptive Widget Frames & Dynamic Sizing

### Context & Challenge
Currently, widgets use fixed percentage bounding boxes (`width: g.w + '%'`, `height: g.h + '%'`). Because `w` and `h` are statically defined (e.g., `50%` x `30%`), content with small text or non-matching aspect ratios displays with massive empty margins ("letterboxing"). The user requested that the outline of each widget automatically fits the size of its content (e.g. single sentence text box is the exact size of the text, dropped square picture has an outline that matches the square image, clock tightly wraps numerals), while still allowing scale adjustments.

### Research & Decisions

- **Decision 1: Use `fit-content` / Intrinsic Sizing for Widget Containers**
  - **Rationale**: Setting `.w` to `width: fit-content; height: fit-content; max-width: 95vw; max-height: 95vh;` allows the container border and background to wrap tightly around inner typography or imagery.
  - **Positioning Integration**: Percent-based positioning (`x%`, `y%`) determines the top-left anchor. When centering (`cx`, `cy`, `center`) or boundary clamping, the runtime computes current percentage dimensions from `el.getBoundingClientRect()` (`rect.width / innerWidth * 100`), ensuring alignment math remains exact without hardcoded width/height percentages.
  - **Alternatives Considered**:
    - *Fixed pixel widths*: Rejected because canvas is responsive across viewport resizes.
    - *Auto-calculating `w` and `h` percentages on every render*: Rejected as wasteful DOM thrashing; native CSS `fit-content` layout is computed by the browser engine natively at zero JavaScript cost.

- **Decision 2: Direct Content Scaling via Unified Scale Factor**
  - **Rationale**: In content-adaptive layout, resizing should adjust the element's visual scale (`scale` property or font sizing) rather than stretching an arbitrary box. When the user drags the resize handle or clicks `+` / `-`, adjusting `w.scale` instantly expands or shrinks the content, and the `fit-content` frame hugs it proportionally.
  - **Image Aspect Ratios**: Images render with `width: auto; height: auto; max-width: calc(30vw * var(--s, 1)); max-height: calc(30vh * var(--s, 1)); object-fit: contain;`. The container conforms directly to the image's natural aspect ratio.

---

## 2. Modern Swiss Design System & Streamlined Canvas

### Context & Challenge
The previous iteration adopted a harsh neo-brutalist style with a heavy SVG noise/dithering filter, thick 2px black borders, harsh offset block shadows (`2px 2px 0px`), and high-contrast color schemes. The user requested removal of unrelated/harsh elements, adopting a "Modern Swiss look" (International Typographic Style): refined typography, balanced whitespace, subtle borders, high legibility, and responsive micro-animations.

### Research & Decisions

- **Decision 1: Removal of Noise Shader & Harsh Block Shadows**
  - **Rationale**: Remove `<svg id="dither">` and its associated CSS. Remove `box-shadow: 2px 2px 0px var(--fg)` and replace with refined Swiss styling: subtle hairline borders (`1px solid var(--border)`), soft elevations (`box-shadow: 0 1px 3px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.04)`), and balanced padding.
  - **Alternatives Considered**: Keeping a lighter noise texture. Rejected because the user explicitly stated they want unrelated materials removed and a clean modern Swiss aesthetic.

- **Decision 2: Modern Swiss Color Palettes**
  - **Rationale**: Define 4 curated Swiss palettes:
    1. `swiss-dark` (default dark): Deep graphite `#111215`, surface `#1a1b20`, text `#f3f4f6`, muted `#8e919e`, border `rgba(255,255,255,0.08)`, accent `#3b82f6` (International Blue) or `#e5484d` (Swiss Red).
    2. `swiss-light` (default light): Off-white `#f8f9fa`, surface `#ffffff`, text `#111215`, muted `#6b7280`, border `rgba(0,0,0,0.08)`, accent `#2563eb`.
    3. `slate`: Cool architectural slate `#181b22`, surface `#222734`, text `#e6edf3`, muted `#7d8590`, accent `#58a6ff`.
    4. `warm-sand`: Subtle editorial neutral `#f5f4ef`, surface `#ffffff`, text `#232220`, muted `#737069`, accent `#c25e00`.
  - **Typography**: Set default font family to Modern Swiss Neo-Grotesque (`system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`).

- **Decision 3: Responsive Micro-Animations**
  - **Rationale**: Apply smooth, unified transitions (`transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1)`) for hover states, button presses, modal presentations, and toolbar reveal/hides.

---

## 3. Auto-Hiding Top-Right Toolbar & Clean Vector Iconography

### Context & Challenge
The user disliked the constant presence of the toolbar, as well as the bracketed ASCII text notation (`[EDIT]`, `[LOCK]`, `[+]`, `[SET]`, `[FULL]`). They requested that the toolbar auto-hides and that controls use modern, detailed, clear design.

### Research & Decisions

- **Decision 1: Proximity & Activity-Based Auto-Hiding Toolbar**
  - **Rationale**:
    - The top-right toolbar smoothly fades out (`opacity: 0; pointer-events: none; transform: translateY(-6px);`) after 3 seconds of inactivity.
    - It immediately reveals when the cursor moves into the top region of the viewport (`clientY < 80px`), when `#bar` is hovered, or when edit mode is active.
    - Smooth transition: `transition: opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1), transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)`.
  - **Alternatives Considered**: Always requiring a click or keypress to show toolbar. Rejected because proximity hover near the top edge is frictionless and standard for ambient clock/fullscreen displays.

- **Decision 2: Clean Inline Vector SVG Icons & Polished Typography**
  - **Rationale**:
    - Eliminate all `[...]` ASCII brackets.
    - Use clean, minimal, lightweight inline SVG icons (16×16px, `stroke-width: 1.75`, `stroke-linecap: round`) for universal actions: Lock/Unlock (padlock), Edit (pencil/sliders), Add Clock/Timer/Image/Text (plus badges), Snap (grid/magnet), Fullscreen (expand), Settings (gear), Alignments (alignment bars).
    - Provide descriptive `title` and `aria-label` attributes for accessibility and clarity on hover.
    - Zero external dependencies: SVGs are inlined directly into HTML/JS template literals without external asset loads.

---

## 4. Elimination of Bottom-Left Status Bar & Ephemeral Toast Feedback

### Context & Challenge
Currently, `#note` sits permanently at the bottom-left corner with a static border and shadow, lingering indefinitely once triggered. The user asked why there's still a status bar and wants it removed.

### Research & Decisions

- **Decision 1: Removal of Persistent `#note` Element**
  - **Rationale**: Remove the permanent `<p id="note">` element from the bottom-left corner.
- **Decision 2: Floating Ephemeral Toast Component**
  - **Rationale**: Create a lightweight toast notification container centered at the bottom or top of the viewport (`#toast`).
  - When actions occur (e.g. "State copied", "Synced", "Settings saved", "Theme changed"), a toast slides in with subtle glass/surface styling, remains for 2.5 seconds, and smoothly fades out.
  - Zero persistent DOM clutter during ambient viewing.
