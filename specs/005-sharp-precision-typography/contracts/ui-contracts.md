# UI & Visual Contracts: Sharp Precision Typography

**Feature Branch**: `005-sharp-precision-typography`  
**Date**: 2026-10-14  
**Status**: Completed  

---

## 1. Rectilinear Geometry & Border Radius Contract

All visual elements on screen MUST adhere to zero border radius:

```css
/* Sharp Rectilinear Geometry Contract */
.w,
.w.w-image,
.w-ctrls,
.w-ctrls button,
.w .h,
#bar,
#bar button,
button,
select,
#toast,
dialog,
textarea,
:is(#wd-f, #set-f) :is(input:not([type=checkbox]), select, textarea),
dialog button {
  border-radius: 0px !important;
}
```

Selection halos, focus rings, and outlines MUST use crisp 90-degree right angles:
```css
:focus-visible,
.edit .w.active-widget,
.edit .w:focus,
.w:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 0px;
}
```

---

## 2. Typographic Scale & Standard CSS Sizing Contract

### 2.1 Widget Font Size Mapping
The root widget `.w` receives `--font-size: ${w.fontSize}px; font-size: var(--font-size);`.

- **Clock time (`.t`)**:
  - `font-size: var(--font-size);`
  - `line-height: 1.0;`
  - `white-space: nowrap;`
- **Date (`.d`)**:
  - `font-size: max(11px, 0.22em);`
  - `margin-top: 6px;`
- **Label / Timezone (`.l`)**:
  - `font-size: max(11px, 0.20em);`
  - `margin-top: 4px;`
- **Text Widget (`.p`)**:
  - `font-size: var(--font-size);`
  - `line-height: 1.35;`
- **Image Widget (`.w img`)**:
  - `width: var(--font-size);`
  - `max-width: 90vw; max-height: 90vh;`

### 2.2 Sizing Controls Contract
- `+` button & `Shift + ArrowUp / ArrowRight`: Steps `fontSize` by `+4px` (or `+16px` for image).
- `-` button & `Shift + ArrowDown / ArrowLeft`: Steps `fontSize` by `-4px` (or `-16px` for image).
- Form inputs in `#wd-f`: Display integer pixel value with label `"Font size (px)"` (or `"Size (px)"`), `min: 10`, `max: 240`, `step: 4`.

---

## 3. Tabular Numeral Stability Contract

### 3.1 DOM Structure for Clock Time
To prevent layout jitter and keep `AM`/`PM` rock-solid stationary, the `.t` container separates time digits from the meridiem suffix:

```html
<div class="t">
  <span class="t-digits">12:45:09</span>
  <span class="t-ampm">PM</span>
</div>
```

### 3.2 CSS Rules
```css
.t {
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
  font-size: var(--font-size, 72px);
  line-height: 1.0;
  white-space: nowrap;
}

.t-digits {
  font-variant-numeric: tabular-nums;
  -webkit-font-feature-settings: "tnum" 1;
  font-feature-settings: "tnum" 1;
  letter-spacing: -0.02em;
}

.t-ampm {
  display: inline-block;
  font-size: 0.35em;
  font-weight: 500;
  letter-spacing: 0.05em;
  margin-left: 0.35em;
  text-transform: uppercase;
  opacity: 0.85;
}
```

---

## 4. Date Pattern Tokens Contract

The formatter parses pattern strings and replaces tokens in greedy descending order:

| Token | Meaning | Example Output |
|---|---|---|
| `YYYY` | 4-digit year | `2026` |
| `YY` | 2-digit year | `26` |
| `MMMM` | Full month name | `October` |
| `MMM` | 3-letter month abbreviation | `Oct` |
| `MM` | 2-digit zero-padded month | `10` |
| `M` | 1- or 2-digit month | `10` |
| `dddd` | Full day of week name | `Wednesday` |
| `ddd` | 3-letter day of week abbreviation | `Wed` |
| `DD` or `dd` | 2-digit zero-padded day of month | `14` |
| `D` or `d` | 1- or 2-digit day of month | `14` |

### Built-in Presets
1. `MM-dd ddd` (e.g., `10-14 Wed`) - Default
2. `YYYY-MM-DD` (e.g., `2026-10-14`)
3. `MM/dd` (e.g., `10/14`)
4. `ddd, MMM D` (e.g., `Wed, Oct 14`)
5. `none` (no date shown)

---

## 5. Timezone Display Contract

- **Default State**:
  - `w.showTz: false`
  - `w.label: ''`
  - `.l` element is NOT rendered. Clocks show only digits (and optional date).
- **Explicit Timezone Enabled**:
  - `w.showTz: true`
  - Resolved timezone string: `w.tz || state.settings.tz || LOCAL_TZ`
  - Rendered label: City/region name formatted from IANA ID (e.g. `New York`, `Tokyo`, `UTC`).
- **Custom Label Override**:
  - `w.label` non-empty (e.g. `'WORK'`)
  - Rendered label: Exact custom label string `w.label`.
