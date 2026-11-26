# Research: Widget Clock Canvas

## R1. Delivery format

- Decision: one `index.html` with inline CSS and JS. No libraries, fonts, or build.
- Rationale: FR-001, SC-002 (<50 KB), constitution I/V.
- Alternatives: separate .css/.js files (extra requests, no gain); framework (size, deps).

## R2. Tick scheduling

- Decision: one shared `setTimeout` aligned to the next second boundary (`1000 - now % 1000`);
  re-render all time widgets in one pass. Re-render immediately on `visibilitychange` when the
  page becomes visible. One cached `Intl.DateTimeFormat` per widget, rebuilt only on config
  change.
- Rationale: no drift, no stutter (SC-007), zero work between ticks; browsers throttle hidden
  tabs anyway.
- Alternatives: `setInterval(1000)` (drifts, skipped seconds); `requestAnimationFrame` (60×
  more work).

## R3. Time sync

- Decision: offset = `serverMs + rtt/2 - Date.now()` (`rtt` measured around the fetch); all
  displays use `Date.now() + offset`.
  - Default source: `HEAD` same-origin with `cache: "no-store"`, read the `Date` header (1 s
    resolution → ±0.5 s, matches SC-003).
  - Custom source: `GET` URL; body is either a bare number or JSON whose top-level field
    `sync.key` holds epoch time. Values `< 1e11` are seconds, otherwise ms.
  - On failure: keep previous offset (0 initially), record error, retry next interval.
  - On `file:` protocol with no custom URL: sync is skipped and status says so.
- Rationale: `Date` is not readable cross-origin (not a CORS-safelisted header), hence the body
  format for custom sources.
- Alternatives: NTP/WebSocket (not available / needs server); multi-sample sub-second probing
  of `Date` (more code, beyond target).

## R4. Layout and scaling

- Decision: widgets are absolutely positioned; `x, y, w, h` in % of viewport. Each widget is a
  CSS size container; text uses container units (`cqmin`) so it fills the box without JS
  measurement.
- Rationale: FR-008, no resize handlers, no layout thrash.
- Alternatives: CSS grid snapping (less freedom); JS fit-text (reflow cost).

## R5. Editing

- Decision: pointer events for drag (body = move, corner handle = resize); keyboard: arrows move
  1%, Shift+arrows resize 1%. Values clamped to 0–100 so widgets stay on-screen. Settings and
  widget options edited in a `<dialog>` with a `<textarea>` holding the full state JSON.
- Rationale: clarification Q4; native dialog gives focus trapping and Esc for free.

## R6. State validation

- Decision: one `normalize(input)` function: fills defaults, drops unknown fields, coerces/clamps
  numbers, throws on wrong types or unknown widget type. Used by load, import, JSON editor, and
  agent tools. Commit = `normalize → assign → save → render`.
- Rationale: FR-009/FR-012/FR-014; single path, no duplication (constitution IV).

## R7. Persistence

- Decision: `localStorage["hclock"]` written on every commit inside `try/catch`; on failure show
  a one-time "settings won't persist" notice. Multiple tabs: last write wins.
- Rationale: changes are infrequent; no debounce needed.

## R8. WebMCP

- Decision: `const mc = document.modelContext ?? navigator.modelContext`. If present and
  `settings.agent !== "off"`, register tools via `mc.registerTool({name, description,
  inputSchema, annotations, execute}, {signal})`. `execute` returns a string (JSON text). On
  access change, abort the controller and re-register. Read-only mode registers only
  `get_state`.
- Rationale: API moved to `document.modelContext` (July 2026 draft); Chrome origin trial
  149–156 still accepts `navigator`. Tools are removed via `AbortSignal`.
- Sources: developer.chrome.com/docs/ai/webmcp/imperative-api;
  mcpplaygroundonline.com/blog/what-is-webmcp.

## R9. Accessibility

- Decision: semantic `<button>`s with labels; visible `:focus-visible` outline; widgets are
  focusable in edit mode with `aria-label`; time text not in a live region (FR-016); toolbar
  reachable by keyboard; `prefers-reduced-motion` respected (no animations used anyway);
  default theme meets WCAG AA contrast.
