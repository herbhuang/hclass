# Contract: WebMCP Tools

Registered on `document.modelContext ?? navigator.modelContext` when available.
Every tool `execute` returns a string: the resulting state as JSON, or `Error: <reason>`.
All changes go through the same commit path as user edits.

| Tool | Access | Input | Effect |
|---|---|---|---|
| `get_state` | read, full | `{}` | returns state |
| `set_state` | full | `{ state: object }` | replaces whole state |
| `add_widget` | full | `{ widget: object }` (`type` required) | appends; returns new `id` and state |
| `update_widget` | full | `{ id: string, patch: object }` | shallow-merges patch |
| `remove_widget` | full | `{ id: string }` | removes widget |
| `update_settings` | full | `{ patch: object }` | merges into settings (`sync` merged one level) |

- `agent: "off"`: nothing registered. `"read"`: only `get_state`.
- `get_state` carries `annotations: { readOnlyHint: true }`.
- Changing `settings.agent` (by anyone) re-registers immediately.
- Input schemas are JSON Schema; widget/state shape per [state.md](state.md).
