# Data Model: Refine Canvas UX & Theming

One JSON document constitutes the entire persistent state, stored in localStorage (`hclock`). Full schema and defaults: [contracts/state.md](contracts/state.md).

## State

| Field | Type | Rule |
|---|---|---|
| `v` | int | format version, `1` |
| `settings` | Settings | Global configuration |
| `widgets` | Widget[] | Array of widgets in DOM stacking order |

## Settings

| Field | Type | Default | Rule |
|---|---|---|---|
| `theme` | string | `"midnight"` | `"midnight"` / `"paper"` / `"nord"` / `"amber"` / `"light"` / `"rose"` / `"custom"` |
| `bg` | string | `#000` | CSS background color |
| `fg` | string | `#fff` | CSS default foreground color |
| `accent` | string | `#4af` | CSS accent color (focus rings, active highlights) |
| `tz` | string | `""` | IANA zone; `""` = auto-detect; invalid → reject |
| `agent` | enum | `full` | `off` / `read` / `full` |
| `sync.on` | bool | `false` | Time sync active flag |
| `sync.url` | string | `""` | empty = hosting server |
| `sync.key` | string | `unixtime` | field in custom JSON response |
| `sync.every` | int (min) | `60` | clamp 1–1440 |

## ThemePreset (Catalog Entity)

Catalog of built-in color themes defined in [contracts/themes.md](contracts/themes.md).

| Field | Type | Description |
|---|---|---|
| `id` | string | Unique preset key (e.g. `midnight`, `nord`) |
| `name` | string | Human-readable label (e.g. "Midnight OLED", "Nord Slate") |
| `bg` | string | Canvas background CSS color |
| `fg` | string | Primary text & digit CSS color |
| `accent` | string | Accent highlight and focus ring CSS color |

## Widget (Common)

| Field | Type | Rule |
|---|---|---|
| `id` | string | Unique ID; generated (alphanumeric 6-char) if missing |
| `type` | enum | `clock` / `countdown` / `image` / `text` |
| `x, y, w, h` | number | % of viewport, clamped so widget stays on-screen; `w, h` ≥ 5; `x, y` clamped to `100 - w/h` |
| `fg` | string? | Optional custom color; if omitted, inherits `--fg` |
| `scale` | number | Content scale multiplier, default `1`, clamp 0.2–5 |

## Widget Options by Type

| Type | Field | Default | Rule / Description |
|---|---|---|---|
| clock | `tz` | `""` | Empty = `settings.tz` or local browser zone |
| clock | `label` | `""` | Descriptive label |
| clock | `h12` | `false` | 12-hour vs 24-hour cycle |
| clock | `sec` | `true` | Show seconds display |
| clock | `date` | `"long"` | `"none"` / `"short"` / `"medium"` / `"long"` / `"full"` |
| countdown | `to` | now + 1 h | ISO 8601 date-time string |
| countdown | `label` | `""` | Descriptive label |
| image | `src` | `""` | HTTP/HTTPS URL or Base64 Data URL (`data:image/*;base64,...`) |
| image | `alt` | `""` | Accessible description for screen readers |
| image | `fit` | `"contain"` | `"contain"` / `"cover"` |
| text | `text` | `"Text"` | Plain text content |

## Runtime-Only State (Not Persisted)

- `offset`: number (ms) calculated from time sync.
- `edit`: boolean (edit mode active toggle).
- `dragActive`: boolean (drop target highlight indicator).
- `armed`: timeout ID for reset confirmation button.

## State Transitions & Actions

1. **Preset Selection**:
   - `setTheme(themeId)` → copies preset `bg`, `fg`, `accent` to `settings`, sets `settings.theme = themeId`, calls `commit()`.
2. **File Drop (Image)**:
   - User drops image file → validation checks MIME (`image/*`) and size (≤ 2 MB) → converted to Base64 Data URL → new `image` widget appended at drop coordinates → `commit()`.
3. **Text Paste**:
   - User presses paste when no input/dialog is active → text extracted from clipboard → new `text` widget created at viewport center → `commit()`.
4. **Visual Settings Save**:
   - User submits visual settings dialog → form values validated → applied to `state.settings` → `commit()`.
5. **Commit Pipeline**:
   - `input → normalize → state → save to localStorage → render()`. If normalization fails, throws error and leaves existing state unchanged.
