<!--
Sync Impact Report
- Version: template → 1.0.0 (initial ratification)
- Principles: I. Minimal, II. High Performance, III. Stable, IV. No Waste, V. Simple and Elegant
- Added sections: Constraints, Workflow, Governance
- Removed sections: none
- Deferred TODOs: none
-->
# hclock Constitution

## Core Principles

### I. Minimal

- Build only what the current feature requires. No speculative options, hooks, or abstractions.
- Every dependency MUST justify its cost; prefer the standard library.
- Delete unused code, files, and config immediately.

### II. High Performance

- Hot paths MUST avoid needless allocation, I/O, polling, and work per tick.
- Prefer event-driven updates over busy loops; idle cost MUST be near zero.
- Choose the simplest fast solution; no micro-optimization that harms clarity without measured gain.

### III. Stable

- Behavior MUST be deterministic and predictable; no crashes on bad input or missing resources.
- Fail fast and loudly at boundaries; never silently corrupt state.
- Breaking changes require an explicit version bump.

### IV. No Waste (NON-NEGOTIABLE)

- No automated tests. Correctness is verified by running the program.
- No redundancy: one source of truth per fact, no duplicated logic, no defensive layers for
  impossible states.
- No verbal bloat: comments only where intent is non-obvious; docs, specs, and messages stay terse.

Rationale: tests, duplication, and prose are maintenance cost; this project trades them for
small surface area and direct verification.

### V. Simple and Elegant

- Code MUST read top to bottom with obvious names and shallow nesting.
- Prefer flat data and plain functions over class hierarchies and indirection.
- If a design needs explaining, simplify the design.

## Constraints

- Plans and tasks MUST NOT include test tasks, test files, or test frameworks.
- Specs and plans stay short: requirements and decisions only, no restating.

## Workflow

- Implement → run → verify by observation → commit.
- Review asks: can anything be removed? Is it fast? Is it stable?

## Governance

- This constitution overrides all other practices and templates (including any default test
  requirements).
- Amendments: edit this file, bump version, update Last Amended.
- Versioning: MAJOR = principle removed or redefined; MINOR = principle or section added;
  PATCH = wording.
- Every plan MUST pass a constitution check; any added complexity MUST be justified in the plan.

**Version**: 1.0.0 | **Ratified**: 2026-10-06 | **Last Amended**: 2026-10-06
