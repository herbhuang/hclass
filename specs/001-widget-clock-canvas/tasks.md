---

description: "Task list for Widget Clock Canvas"
---

# Tasks: Widget Clock Canvas

**Input**: Design documents from `/specs/001-widget-clock-canvas/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: None (constitution IV). Each phase ends with a manual check from
[quickstart.md](quickstart.md).

**Organization**: Grouped by user story. Everything lives in `index.html`, so tasks are sequential
(no [P]). Script section order is fixed by plan.md: defaults + `normalize` → storage + `commit` →
time → render → edit → WebMCP.

## Format: `[ID] [P?] [Story] Description`

- **[Story]**: US1–US4 from spec.md

---

## Phase 1: Setup

- [X] T001 Create `index.html` at repo root: `<!doctype html>`, `lang="en"`, charset, viewport,
  `<title>hclock</title>`, empty `<style>`, `<main id="canvas" aria-label="Clock canvas">`, and one
  `<script type="module">`. No external resources.

---

## Phase 2: Foundational

**⚠️ Blocks all stories**

- [X] T002 In `index.html` script, write `defaults()` returning the default state from
  contracts/state.md, with `settings.tz` = `Intl.DateTimeFormat().resolvedOptions().timeZone`,
  and `widgetDefaults[type]` per data-model.md (clock: `tz ""`, `label ""`, `h12 false`,
  `sec true`, `date "long"`; countdown: `to` now + 1 h ISO, `label ""`; image: `src ""`,
  `alt ""`, `fit "contain"`; text: `text "Text"`).
- [X] T003 In `index.html` script, write `normalize(input)` (research R6): input must be an object
  or throw; drop unknown fields; default missing ones; `v` = 1; `tz` invalid IANA → detected (check
  with `try { new Intl.DateTimeFormat("en", {timeZone}) }`); `agent` ∈ `off`/`read`/`full`;
  `sync.every` "clamp 1–1440"; widget `type` must be `clock`/`countdown`/`image`/`text` else throw
  `Unknown widget type`; `id` "unique; generated if missing"; `w, h` "≥ 5"; `x, y, w, h` clamped
  so the widget stays within 0–100; `scale` "default `1`, clamp 0.2–5"; `date` ∈
  `none`/`short`/`medium`/`long`/`full`; `fit` ∈ `contain`/`cover`; image `src` must be
  http/https or `""`. Returns a new object; never mutates input.
- [X] T004 In `index.html` script, write `load()` (read `localStorage.hclock`, parse, normalize,
  fall back to `defaults()` on any error) and `commit(next)` = `state = normalize(next); save();
  render(); onCommit hooks`. `save()` writes JSON in `try/catch`; on first failure show the
  one-time notice "Settings won't persist in this browser" in a `role="status"` element (R7).

**Checkpoint**: state can be loaded, validated, and saved.

---

## Phase 3: User Story 1 - Full-screen local clock (P1) 🎯 MVP

**Goal**: correct local time, full screen, configurable format, optional sync.

**Independent Test**: quickstart steps 1, 2 (F key), 7.

- [X] T005 [US1] In `index.html` `<style>`: `html,body` 100% size, no margin/scroll,
  `background: var(--bg)`, `color: var(--fg)`, system UI font, `font-variant-numeric:
  tabular-nums`; `.w` absolute, `container-type: size`, display flex centered, overflow hidden;
  `.w .t` font-size `calc(22cqmin * var(--s))`; `.w .d`, `.w .l` smaller (`calc(7cqmin *
  var(--s))`); `:focus-visible` 3px outline; default colors meet WCAG AA.
- [X] T006 [US1] In `index.html` script, write `now()` = `Date.now() + offset` and `render()`:
  set `--bg`/`--fg` from settings; diff `#canvas` children by widget `id` (create/remove/reuse
  elements, keep DOM order = `widgets` order); set `left/top/width/height` in `%`, `--s` = scale,
  optional `color`. For `clock`: build and cache per widget one `Intl.DateTimeFormat` for time
  (`hour12: h12`, seconds if `sec`, `timeZone: tz || settings.tz`) and one for date
  (`dateStyle: date`, omitted if `"none"`), rebuilt only when those options change. Time text is
  in a plain element, never a live region (FR-016); widget has `aria-label` with label and zone.
- [X] T007 [US1] In `index.html` script, write `tick()` (R2): update text of all time widgets
  from one `now()` value, then `setTimeout(tick, 1000 - now() % 1000)`. On `visibilitychange` to
  visible, clear the timeout and call `tick()` immediately.
- [X] T008 [US1] In `index.html` script, write `sync()` (R3): skip if `!settings.sync.on`; if
  `sync.url` empty and `location.protocol === "file:"`, set status "No server (local file)" and
  return; else measure `t0`, fetch (`HEAD` same-origin `location.href` with `cache: "no-store"`
  and read `Date` header, or `GET sync.url` and read a bare number or JSON field `sync.key`;
  `< 1e11` = seconds), `t1`; `offset = serverMs + (t1 - t0) / 2 - t1`; record `{time, ok,
  error}`. On error keep the previous offset. Schedule every `sync.every` minutes; reschedule
  on commit when `sync` changes.
- [X] T009 [US1] In `index.html`, add global key handler: `F` toggles
  `document.documentElement.requestFullscreen()` / `document.exitFullscreen()` (ignored while
  typing in inputs or the dialog). Add a full-screen `<button>` with `aria-label` in the toolbar
  container (shown in US2 edit mode; for now always reachable by Tab and visually hidden until
  focused/hovered). Show the sync status text next to it.
- [X] T010 [US1] Boot in `index.html`: `state = load(); render(); tick(); sync();`.

**Checkpoint**: MVP — open `index.html`, see correct ticking clock (quickstart 1, 2, 7).

---

## Phase 4: User Story 2 - Widget canvas (P2)

**Goal**: add, move, resize, delete widgets; countdown, image, text, other-zone clocks.

**Independent Test**: quickstart steps 2 (E key), 3, 5.

- [X] T011 [US2] In `index.html` `render()`: add renderers for `countdown` (`H:MM:SS` remaining
  from `now()`, `days` prefix when ≥ 24 h; at `now ≥ to` show `0:00:00` and add class `done`,
  styled with reduced opacity and a label "Done"), `image` (`<img>` with `src`, `alt`,
  `object-fit: fit`, `loading="lazy"`, `decoding="async"`; on `error` or empty `src` show the alt
  text placeholder), `text` (text content, wraps, `white-space: pre-wrap`). Countdowns update in
  `tick()`.
- [X] T012 [US2] In `index.html`: toolbar `<nav aria-label="Toolbar">` with buttons Edit,
  Add Clock, Add Countdown, Add Image, Add Text, Full screen, JSON, Export, Import, Reset.
  Add/delete/JSON/Export/Import/Reset visible only when `edit` is true. `E` key and the Edit
  button toggle `edit`; `body.edit` class shows widget outlines; no editing controls are visible
  when off (US2-4). Add buttons commit a new widget at `x 25, y 25, w 50, h 30` with type
  defaults and focus it.
- [X] T013 [US2] In `index.html` edit mode: each widget gets `tabindex="0"`, `role="group"`,
  `aria-label` "<type> widget", a delete `<button aria-label="Delete widget">`, and a corner
  resize handle. Pointer events with `setPointerCapture` (R5): drag body moves, drag handle
  resizes; convert px deltas to % of `innerWidth/innerHeight`; update element styles live
  during drag and `commit()` once on `pointerup`. Keyboard on focused widget: arrows move 1%,
  Shift+arrows resize 1%, Delete/Backspace removes; each commits. Clamping comes from
  `normalize`.

**Checkpoint**: quickstart 3 and 5 pass.

---

## Phase 5: User Story 3 - Save, export, import (P3)

**Goal**: persistence plus JSON export/import/editor/reset.

**Independent Test**: quickstart steps 4, 6.

- [X] T014 [US3] In `index.html`: `<dialog id="json" aria-labelledby>` with heading, `<textarea
  spellcheck="false" aria-label="State JSON">` filled with `JSON.stringify(state, null, 2)` on
  open, Apply and Close buttons, and `<p role="alert">` for errors. Apply: `JSON.parse` +
  `commit`; on throw show the message (naming the problem) and leave state unchanged (FR-012,
  SC-004a); on success close.
- [X] T015 [US3] In `index.html`: Export creates a `Blob` of the state JSON and downloads
  `hclock.json` via a temporary `<a download>`. Import uses a hidden `<input type="file"
  accept="application/json,.json">`; read text, parse, `commit`; errors shown in the same alert
  element (opened in the dialog). Reset asks via `confirm`-free inline flow: second press within
  3 s confirms (button text changes to "Confirm reset"), then `commit(defaults())`.

**Checkpoint**: quickstart 4 and 6 pass.

---

## Phase 6: User Story 4 - AI agent control via WebMCP (P4)

**Goal**: tools per contracts/webmcp-tools.md, gated by `settings.agent`.

**Independent Test**: quickstart step 10.

- [X] T016 [US4] In `index.html` script, write `registerTools()`: `mc = document.modelContext ??
  navigator.modelContext`; return if absent. Abort the previous `AbortController`; if
  `settings.agent === "off"` return. Register `get_state` (`annotations: { readOnlyHint: true }`)
  always; if `"full"` also `set_state {state}`, `add_widget {widget}` (`type` required),
  `update_widget {id, patch}` (shallow merge), `remove_widget {id}`, `update_settings {patch}`
  (merge, `sync` merged one level). Each with JSON Schema `inputSchema` and description.
  `execute` builds the next state, calls `commit`, returns `JSON.stringify(state)` (add_widget
  also returns the new `id`); on error returns `"Error: " + message`. Pass `{ signal }` as the
  second argument. Wrap registration in `try/catch` so unsupported browsers never error.
- [X] T017 [US4] In `index.html`: call `registerTools()` at boot and in `commit` when
  `settings.agent` changed.

**Checkpoint**: quickstart 10 passes (or no errors in non-WebMCP browsers).

---

## Phase 6b: Widget form (follow-up)

- [X] T020 [US2] In `index.html`: `<dialog id="wd">` form built from `FIELDS[type]` + `scale`;
  opened by ✎ button or Enter on a focused widget in edit mode; time zone input uses a
  `<datalist>` from `Intl.supportedValuesOf('timeZone')`; countdown `to` uses
  `datetime-local` (local time → ISO); Save calls `patch`, errors shown in `#wd-err`.

---

## Phase 7: Polish

- [X] T018 Review `index.html` against constitution: remove dead code, duplicate logic, and
  unnecessary comments; confirm no animations (reduced motion), size `wc -c index.html` < 50 KB
  (SC-002).
- [X] T019 Run quickstart.md steps 1–10 by hand in Chrome and one other browser, including
  keyboard-only pass (SC-006) and idle performance check (SC-007).

---

## Dependencies

- Setup → Foundational → US1 → US2 → US3 → US4 → Polish.
- US3 and US4 depend only on Foundational + US1 render; US2 toolbar (T012) hosts the US3
  buttons, so do US2 before US3.

## Parallel Opportunities

None: single file. Work sequentially in task order.

## Implementation Strategy

1. T001–T010: MVP clock; verify and stop if desired.
2. Add US2, US3, US4 one at a time, verifying each with its quickstart steps.
3. Polish.
