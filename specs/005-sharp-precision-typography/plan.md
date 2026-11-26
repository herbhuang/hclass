# Implementation Plan: Sharp Precision Typography & Grid Refinements

**Branch**: `005-sharp-precision-typography` | **Date**: 2026-10-14 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/005-sharp-precision-typography/spec.md`

## Summary

Refine hclock's aesthetic and typographic engine by:
1. Enforcing strict rectilinear geometry across all UI elements (`border-radius: 0px`).
2. Migrating widget scaling from arbitrary multiplier scales (`--s`) to explicit standard CSS pixel font sizes (`fontSize: number` representing `px`).
3. Stabilizing numeral rendering across all font families by enforcing OpenType tabular figures (`tabular-nums` / `"tnum" 1`) and DOM isolation of the AM/PM designation to eliminate horizontal jitter during second transitions.
4. Implementing a pure JavaScript tokenized date formatter supporting standard tokens (`YYYY`, `MM`, `dd`, `ddd`, etc.) for presets (`MM-dd ddd`, `YYYY-MM-DD`, etc.) and user-defined custom patterns.
5. Making timezone display strictly opt-in (`showTz: false` by default), eliminating default city name display ("Chicago") while allowing full multi-timezone configuration.

All modifications remain 100% self-contained in `index.html` with zero external dependencies.

## Technical Context

**Language/Version**: HTML5, Modern CSS3, Vanilla ES6 JavaScript (zero build step)  
**Primary Dependencies**: None (Standard Web APIs: `Intl.DateTimeFormat`, `localStorage`, `dialog`, WebMCP)  
**Storage**: Browser `localStorage` (key: `hclock`)  
**Testing**: Direct manual verification in browser per Constitution Principle IV (No Waste: no automated test frameworks)  
**Target Platform**: Evergreen desktop browsers (Chrome, Edge, Safari, Firefox)  
**Project Type**: Single-file web application (`index.html`)  
**Performance Goals**: Time tick formatting and render in < 1ms; 0 layout shifts (CLS = 0); idle cost ~0  
**Constraints**: 100% self-contained in `index.html`; zero external runtime dependencies; backwards compatibility for existing `localStorage` data  
**Scale/Scope**: 1 file (`index.html`), ~1150 lines of code  

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Requirement | Assessment | Status |
|---|---|---|---|
| **I. Minimal** | Build only what is required; zero unjustified dependencies; delete unused code | Zero external libraries added. Standard native APIs (`Intl`, DOM, CSS) used exclusively. Legacy `--s` multiplier code removed. | **PASS** |
| **II. High Performance** | Avoid needless allocation; idle cost near zero; 60fps responsiveness | Date pattern formatter uses regex token lookup with native `Intl` caches. Tabular nums handled at GPU/text layout level. AM/PM separation eliminates DOM repositioning. | **PASS** |
| **III. Stable** | Deterministic; no crashes on bad input; fail safe | Pattern formatter falls back cleanly on invalid tokens; font sizes clamped between 10px and 240px; unknown timezones rejected safely. | **PASS** |
| **IV. No Waste** | No automated tests; single source of truth; terse documentation | Zero test files or test dependencies. Correctness verified through manual execution per [quickstart.md](quickstart.md). Single-file architecture maintained. | **PASS** |
| **V. Simple & Elegant** | Top-to-bottom readability; flat data structures; plain functions | Flat widget data model. Plain helper functions (`formatDatePattern`, `build`, `render`, `normalize`). | **PASS** |

**Gate Result**: PASS (Zero constitutional violations).

## Project Structure

### Documentation (this feature)

```text
specs/005-sharp-precision-typography/
├── plan.md              # This file (/speckit-plan output)
├── research.md          # Phase 0 research decisions
├── data-model.md        # Phase 1 data entities and migration schema
├── quickstart.md        # Phase 1 manual validation guide
├── contracts/           # Phase 1 interface contracts
│   ├── state-schema.json # JSON schema for serialized application state
│   ├── webmcp-tools.md   # WebMCP tool declarations and schema updates
│   └── ui-contracts.md   # CSS styling, DOM structure, and token definitions
└── tasks.md             # Phase 2 output (/speckit-tasks command)
```

### Source Code (repository root)

```text
.
├── index.html           # Single-file application (CSS, HTML, JS)
├── specs/               # Specifications and implementation plans
└── .specify/            # Speckit governance and templates
```

**Structure Decision**: Retain the clean single-file `index.html` architecture. All CSS style updates, state schema normalization, UI controls, and formatting logic reside in `index.html`.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

*No constitutional violations. Table left empty.*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|---|---|---|
| None | N/A | N/A |
