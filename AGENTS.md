# Agent notes

- Read `ARCHITECTURE.md` first; follow its rules (imports point down, one write path `set()`, commands for every action, one module per panel).
- Constitution: `.specify/memory/constitution.md` — minimal, no automated tests, no dependencies, no build step.
- Verify changes in a browser: `python3 -m http.server` in the repo root, then exercise the change and reload to check it persisted.
- After changing imports, run `python3 tools/dsm.py`: no cycles, preload list complete; paste its matrix into ARCHITECTURE.md.
