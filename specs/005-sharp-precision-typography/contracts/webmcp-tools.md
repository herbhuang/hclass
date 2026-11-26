# WebMCP Tool Contracts: Sharp Precision Typography

**Feature Branch**: `005-sharp-precision-typography`  
**Date**: 2026-10-14  
**Status**: Completed  

---

## Overview

The application exposes tools to browser-based AI agents via the WebMCP interface (`window.modelContext` / `navigator.modelContext`). This contract documents changes to tool input parameters and descriptions reflecting the new typography, date format, and timezone features.

---

## Tool Definitions

### 1. `get_state`
- **Description**: Returns current canvas state: settings and array of widgets (`clock`, `countdown`, `image`, `text`).
- **Read-Only**: `true`
- **Parameters**: None `{}`
- **Returns**: Serialized JSON string matching `contracts/state-schema.json`.

---

### 2. `set_state`
- **Description**: Replaces entire application state.
- **Read-Only**: `false`
- **Parameters**:
  - `state` (object, required): Full state object matching `contracts/state-schema.json`.
- **Returns**: Updated serialized state JSON string.

---

### 3. `add_widget`
- **Description**: Adds a new widget to canvas.
- **Read-Only**: `false`
- **Parameters**:
  - `widget` (object, required):
    - `type` (string, required): `'clock' | 'countdown' | 'image' | 'text'`
    - `x`, `y`, `w`, `h` (number, optional): Position and size in % of canvas.
    - `fontSize` (number, optional): CSS font size in pixels (default: `72` for clock, `64` for countdown, `24` for text, `320` for image width).
    - `fg` (string, optional): Foreground color.
    - Type-specific fields:
      - `clock`: `tz` (string), `label` (string), `showTz` (boolean), `h12` (boolean), `sec` (boolean), `date` (string token pattern or preset).
      - `countdown`: `to` (ISO 8601 string), `duration` (seconds), `label` (string).
      - `image`: `src` (URL/data URI), `alt` (string), `fit` (`'contain' | 'cover'`).
      - `text`: `text` (string).
- **Returns**: JSON string `{ "id": "<new-id>", "state": <state-object> }`.

---

### 4. `update_widget`
- **Description**: Shallow-merges patch into widget identified by `id`.
- **Read-Only**: `false`
- **Parameters**:
  - `id` (string, required): ID of widget to update.
  - `patch` (object, required): Subset of widget fields to merge (e.g. `{ "fontSize": 80, "date": "MM-dd ddd", "showTz": true }`).
- **Returns**: Updated serialized state JSON string.

---

### 5. `remove_widget`
- **Description**: Deletes widget identified by `id`.
- **Read-Only**: `false`
- **Parameters**:
  - `id` (string, required): ID of widget to remove.
- **Returns**: Updated serialized state JSON string.

---

### 6. `update_settings`
- **Description**: Shallow-merges patch into settings object.
- **Read-Only**: `false`
- **Parameters**:
  - `patch` (object, required): Settings properties to update (`theme`, `font`, `locked`, `snap`, `tz`, `bg`, `fg`, `agent`, `sync`).
- **Returns**: Updated serialized state JSON string.
