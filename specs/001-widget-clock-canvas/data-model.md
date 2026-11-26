# Data Model: Widget Clock Canvas

One JSON document is the whole state. Full schema and defaults: [contracts/state.md](contracts/state.md).

## State

| Field | Type | Rule |
|---|---|---|
| `v` | int | format version, `1` |
| `settings` | Settings | |
| `widgets` | Widget[] | order = stacking order |

## Settings

| Field | Type | Default | Rule |
|---|---|---|---|
| `tz` | string | `""` | IANA zone; `""` = auto-detect; invalid → reject |
| `bg` | string | `#000` | CSS color |
| `fg` | string | `#fff` | CSS color |
| `agent` | enum | `full` | `off` / `read` / `full` |
| `sync.on` | bool | `false` | |
| `sync.url` | string | `""` | empty = hosting server |
| `sync.key` | string | `unixtime` | field in custom JSON response |
| `sync.every` | int (min) | `60` | clamp 1–1440 |

## Widget (common)

| Field | Type | Rule |
|---|---|---|
| `id` | string | unique; generated if missing |
| `type` | enum | `clock` / `countdown` / `image` / `text`; unknown → reject |
| `x, y, w, h` | number | % of viewport, clamped so the widget stays on-screen; `w, h` ≥ 5 |
| `fg` | string? | overrides `settings.fg` |
| `scale` | number | text scale, default `1`, clamp 0.2–5 |

## Widget options by type

| Type | Field | Default |
|---|---|---|
| clock | `tz` | `""` (= `settings.tz`) |
| clock | `label` | `""` |
| clock | `h12` | `false` |
| clock | `sec` | `true` |
| clock | `date` | `"long"` (`"none"`/`"short"`/`"medium"`/`"long"`/`"full"`) |
| countdown | `to` | now + 1 h (ISO date-time) |
| countdown | `label` | `""` |
| image | `src` | `""` (http/https URL) |
| image | `alt` | `""` |
| image | `fit` | `"contain"` (`"contain"`/`"cover"`) |
| text | `text` | `"Text"` |

## Runtime-only (never saved)

- `offset` (ms), `syncStatus` (`time`, `ok`, `error`), `edit` (bool).

## State transitions

- Commit: `input → normalize → state → save → render`. Invalid input throws; state unchanged.
- Countdown: running → done (`now ≥ to`), shows `0:00:00` and done style.
