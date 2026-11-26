# Data Model: Modern Swiss Canvas & Content-Adaptive Widgets

**Feature**: `004-modern-swiss-canvas`
**Date**: 2026-10-14
**Status**: Completed

## 1. State Entities & Schema

The application state persists in `localStorage.hclock` as a flat JSON structure (`v: 1`).

### 1.1 Root State (`AppRootState`)

| Field | Type | Required | Description |
|---|---|---|---|
| `v` | `1` | Yes | Schema version integer |
| `settings` | `SettingsObject` | Yes | Global canvas and application configuration |
| `widgets` | `Array<WidgetObject>` | Yes | Array of active widgets on the canvas |

---

### 1.2 Settings Object (`SettingsObject`)

| Field | Type | Default | Constraints | Description |
|---|---|---|---|---|
| `theme` | `string` | `'swiss-dark'` | `swiss-dark`, `swiss-light`, `slate`, `sand`, `midnight`, `light`, `custom` | Active theme preset |
| `font` | `string` | `'system'` | `'system'`, `'mono'`, `'serif'`, or valid CSS font-family string | Global typography family |
| `locked` | `boolean` | `true` | `true` or `false` | When true, edit gestures and controls are locked |
| `snap` | `boolean` | `true` | `true` or `false` | When true, widget positioning snaps to 5% increments |
| `tz` | `string` | `''` | Valid IANA time zone string or empty (falls back to local) | Default canvas time zone |
| `bg` | `string` | Derived | CSS color string | Background color (overridden by theme preset unless custom) |
| `fg` | `string` | Derived | CSS color string | Foreground/text color |
| `accent` | `string` | Derived | CSS color string | Accent highlight color |
| `border` | `string` | Derived | CSS color string | Hairline border color |
| `surface` | `string` | Derived | CSS color string | Card / widget surface color |
| `sync` | `SyncObject` | Object | `{ on: false, url: '', key: 'unixtime', every: 60 }` | NTP/HTTP time synchronization config |
| `agent` | `string` | `'full'` | `'off'`, `'read'`, `'full'` | WebMCP agent access policy |

---

### 1.3 Widget Object (`WidgetObject`)

All widgets share common positional, scaling, and identification properties, with type-specific attributes.

#### Common Properties

| Field | Type | Required | Default | Description |
|---|---|---|---|---|
| `id` | `string` | Yes | auto-generated 6-char id | Unique identifier |
| `type` | `string` | Yes | - | `'clock'`, `'countdown'`, `'image'`, or `'text'` |
| `x` | `number` | Yes | `25` | Canvas X coordinate (percent `0` to `100 - w%`) |
| `y` | `number` | Yes | `25` | Canvas Y coordinate (percent `0` to `100 - h%`) |
| `scale` | `number` | No | `1.0` | Relative visual scaling multiplier (`0.2` to `5.0`) |
| `fg` | `string` | No | `''` | Optional custom widget-specific text color |

#### Type-Specific Attributes

##### Clock Widget (`type === 'clock'`)
| Field | Type | Default | Description |
|---|---|---|---|
| `tz` | `string` | `''` | Specific IANA time zone (empty = global default) |
| `label` | `string` | `''` | Optional descriptive label (e.g. "ZURICH") |
| `h12` | `boolean` | `false` | `true` for 12-hour AM/PM, `false` for 24-hour |
| `sec` | `boolean` | `true` | `true` to display seconds |
| `date` | `string` | `'long'` | Date format: `'none'`, `'short'`, `'medium'`, `'long'`, `'full'` |

##### Countdown Widget (`type === 'countdown'`)
| Field | Type | Default | Description |
|---|---|---|---|
| `to` | `string` | ISO 8601 string | Target expiration timestamp |
| `duration` | `number` | `3600` | Duration in seconds used when resetting |
| `label` | `string` | `''` | Name or event description for the countdown |

##### Image Widget (`type === 'image'`)
| Field | Type | Default | Description |
|---|---|---|---|
| `src` | `string` | `''` | HTTP(S) URL or base64 data URI |
| `alt` | `string` | `''` | Accessible label / fallback text |
| `fit` | `string` | `'contain'` | Image scaling mode: `'contain'`, `'cover'` |

##### Text Widget (`type === 'text'`)
| Field | Type | Default | Description |
|---|---|---|---|
| `text` | `string` | `'Text'` | Display string |

---

## 2. Runtime UI Entities (Non-Persisted)

### 2.1 Toolbar Visibility State (`ToolbarState`)
- `status`: `'visible' | 'hidden'`
- `hovered`: `boolean` (pointer is over `#bar`)
- `nearTop`: `boolean` (pointer `clientY < 72px`)
- `idleTimer`: `number | null` (3000ms countdown timer to hide)

### 2.2 Toast Notification (`ToastMessage`)
- `id`: `number`
- `text`: `string`
- `duration`: `2500ms`
- `fadeTimer`: `number | null`
