# Contract: UI Interactions & Accessibility

This contract defines user interface interactions, keyboard navigation, drag & drop, clipboard paste, and dialog behaviors.

## Keyboard Shortcuts

The following shortcuts are active when focus is NOT inside an `<input>`, `<textarea>`, or open `<dialog>`:

| Key | Scope | Action |
|---|---|---|
| `e` | Global | Toggle Edit mode on / off |
| `f` | Global | Toggle Full screen |
| `s` | Global | Open visual Settings dialog |
| `Tab` / `Shift+Tab` | Global | Cycle focus between toolbar buttons and canvas widgets |
| `ArrowUp` / `Down` / `Left` / `Right` | Focused widget (Edit mode) | Nudge widget position by 1% |
| `Shift + Arrow` | Focused widget (Edit mode) | Resize widget dimensions by 1% |
| `Enter` | Focused widget (Edit mode) | Open Widget Edit form dialog |
| `Delete` / `Backspace` | Focused widget (Edit mode) | Delete focused widget |
| `Escape` | Modal dialog open | Close active modal dialog without saving |

## Drag & Drop Protocol

1. **Target Area**: Full `#canvas` element (and `window`).
2. **Visual Feedback**:
   - On `dragover` / `dragenter`: Canvas displays a subtle drop highlight overlay (dashed border / tint).
   - On `dragleave` / `drop`: Drop highlight is removed.
3. **Payload Handling**:
   - **Local File (`e.dataTransfer.files`)**:
     - Check `file.type.startsWith('image/')`. If false: Show status note `"Unsupported file: only images can be added"`.
     - Check `file.size <= 2 * 1024 * 1024` (2 MB). If false: Show status note `"Image too large (max 2 MB for local storage)"`.
     - Read via `FileReader.readAsDataURL()`.
     - Compute drop position: `x = clamp(Math.round(e.clientX / innerWidth * 100 - 15), 0, 70)`, `y = clamp(Math.round(e.clientY / innerHeight * 100 - 15), 0, 70)`.
     - Create new widget: `{ type: 'image', src: dataUrl, x, y, w: 30, h: 30 }`.
     - Call `commit()`, announce in `#note`: `"Image added"`.
   - **URL / Text Link (`e.dataTransfer.getData('text/uri-list')` or HTML image)**:
     - Extract image URL.
     - Create new widget `{ type: 'image', src: url, x, y, w: 30, h: 30 }`.
     - Call `commit()`, announce in `#note`: `"Image link added"`.

## Clipboard Paste Protocol

1. **Trigger**: Window `paste` event.
2. **Precondition**: Focus is not inside a text entry field (`input`, `textarea`, `dialog`).
3. **Action**:
   - Retrieve plain text: `const text = e.clipboardData.getData('text/plain')?.trim()`.
   - If empty: Ignore.
   - If valid: Create new widget: `{ type: 'text', text, x: 30, y: 35, w: 40, h: 25 }`.
   - Call `commit()`, focus newly created widget, announce in `#note`: `"Text widget added"`.

## Settings Dialog Interface Contract

The visual Settings dialog (`#dlg-set`) provides the primary user configuration surface:

- **Theme**: Dropdown selecting from `midnight`, `paper`, `nord`, `amber`, `light`, `rose`, or `custom`.
- **Time Zone**: Text input with datalist (`#tzs`) supporting standard IANA zones.
- **Clock Options**:
  - Checkbox: 12-hour format (`h12`).
  - Checkbox: Show seconds (`sec`).
  - Select: Date style (`none`, `short`, `medium`, `long`, `full`).
- **Time Sync**:
  - Checkbox: Enable server time synchronization (`sync.on`).
  - Input: Custom time server URL (`sync.url`).
  - Input: Sync interval in minutes (`sync.every`).
- **Agent Access**:
  - Select: `off`, `read`, `full`.
- **Buttons**:
  - `"Save"`: Validates and saves changes.
  - `"Close"` / `"Cancel"`: Closes without changes.
