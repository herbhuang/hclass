# Data Model: Sharp Precision Typography & Grid Refinements

**Feature Branch**: `005-sharp-precision-typography`  
**Date**: 2026-10-14  
**Status**: Completed  

---

## 1. Entities Overview

The application state consists of global `settings` and an array of `widgets`.

```mermaid
erDiagram
    STATE ||--|| SETTINGS : contains
    STATE ||--|{ WIDGET : contains
    WIDGET ||--o| CLOCK_WIDGET : "specializes as"
    WIDGET ||--o| COUNTDOWN_WIDGET : "specializes as"
    WIDGET ||--o| TEXT_WIDGET : "specializes as"
    WIDGET ||--o| IMAGE_WIDGET : "specializes as"

    SETTINGS {
        string theme
        string font
        boolean locked
        boolean snap
        string tz
        string bg
        string fg
        string accent
        string agent
        object sync
    }

    WIDGET {
        string id
        string type
        number x
        number y
        number w
        number h
        number fontSize
        string fg
    }

    CLOCK_WIDGET {
        string tz
        string label
        boolean showTz
        boolean h12
        boolean sec
        string date
    }

    COUNTDOWN_WIDGET {
        string to
        number duration
        string label
    }

    TEXT_WIDGET {
        string text
    }

    IMAGE_WIDGET {
        string src
        string alt
        string fit
    }
```

---

## 2. Entity Definitions

### 2.1 State (`Root`)

| Field | Type | Description | Default | Constraints |
|---|---|---|---|---|
| `v` | number | State schema version | `1` | Integer |
| `settings` | Settings | Global application settings | `{...}` | Valid Settings object |
| `widgets` | Widget[] | Canvas widgets | `[...]` | Non-empty array on initial load |

---

### 2.2 Global Settings (`settings`)

| Field | Type | Description | Default | Validation / Constraints |
|---|---|---|---|---|
| `theme` | string | Theme ID or `'custom'` | `'swiss-dark'` | One of `'swiss-dark'`, `'swiss-light'`, `'slate'`, `'sand'`, `'midnight'`, `'light'`, `'custom'` |
| `font` | string | Font family key or CSS font string | `'system'` | `'system'`, `'mono'`, `'serif'`, or valid CSS font family name |
| `locked` | boolean | Canvas interaction lock state | `true` | Boolean |
| `snap` | boolean | Magnetic grid snapping (5% / 5px) | `true` | Boolean |
| `tz` | string | Global fallback timezone | `''` (local) | Valid IANA timezone string or empty |
| `bg` | string | Background color hex/rgb | theme default | Valid CSS color |
| `fg` | string | Foreground color hex/rgb | theme default | Valid CSS color |
| `accent` | string | Accent color hex/rgb | theme default | Valid CSS color |
| `agent` | string | WebMCP agent permission level | `'full'` | `'off'`, `'read'`, `'full'` |
| `sync` | object | Time sync configuration | `{...}` | `{ on: boolean, url: string, key: string, every: number }` |

---

### 2.3 Base Widget (`widgets[n]`)

All widgets share common layout and typographic properties:

| Field | Type | Description | Default | Validation / Constraints |
|---|---|---|---|---|
| `id` | string | Unique widget identifier | 6-char random string | Unique non-empty string |
| `type` | string | Widget kind | `'clock'` | One of `'clock'`, `'countdown'`, `'image'`, `'text'` |
| `x` | number | Left position as percentage of canvas | `25` | `0` to `100 - w` |
| `y` | number | Top position as percentage of canvas | `25` | `0` to `100 - h` |
| `w` | number | Width as percentage of canvas | `50` | `5` to `100` |
| `h` | number | Height as percentage of canvas | `30` | `5` to `100` |
| `fontSize` | number | Explicit standard CSS font size in pixels | Type-specific default | Clamped: min `10`, max `240` (images: min `50`, max `1200`) |
| `fg` | string | Optional custom foreground color | `''` (inherits) | Valid CSS color or empty |

---

### 2.4 Clock Widget (`type: 'clock'`)

| Field | Type | Description | Default | Validation / Constraints |
|---|---|---|---|---|
| `fontSize` | number | CSS font size in pixels | `72` | Standard CSS pixels; step: `4` or `8` |
| `tz` | string | Widget-specific IANA timezone | `''` (inherits) | Valid IANA timezone or empty |
| `label` | string | Explicit custom label text | `''` | String |
| `showTz` | boolean | Opt-in toggle to display timezone | `false` | Boolean; when false and label is empty, no timezone text renders |
| `h12` | boolean | 12-hour format with AM/PM | `false` | Boolean |
| `sec` | boolean | Display seconds digits | `true` | Boolean |
| `date` | string | Date format pattern or preset | `'MM-dd ddd'` | Preset pattern (`'MM-dd ddd'`, `'YYYY-MM-DD'`, `'MM/dd'`, `'ddd, MMM D'`, `'none'`) or custom pattern string |

---

### 2.5 Countdown Widget (`type: 'countdown'`)

| Field | Type | Description | Default | Validation / Constraints |
|---|---|---|---|---|
| `fontSize` | number | CSS font size in pixels | `64` | Standard CSS pixels; step: `4` or `8` |
| `to` | string | Target ISO date-time string | `now() + 3600s` | Valid ISO 8601 date-time |
| `duration` | number | Total duration in seconds | `3600` | Positive integer |
| `label` | string | Description label | `''` | String |

---

### 2.6 Text Widget (`type: 'text'`)

| Field | Type | Description | Default | Validation / Constraints |
|---|---|---|---|---|
| `fontSize` | number | CSS font size in pixels | `24` | Standard CSS pixels; step: `4` |
| `text` | string | Plain text content | `'Text'` | String (preserves whitespace/newlines) |

---

### 2.7 Image Widget (`type: 'image'`)

| Field | Type | Description | Default | Validation / Constraints |
|---|---|---|---|---|
| `fontSize` | number | CSS max-width/dimension in pixels | `320` | Standard CSS pixels; step: `16` |
| `src` | string | Image source URL or Data URI | `''` | `https://`, `http://`, or `data:image/` |
| `alt` | string | Alternative text / fallback caption | `''` | String |
| `fit` | string | CSS object-fit mode | `'contain'` | `'contain'` or `'cover'` |

---

## 3. State Migration & Normalization Rules

1. **Legacy `scale` to `fontSize` Migration**:
   - If `w.fontSize` is undefined:
     - If `w.scale` is defined (legacy scale factor from `0.2` to `5.0`):
       - `clock`: `w.fontSize = Math.round(w.scale * 72)`
       - `countdown`: `w.fontSize = Math.round(w.scale * 64)`
       - `text`: `w.fontSize = Math.round(w.scale * 24)`
       - `image`: `w.fontSize = Math.round(w.scale * 320)`
     - Else assign default `fontSize` for widget type.
   - Delete `scale` property from normalized widget objects.

2. **Legacy `date` Format Migration**:
   - If `w.date` is one of the legacy keywords:
     - `'long'` → `'MM-dd ddd'`
     - `'medium'` → `'MMM D, YYYY'`
     - `'short'` → `'MM/dd/YY'`
     - `'full'` → `'dddd, MMMM D, YYYY'`
     - `'none'` → `'none'`
   - Unrecognized non-empty values are treated as custom pattern strings.

3. **Timezone Display Default Migration**:
   - If `w.showTz` is undefined:
     - Default to `false` (satisfying FR-008: clocks must not display timezone city by default).
