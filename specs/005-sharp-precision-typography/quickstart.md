# Quickstart Validation Guide: Sharp Precision Typography

**Feature Branch**: `005-sharp-precision-typography`  
**Date**: 2026-10-14  
**Status**: Ready for Validation  

---

## Prerequisites

- Modern desktop web browser (Chrome, Edge, Safari, Firefox).
- Local HTTP server or direct file URL (e.g. `/index.html` or `python3 -m http.server 8080`).

---

## Validation Scenarios

### Scenario 1: Sharp Rectilinear Visual Inspection (Zero Rounded Corners)

**Objective**: Verify all UI boundaries and containers feature strict 90-degree right angles with zero border radius.

1. **Launch**: Open `index.html` in browser.
2. **Inspect Canvas Widgets**:
   - Verify clock and text widgets have razor-sharp rectangular borders with `border-radius: 0px`.
   - Unlock canvas (press `L`) and hover over a widget to reveal control bar and resize handle. Verify controls and handles have square corners.
3. **Inspect Toolbar & Modals**:
   - Move mouse near the top-right to reveal `#bar`. Confirm sharp rectangular shape.
   - Click `JSON` button to open State JSON dialog. Confirm dialog window, textarea, and buttons have 0px border radius.
   - Click `Settings` button. Confirm inputs, select dropdowns, and buttons have 0px border radius.
4. **Expected Outcome**:
   - 100% of visible boundaries exhibit crisp 90-degree corners. Zero pill shapes or curved edges anywhere.

---

### Scenario 2: Standard CSS Font Size Controls & Inspector Verification

**Objective**: Confirm widget font size is configured and rendered using standard CSS pixel values.

1. **Widget Editor**:
   - Unlock canvas (`L`) and click the edit icon on the clock widget (or select and press `Enter`).
   - Observe field `"Font size (px)"` showing an explicit integer (e.g., `72`).
   - Change font size to `96` and click `"Save"`.
2. **DOM Inspection**:
   - Right-click clock numerals and select "Inspect Element".
   - Check computed styles: `font-size` is computed directly to `96px`.
3. **Incremental Stepping**:
   - Focus the widget and press `Shift + ArrowUp` or click `+`. Verify font size increments by `4px` (to `100px`).
   - Press `Shift + ArrowDown` or click `-`. Verify font size decrements by `4px` (back to `96px`).
4. **Expected Outcome**:
   - Font sizes match standard CSS pixel values without abstract multipliers (`--s`).

---

### Scenario 3: Tabular Numeral Stability on Second Ticks (AM/PM Jitter Elimination)

**Objective**: Confirm that switching through seconds in 12-hour mode on proportional fonts causes zero lateral jitter on the AM/PM suffix.

1. **Setup**:
   - Open Settings (`S`).
   - Set Font Family to `Modern Swiss Sans` (or `Classic Serif`).
   - Enable `12-hour format` and ensure `Show seconds` is enabled.
   - Click `"Save"`.
2. **Observe**:
   - Watch the clock as seconds increment through digits with varying widths (e.g. `11` -> `12` -> `18` -> `19` -> `20`).
   - Focus closely on the `AM`/`PM` designation at the right edge of the digits.
3. **Expected Outcome**:
   - Digit transitions occur within fixed tabular widths.
   - The `AM`/`PM` label remains stationary without horizontal jitter or shift.

---

### Scenario 4: Pattern-Based Date Formatting (Presets & Custom "Self Sets")

**Objective**: Validate built-in presets and user-entered date patterns.

1. **Preset Verification**:
   - Open clock widget settings.
   - In the Date format dropdown, select preset `MM-dd ddd`.
   - Click `"Save"`.
   - Verify date renders formatted as `MM-dd ddd` (e.g., `10-14 Wed`).
2. **Custom Format ("Self Set")**:
   - Open clock widget settings.
   - Enter a custom pattern string: `YYYY/MM/dd ddd` or `ddd, MMM D`.
   - Click `"Save"`.
   - Verify date updates immediately to match the custom tokens (e.g., `2026/10/14 Wed` or `Wed, Oct 14`).
3. **Fallback Verification**:
   - Set Date format to `none` -> date element is hidden.
   - Set an invalid or empty pattern -> falls back gracefully without error.
4. **Expected Outcome**:
   - Both presets and custom pattern strings format dates accurately in real time.

---

### Scenario 5: Opt-In Timezone Display

**Objective**: Verify timezone city is absent by default, and can be explicitly opted-in with custom options.

1. **Default State**:
   - Reset state (`Reset` button in toolbar or clear `localStorage`).
   - Verify the default clock displays ONLY the time digits and date.
   - Confirm NO timezone city (e.g. "Chicago") appears.
2. **Opt-In Enablement**:
   - Open clock widget settings.
   - Check `"Show time zone"` checkbox.
   - Select or type a different timezone (e.g., `America/New_York` or `UTC`).
   - Click `"Save"`.
   - Confirm timezone label (e.g., `New York` or `UTC`) appears beneath the clock numerals.
3. **Expected Outcome**:
   - Zero timezone clutter on default canvas; complete flexibility to enable and customize per clock.
