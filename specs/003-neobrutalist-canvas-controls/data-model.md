# Data Model: Neo-Brutalist Canvas Controls & Layout Alignment

One JSON document persists the entire canvas state in localStorage (`hclock`). Full schema: [contracts/state.md](contracts/state.md).

## State Schema

| Field | Type | Rule |
|---|---|---|
| `v` | int | Version, `1` |
| `settings` | Settings | Global canvas settings |
| `widgets` | Widget[] | Array of widgets in DOM stacking order |

## Settings Entity

| Field | Type | Default | Description / Constraints |
|---|---|---|---|
| `theme` | string | `"midnight"` | Preset theme ID (`midnight`, `paper`, `nord`, `amber`, `light`, `rose`, `custom`) |
| `font` | string | `"mono"` | Font family preset (`"mono"`, `"system"`, `"serif"`) or custom font string |
| `locked` | boolean | `true` | When true, canvas is display-only: drag, resize, and hover controls disabled |
| `snap` | boolean | `true` | When true, drag/resize coordinates snap to 5% magnetic grid steps |
| `bg` | string | `#000000` | Canvas background CSS color |
| `fg` | string | `#ffffff` | Canvas foreground text, border, and shadow CSS color |
| `accent` | string | `#38bdf8` | Highlight and accent CSS color |
| `tz` | string | `""` | IANA time zone; `""` = auto-detected browser zone |
| `agent` | enum | `full` | `off` / `read` / `full` |
| `sync.on` | boolean | `false` | Time synchronization flag |
| `sync.url` | string | `""` | Time server URL |
| `sync.key` | string | `unixtime` | Key name in custom JSON sync responses |
| `sync.every` | int | `60` | Sync interval in minutes, clamp 1–1440 |

## Widget Entity

| Field | Type | Rule |
|---|---|---|
| `id` | string | Unique 6-character alphanumeric identifier |
| `type` | enum | `clock` / `countdown` / `image` / `text` |
| `x, y, w, h` | number | % of viewport, clamped to stay on-screen (`w, h` ≥ 5; `x, y` within `0` to `100 - w/h`) |
| `scale` | number | Text size scaling multiplier, clamp `0.2`–`5.0` |
| `fg` | string? | Optional widget foreground color override |

### Type-Specific Fields

| Type | Field | Default | Description |
|---|---|---|---|
| clock | `tz` | `""` | Time zone override |
| clock | `label` | `""` | Text label |
| clock | `h12` | `false` | 12-hour vs 24-hour mode |
| clock | `sec` | `true` | Seconds visibility |
| clock | `date` | `"long"` | `"none"` / `"short"` / `"medium"` / `"long"` / `"full"` |
| countdown | `to` | now + 1 h | Target ISO date-time string |
| countdown | `duration` | `3600` | Original duration in seconds (used by `[RESET]` action) |
| countdown | `label` | `""` | Label text |
| image | `src` | `""` | HTTP/HTTPS URL or Base64 Data URL |
| image | `alt` | `""` | Descriptive text |
| image | `fit` | `"contain"` | `"contain"` / `"cover"` |
| text | `text` | `"Text"` | Plain text content |

## Runtime State (Not Persisted)

- `activeWidgetId`: Currently focused or selected widget ID for alignment tools.
- `offset`: Time offset in milliseconds derived from time sync.
- `edit`: Active edit mode state.
- `barActive`: Hover/activity indicator for toolbar display.

## State Transitions

1. **Lock Toggle**:
   - `toggleLock()` → toggles `settings.locked`. When locked, edit mode is disarmed and hover controls are suppressed. Saved to `localStorage`.
2. **Countdown Reset**:
   - `resetCountdown(widgetId)` → computes `nextTo = new Date(Date.now() + (w.duration || 3600) * 1000).toISOString()`, updates widget `to`, commits state.
3. **Widget Scale Step**:
   - `stepWidgetScale(widgetId, delta)` → updates `w.scale = clamp(w.scale + delta, 0.2, 5.0)`, commits state.
4. **Alignment Operations**:
   - `centerWidget(widgetId, axis)` → computes center coordinate based on viewport width/height minus widget dimensions, clamps, commits state.
5. **Magnetic Grid Snapping**:
   - When `settings.snap` is true, raw pointer coordinates during drag/resize are quantized: `val = Math.round(val / 5) * 5`.
