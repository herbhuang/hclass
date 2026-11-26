# Hclass

A clock, timer, picture and notes board for the classroom wall. Tile the panels or arrange them freely, pick a palette, then present.

Plain HTML, CSS and JavaScript modules: no build step, no dependencies. Settings are kept in the browser's `localStorage`.

## Use

| Key | Action |
| --- | --- |
| Space · R · + · U | Timer: start / pause · reset · add a minute · set |
| 1 – 4 | Show / hide a panel (in taskbar order) |
| T · G · S | Tile (columns, rows, matrix) · Free layout · Stack |
| N · D | Notes · next palette |
| P · F · Esc | Present · full screen · leave |

Paste or drop an image to show it in the Picture panel; small images (QR codes) stay sharp.

## Run locally

ES modules don't load from `file://`, so serve the folder:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy

Any static host serves the repository root as is.

- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / root.
- **Cloudflare Pages:** connect the repository, leave the build command empty, output directory `/`.
- **Cloudflare Workers:** `wrangler.jsonc` serves the folder as static assets (`.assetsignore` keeps docs and tooling out). Connect the repository under Workers → Import a repository with no build command, or run `npx wrangler deploy`.

## Code

See [ARCHITECTURE.md](ARCHITECTURE.md) for the module map and the rules that keep it untangled.

## License

[MIT](LICENSE)

The wordmark uses [Playwrite England Joined](https://fonts.google.com/specimen/Playwrite+GB+J) (SIL Open Font License, `fonts/OFL.txt`), subset to the letters it shows.
