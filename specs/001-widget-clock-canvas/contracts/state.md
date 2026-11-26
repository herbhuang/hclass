# Contract: State JSON

Used by localStorage, export/import files, the in-page JSON editor, and agent `set_state`.
Field rules: [../data-model.md](../data-model.md).

## Default state

```json
{
  "v": 1,
  "settings": {
    "tz": "",
    "bg": "#000",
    "fg": "#fff",
    "agent": "full",
    "sync": { "on": false, "url": "", "key": "unixtime", "every": 60 }
  },
  "widgets": [
    { "id": "main", "type": "clock", "x": 0, "y": 0, "w": 100, "h": 100, "scale": 1,
      "tz": "", "label": "", "h12": false, "sec": true, "date": "long" }
  ]
}
```

## Compatibility

- Unknown fields are dropped; missing fields are defaulted.
- `v` greater than supported: load what validates, ignore the rest.
- Export filename: `hclock.json`.

## Custom time source response

Either a bare number, or a JSON object with a top-level numeric field named by `settings.sync.key`.
Epoch seconds (`< 1e11`) or milliseconds. Must be CORS-readable.
