# Architecture

Native ES modules and plain CSS, served as static files. `index.html` holds the taskbar and welcome markup and loads `main.js`; everything else is built from the modules. `index.html` also lists every module as `modulepreload`, so the browser fetches them all at once instead of one import level at a time; keep that list complete (`python3 tools/dsm.py` checks it).

```
core/    stable building blocks shared by panels and shell
  dom.js        $, el, text, isTyping, stage
  format.js     dates, hours, pad
  align.js      the 9 alignment positions
  theme.js      palettes, fonts, applyTheme()
  store.js      saved state, prefs + migrations, set(), ui flags
  commands.js   one table: buttons [data-cmd], keys, key hints, Present lock
  pop.js        the popover and its form controls (+ pop.css)
  base.css      tokens, reset, controls
panes/   one file per panel (+ its CSS)
  clock.js  timer.js  pic.js  notes.js
  size.js       shared text sizing ("Fit") for readouts
  index.js      the panel list: mounts, normalizes saved panel state, draws, fits
shell/   everything around the panels
  layout.js     Tile and Free: order, grid, snapping, drag / resize
  taskbar.js    tabs (show / hide, reorder) and the Tile / Free buttons
  prefs.js      Preferences popover
  style.js      each panel's Style popover
  present.js    Present mode, full screen, idle hiding
  view.js       draw(): the one render pipeline; tick(): live readouts
fonts/   the wordmark script font, subset to "Welcome to Hclass" (OFL)
main.js  wiring: buttons, keyboard, first draw, the 200 ms tick
```

## Rules

1. **Imports point down only.** `core` ← `panes` / `shell` ← `main`. Panels import only `core/` and `panes/size.js`. Nothing imports `shell/view.js` except `main.js`; the store reaches it through `onDraw`. The module graph has no cycles (see the matrix below).
2. **One write path.** Change state, then `set(patch?)` saves and redraws. Draw functions read state; they never save.
3. **Each feature owns its part of the saved state** and fills in / validates it when it loads: prefs in `store.js`, layout in `layout.js`, timer in `timer.js`, notes and picture in their panels, per-panel style / visibility / order in `panes/index.js`.
4. **Every user action is a command** (`command(id, key, run, allowedInPresent)`). Buttons use `data-cmd="id"`; their titles get the key hint automatically. In Present only commands marked for it run; pointer edits (drag, paste, drop) check `ui.presenting`, and the tabs, Tile, Free and Style controls are hidden by `shell/present.css`.
5. **A panel is one module** exporting `{ id, name, sized, options, align?, tools?, body, init?, render?, tick?, measure?, fit? }`. CSS lives next to it.

### Add a panel

1. Write `panes/<id>.js` (+ `.css`) exporting the object above. Register its commands with `command()`.
2. Add it to the list in `panes/index.js`, and its stylesheet and `modulepreload` line to `index.html`.
3. Add a `band-<id>` color to each palette in `core/theme.js`.

The tab, the Style popover, the 1–9 key, the saved state and the palette swatch follow from the list.

### Add an action

`command('id', 'k', run)` in the module that owns the behavior, and `data-cmd="id"` on its button if it has one.

## Design Structure Matrix

Regenerate with `python3 tools/dsm.py`; it exits with an error on an import cycle or a module missing from the preload list.

Rows depend on (import) the columns marked `x`. Everything sits below the diagonal: no module depends on one above it, so there are no cycles and each layer can change without touching the ones below.

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 `core/align` | ■ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 `core/format` |  | ■ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 `core/dom` |  |  | ■ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 `core/theme` |  |  | x | ■ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 `core/store` | x | x |  | x | ■ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 `core/commands` |  |  |  |  | x | ■ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 `core/pop` | x |  | x |  |  |  | ■ |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 `panes/size` |  |  |  | x | x |  |  | ■ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 `panes/clock` |  | x | x |  | x |  |  | x | ■ |  |  |  |  |  |  |  |  |  |  |  |
| 10 `panes/notes` |  |  | x |  | x | x |  | x |  | ■ |  |  |  |  |  |  |  |  |  |  |
| 11 `panes/pic` |  |  | x |  | x | x |  | x |  |  | ■ |  |  |  |  |  |  |  |  |  |
| 12 `panes/timer` |  | x | x |  | x | x | x | x |  |  |  | ■ |  |  |  |  |  |  |  |  |
| 13 `panes/index` | x |  | x |  | x |  |  | x | x | x | x | x | ■ |  |  |  |  |  |  |  |
| 14 `shell/layout` |  |  | x |  | x | x |  |  |  |  |  |  | x | ■ |  |  |  |  |  |  |
| 15 `shell/prefs` |  | x | x | x | x | x | x |  |  |  |  |  | x |  | ■ |  |  |  |  |  |
| 16 `shell/present` |  |  | x |  | x | x | x |  |  |  |  |  |  |  |  | ■ |  |  |  |  |
| 17 `shell/style` |  |  | x |  | x |  | x | x |  |  |  |  | x |  |  |  | ■ |  |  |  |
| 18 `shell/taskbar` |  |  | x |  | x | x |  |  |  |  |  |  | x | x |  |  |  | ■ |  |  |
| 19 `shell/view` |  |  |  | x | x |  | x |  |  |  |  |  | x | x |  | x |  | x | ■ |  |
| 20 `main` |  |  | x |  |  | x | x |  |  |  |  |  |  |  | x | x | x |  | x | ■ |

Before the restructure the app was one 1,250-line file; split mechanically into modules, its DSM had one five-module cycle (`present → pop → render → layout → present`, plus `pop ↔ timer`).

### Feature → files

| Change | Files |
| --- | --- |
| Clock face, date line | `panes/clock.js`, `panes/clock.css` |
| Timer, Set popover, sound | `panes/timer.js`, `panes/timer.css` |
| Picture | `panes/pic.js`, `panes/pic.css` |
| Notes | `panes/notes.js`, `panes/notes.css` |
| Tile / Free / grid / drag | `shell/layout.js`, `shell/layout.css` |
| Tabs, Free hold-to-stack | `shell/taskbar.js`, `shell/taskbar.css` |
| Present, idle hiding | `shell/present.js`, `shell/present.css` |
| Preferences | `shell/prefs.js` (+ `core/theme.js` for palettes) |
| A new key or button | the owning module's `command()` |

### Kept on purpose

- `localStorage`, fullscreen and `AudioContext` failures are swallowed: private mode, quota and browser policy are not errors.
- The picture is saved under its own key so an image too big for the quota can't take the rest of the settings with it.
- `panes/size.js` mirrors a few CSS ratios (caption, bar, ring gap, AM/PM); its comment lists them.
- `base.css` repeats the default palette so the first paint isn't unstyled before the modules run.

## Verify

No automated tests (see `.specify/memory/constitution.md`). Serve the folder (`python3 -m http.server`) and exercise the panels, layouts, popovers, Present and a reload.
