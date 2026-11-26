# Implementation Plan: Widget Clock Canvas

**Branch**: `001-widget-clock-canvas` | **Date**: 2026-10-06 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-widget-clock-canvas/spec.md`

## Summary

A single static `index.html` (inline CSS + plain JS, no dependencies) that renders a full-screen
widget canvas from one JSON state. Widgets: clock, countdown, image, text. One aligned
per-second tick, optional time-server offset, localStorage persistence, JSON
export/import/editor, and WebMCP tools gated by an access setting.

## Technical Context

**Language/Version**: HTML5, CSS (container queries), JavaScript ES2022

**Primary Dependencies**: none

**Storage**: browser localStorage (key `hclock`)

**Testing**: none (constitution IV); manual verification via [quickstart.md](quickstart.md)

**Target Platform**: evergreen desktop and mobile browsers; static hosting or `file:`

**Project Type**: single-page static web app

**Performance Goals**: first paint < 1 s; one render pass per second; idle CPU ≈ 0

**Constraints**: < 50 KB total; offline after load; WCAG AA; no build step

**Scale/Scope**: one user, tens of widgets, one file

## Constitution Check

| Principle | Status |
|---|---|
| I. Minimal | PASS: one file, zero deps, only spec'd widgets, forms replaced by JSON editor |
| II. High Performance | PASS: aligned tick, cached formatters, CSS scaling, no rAF loop |
| III. Stable | PASS: single validated commit path, invalid input never applied, sync failure keeps last offset |
| IV. No Waste | PASS: no tests, one `normalize`, one `commit`, terse docs |
| V. Simple and Elegant | PASS: flat state, plain functions, no classes or framework |

Re-check after Phase 1: PASS, no violations.

## Project Structure

### Documentation (this feature)

```text
specs/001-widget-clock-canvas/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── state.md
│   └── webmcp-tools.md
└── tasks.md            # /speckit-tasks
```

### Source Code (repository root)

```text
index.html              # entire app: markup, <style>, <script>
```

Script sections, in order: defaults + `normalize` → storage + `commit` → time (`now`, sync) →
render (widgets, tick) → edit (drag, keyboard, toolbar, JSON dialog, import/export) → WebMCP.

**Structure Decision**: single file at repo root, served as-is by any static host.
