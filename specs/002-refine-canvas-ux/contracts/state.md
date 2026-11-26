# Contract: State JSON

Used by `localStorage`, JSON export/import, the in-page JSON dialog, and WebMCP `get_state` / `set_state`.

## Default State

```json
{
  "v": 1,
  "settings": {
    "theme": "midnight",
    "bg": "#000000",
    "fg": "#ffffff",
    "accent": "#4af",
    "tz": "",
    "agent": "full",
    "sync": {
      "on": false,
      "url": "",
      "key": "unixtime",
      "every": 60
    }
  },
  "widgets": [
    {
      "id": "main",
      "type": "clock",
      "x": 0,
      "y": 0,
      "w": 100,
      "h": 100,
      "scale": 1,
      "tz": "",
      "label": "",
      "h12": false,
      "sec": true,
      "date": "long"
    }
  ]
}
```

## Schema & Compatibility Rules

1. **Backward Compatibility**:
   - Existing state JSON files without `"theme"` or `"accent"` are automatically given defaults (`"theme": "midnight"`, `"accent": "#4af"`).
   - If `"bg"` or `"fg"` differs from the preset defaults, `"theme"` is preserved as `"custom"`.
2. **Image Widget URLs**:
   - `src` supports standard web links (`https://...`, `http://...`) and Base64 image Data URLs (`data:image/...`).
3. **Validation**:
   - `normalize(input)` validates types, enums, numbers, and clamps coordinates.
   - Throws clear error messages on malformed input without corrupting current state.
4. **File Export**:
   - File download name remains `hclock.json`.
