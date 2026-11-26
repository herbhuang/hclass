# Quickstart: Widget Clock Canvas

## Run

- Local file: open `index.html` in a browser (sync falls back to device time).
- Hosted: `python3 -m http.server 8000` in repo root → <http://localhost:8000>.

## Verify (manual, per constitution)

1. Fresh load: full-screen clock, correct local time and zone, ticks every second (US1).
2. `F` toggles full screen. `E` toggles edit mode; no controls visible when off.
3. Edit mode: add clock, countdown, image, text; drag to move, corner to resize; arrows /
   Shift+arrows with keyboard; delete one (US2).
4. Open JSON editor: set second clock `tz` to `Asia/Tokyo`, `h12: true`; apply → updates.
   Enter broken JSON → error shown, canvas unchanged (SC-004a).
5. Countdown `to` = 10 s ahead → reaches `0:00:00` and done state.
6. Reload → identical. Export → Reset → Import → identical (SC-005).
7. Hosted: set `sync.on: true` → status shows last sync and offset (US1-4).
8. Payload: `index.html` < 50 KB (SC-002). Performance panel at idle: one short task per
   second (SC-007).
9. Keyboard only: every control reachable with visible focus (SC-006).
10. WebMCP (Chrome origin trial / flag): agent lists tools, `add_widget` countdown appears;
    set `agent: "read"` → `add_widget` gone; `"off"` → no tools. Other browsers: no errors.

Contracts: [state.md](contracts/state.md), [webmcp-tools.md](contracts/webmcp-tools.md).
