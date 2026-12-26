# Project Planner

A small, local-first project timeline planner with a Timeline view, Project list, Settling appearance controls, CSV persistence, and an optional Electron desktop build.

## Requirements

- Node.js 20 or newer
- A modern browser for the web version
- Electron dependencies for the desktop version

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:5173/` in a browser. The app is also available directly from `index.html` or `planner.html` when a local server is not needed.

## Test

```bash
npm test
```

The check validates both planner pages, checks the inline JavaScript syntax, detects duplicate IDs, verifies required controls and export formats, and confirms that `index.html` and `planner.html` stay synchronized.

## Electron desktop app

```bash
npm run electron:dev
```

Create a Windows installer:

```bash
npm run package:win
```

The installer is written to `dist/`. The Electron entry point is `electron/main.mjs`; it loads the local planner without a server.

## Project structure

- `index.html` — primary planner page
- `planner.html` — synchronized standalone planner page
- `planner.csv` — clean starter CSV with timeline settings
- `electron/main.mjs` — Electron window setup
- `scripts/check-planner.mjs` — automated project checks
- `.github/workflows/main.yml` — GitHub Actions test workflow

## Data and persistence

The planner starts empty. Create projects in the Project list view. Browser drafts are stored in local storage. The Connect CSV flow can read and write a planner CSV when supported by the browser.

## Making UI changes

Keep `index.html` and `planner.html` synchronized after editing the planner. Run `npm test` before committing. Keep user-facing instructions in `MANUAL.md` and developer-facing changes in this README.
