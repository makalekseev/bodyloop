# Bodyloop — Agent Rules

Bodyloop is a zero-build, zero-dependency static PWA hosted on GitHub Pages from `main`.

## Constraints
- Keep zero build steps and zero runtime dependencies; preserve existing CSS design tokens in `index.html`.
- Localize every user-facing string in Ukrainian (default) and English via `T(uk, en)`, `L(obj)`, and `P(n, uk[3], en[2])`.
- Keep workout logs, weights, and check-ins strictly on-device (`localStorage` + `IndexedDB`); never send personal/log fields to Umami `track()`.

## Architecture Invariants
- `save()` dirty-checks `lastSavedJson` before writing `localStorage`/`IndexedDB`; keep pure UI clicks write-free.
- `toast()` renders into `#toast` outside `#app` so toasts never reset input focus or keyboard state.
- Call `navigator.share()` synchronously inside click handlers to keep iOS Safari user activation.
- Resume `AudioContext` whenever `actx.state !== 'running'` (covers iOS `'interrupted'` state); run the 250 ms workout timer only while `S.session` is active in the foreground.
- Pass all loaded/imported state through `sanitizeState()` and escape dynamic strings with `esc()`.

## Release Checklist (every code push)
1. Bump `VERSION` and prepend an entry to `CHANGELOG` in `app.js`.
2. Match `CACHE = 'bodyloop-vX.Y.Z'` in `sw.js`.
3. Add the matching release section to `CHANGELOG.md`.
4. Verify with `node --check app.js && node --check sw.js` and Playwright on `iPhone 13` (`uk` + `en`, 0 `pageerror`, touch targets ≥ 44 px, contrast ≥ 4.5:1) before pushing to `main`.
