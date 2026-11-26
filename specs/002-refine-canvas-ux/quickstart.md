# Quickstart: Refine Canvas UX & Theming Verification

This document provides step-by-step manual verification scenarios to validate all feature requirements in `index.html`. Per project constitution (Principle IV), correctness is verified directly by running and observing the application in a web browser.

## Prerequisites

- Any evergreen modern web browser (Chrome, Firefox, Safari, Edge).
- No web server is required (runs directly via `file://` or any static HTTP server).

## Launch

Open `index.html` directly:

```bash
open index.html # On macOS
```

Or start a local static server:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

---

## Scenario 1: Curated Theme Switching & Persistence

1. Open `index.html`.
2. Move pointer near top right or press `s` to open the **Settings** dialog.
3. In the **Theme Preset** selector, choose **"Nord Slate"**.
4. Click **"Save"**.
   - **Expected**: Background immediately transitions to dark slate (`#2e3440`), text turns to frost white (`#eceff4`), and accent highlights use frost blue (`#88c0d0`).
5. Open Settings again, choose **"Warm Paper"**, and click Save.
   - **Expected**: Background transitions to warm cream (`#fbf7ee`) and text turns to dark ink charcoal (`#221e1a`).
6. Reload the browser page (`Cmd+R` / `F5`).
   - **Expected**: The "Warm Paper" theme persists seamlessly across page reload.

---

## Scenario 2: Drag & Drop Image onto Canvas

1. Find any local PNG or JPEG image on your computer (< 2 MB).
2. Drag the image file from Finder/Explorer and drop it onto any open area of the canvas.
   - **Expected**: While dragging over the canvas, a subtle drop indicator highlights the area. On drop, an image widget immediately appears centered near your cursor displaying the dropped image.
3. Press `e` to enter Edit mode.
   - **Expected**: Drag and resize handles are available on the new image widget.
4. Try dropping a non-image file (e.g. a `.txt` or `.zip` file).
   - **Expected**: A notification appears at bottom left stating `"Unsupported file: only images can be added"`, and no broken widget is added.

---

## Scenario 3: Clipboard Text Paste

1. Select and copy any short text from another window or website (e.g. `"Meeting in 15 minutes"`).
2. Click on the clock canvas background to focus the window.
3. Press `Cmd+V` (macOS) or `Ctrl+V` (Windows/Linux).
   - **Expected**: A new text widget appears containing `"Meeting in 15 minutes"`, with a confirmation status note `"Text widget added"`.

---

## Scenario 4: Simplified Settings Dialog

1. Click the **"Settings"** button in the toolbar (or press `s`).
2. Verify all friendly form controls are present:
   - Theme preset dropdown
   - Time zone input with autocomplete datalist
   - 12-hour / 24-hour toggle
   - Show seconds toggle
   - Date format dropdown
   - Time sync toggle & URL input
3. Change time format to 12-hour mode with seconds enabled, choose your time zone, and click **"Save"**.
   - **Expected**: Clock immediately reflects 12-hour format with AM/PM without requiring JSON editing.
4. Click the **"JSON"** button in Edit mode.
   - **Expected**: Raw JSON dialog remains fully accessible for advanced inspection, import, and export.

---

## Scenario 5: Accessibility & Keyboard Navigation

1. Close all dialogs.
2. Press `Tab` repeatedly to cycle through the interface.
   - **Expected**: A crisp, high-contrast focus outline clearly highlights active buttons and widgets in order.
3. Press `e` to toggle Edit mode using only the keyboard.
4. Tab to a widget and use `ArrowLeft` / `ArrowRight` / `ArrowUp` / `ArrowDown`.
   - **Expected**: Widget smoothly moves across the screen.
5. Hold `Shift` and press arrow keys.
   - **Expected**: Widget resizes cleanly.
6. Press `Enter`.
   - **Expected**: Widget Edit modal opens for quick configuration. Press `Escape` to close.

---

## Scenario 6: Visual Polish & Viewing Mode Fade

1. Exit edit mode by pressing `e`.
2. Move the mouse to the center of the canvas and keep the cursor still for 2 seconds.
   - **Expected**: The top toolbar fades out smoothly, giving a distraction-free ambient clock display.
3. Move the mouse or press any key.
   - **Expected**: Toolbar reappears smoothly without jitter.
