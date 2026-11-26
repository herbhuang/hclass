# Contract: State JSON

Persistent state document stored in browser `localStorage.hclock`.

## Default State

```json
{
  "v": 1,
  "settings": {
    "theme": "midnight",
    "font": "mono",
    "locked": true,
    "snap": true,
    "bg": "#000000",
    "fg": "#ffffff",
    "accent": "#38bdf8",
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
      "x": 20,
      "y": 30,
      "w": 60,
      "h": 40,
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

## Schema Extensions & Defaults

1. **`font`**:
   - String specifying the active font family. Default: `"mono"`.
   - Allowed values: `"mono"` | `"system"` | `"serif"` | custom font-family string.
2. **`locked`**:
   - Boolean specifying whether the canvas is locked from direct interactions. Default: `true`.
3. **`snap`**:
   - Boolean specifying whether magnetic grid snapping is active. Default: `true`.
4. **`countdown.duration`**:
   - Integer representing duration in seconds used to re-arm the timer on `[RESET]`. Default: `3600`.
5. **Backward Compatibility**:
   - Missing fields in existing saved states receive the defaults above during `normalize()`.
