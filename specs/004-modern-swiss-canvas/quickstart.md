# Quickstart & Verification Guide: Modern Swiss Canvas

**Feature**: `004-modern-swiss-canvas`
**Date**: 2026-10-14
**Status**: Ready for Verification

This guide outlines manual verification procedures to validate the Modern Swiss Canvas redesign directly in the browser, in alignment with Constitution Principle IV (No Waste).

---

## 1. Prerequisites & Launch

1. Ensure Python 3 or any local static web server is available.
2. Launch the local server from the project root:
   ```bash
   python3 -m http.server 8080
   ```
3. Open `http://localhost:8080` in an evergreen desktop browser (Chrome, Safari, Firefox, or Edge).

---

## 2. Verification Scenarios

### Scenario 1: Content-Adaptive Widget Frames
1. Click the edit mode icon or press `e` to enter edit mode.
2. Click the Add Text button.
3. Type a single short sentence (e.g., "Minimalism is clarity").
4. **Expected**: The widget boundary outline wraps the exact width and height of the sentence without large empty letterboxing areas.
5. Drag and drop a square image (1:1 aspect ratio) onto the canvas.
6. **Expected**: The image widget frame perfectly matches the 1:1 square perimeter of the image with zero black borders or letterbox padding.
7. Scale the main clock using the `+` / `-` hover buttons or `Shift+Up/Down`.
8. **Expected**: The clock numerals and frame scale synchronously, maintaining a snug outline around the numerals and labels.

---

### Scenario 2: Modern Swiss Visual Aesthetic & Animation
1. Inspect the visual presentation of the canvas.
2. **Expected**: The background is clean and calm; the coarse SVG grain noise overlay and 2px black offset block shadows are completely removed.
3. Inspect borders and surface elevations.
4. **Expected**: Hairline subtle borders (`1px solid var(--border)`), soft elevations, and balanced whitespace.
5. Hover over toolbar buttons and widget action controls.
6. **Expected**: Smooth, responsive micro-animations (150ms-250ms transitions) provide fluid feedback without visual stutter.
7. Cycle through the Swiss theme presets (Swiss Dark, Swiss Light, Slate, Sand).
8. **Expected**: Colors reflect modern neutral palettes with balanced contrast.

---

### Scenario 3: Auto-Hiding Top-Right Toolbar & Vector Iconography
1. Leave the mouse pointer still in the center of the canvas for 3 seconds without moving or clicking.
2. **Expected**: The top-right toolbar smoothly fades out and disappears completely.
3. Move the pointer within 80px of the top edge or hover over the top-right corner.
4. **Expected**: The toolbar immediately and smoothly transitions back into view.
5. Inspect the buttons in the toolbar and widget hover controls.
6. **Expected**: All bracketed ASCII text (`[LOCK]`, `[EDIT]`, `[+]`, `[SET]`, `[FULL]`) has been replaced by crisp, detailed vector SVG icons with tooltips.

---

### Scenario 4: Elimination of Bottom-Left Status Bar & Ephemeral Toasts
1. Inspect the bottom-left corner of the viewport.
2. **Expected**: The persistent bottom-left status box is completely gone. The corner is empty and uncluttered.
3. Trigger an action, such as locking/unlocking the canvas (`l` key) or saving settings.
4. **Expected**: A sleek, floating toast notification surfaces smoothly (e.g. bottom-center), displays the message for 2.5 seconds, and automatically fades away cleanly.
