# Bodyloop

**Bodyloop** is a minimalist, offline-first Progressive Web App (PWA) for a 100-day bodyweight circuit training program: 4 core exercises performed back to back (pull, legs, push, legs).

- **Live App:** https://makalekseev.github.io/bodyloop/
- **Languages:** Ukrainian (default) & English — switchable in Settings.
- **Changelog:** [CHANGELOG.md](CHANGELOG.md)

## Install on iPhone (Primary Way)

Installing as a Home Screen PWA is the primary way to use Bodyloop on iOS — no App Store required.

1. Open https://makalekseev.github.io/bodyloop/ in **Safari** (important — use Safari, not an in-app browser like Telegram or Slack).
2. Tap **Share** (the square icon with an upward arrow).
3. Select **Add to Home Screen** → **Add**.

A standalone **Bodyloop** icon will appear on your Home Screen. It opens full-screen without Safari's address bar, appears separately in the app switcher, and works completely offline.

## How to Train

1. Open **Home** each day — today's plan is ready (6 training days + stretch on day 7, with check-in tests on days 49 and 100).
2. Tap **Start workout** — the built-in timer guides you through warm-up, rounds (4 → 5 → 6 across the 100 days), rest intervals, and cool-down.
3. Rate the session at the end: three **Easy** ratings in a row and Bodyloop suggests stepping up your rep scheme.

**Good to know:**
- **Customize to your level:** tap any exercise in today's plan to swap variations (e.g., knee push-ups, Australian pull-ups, dips, lunges) or adjust reps.
- **Flexible schedule:** mark a day as **Rest** or **Sick** from Home without breaking your streak, or log past workouts manually in **Log**.
- **Built-in guide:** tap **?** on Home (or **How it works** in Settings) any time for a quick visual overview of the program rules.

## Tech Stack & Architecture

Bodyloop is intentionally built as a **zero-build, zero-dependency static site**:

- **HTML + CSS ([index.html](index.html)):** Single-document shell, custom CSS design tokens, safe-area insets (`viewport-fit=cover`, `100dvh`), iOS touch-action zoom prevention, non-blocking Google Fonts (`Inter`, `Unbounded`).
- **Vanilla JavaScript ([app.js](app.js)):** Complete state management, program logic, workout timer, Web Audio rest cues, Screen Wake Lock, i18n (`uk`/`en`), and UI rendering in one self-contained script.
- **PWA & Offline ([manifest.webmanifest](manifest.webmanifest), [sw.js](sw.js)):** Standalone mobile manifest + Service Worker using network-first ETag revalidation with a 2-second timeout fallback to cache for unreliable networks, plus automatic reload on app updates when idle.
- **Hosting:** GitHub Pages deployed directly from `main` (`.nojekyll` disables Jekyll processing).

## Data Storage & Privacy

- **Local-first & resilient:** Workout data lives on your device in `localStorage` (`bodyloop.v1`), automatically mirrored to `IndexedDB` (`bodyloop/kv`) with `navigator.storage.persist()` requested at startup. If `localStorage` is cleared or corrupted, state restores automatically from `IndexedDB`.
- **Backups & safety restore:** One-tap backup to iCloud Drive or Telegram via the Web Share API (`navigator.share`), with file download and clipboard fallbacks, gentle backup reminders, and an automatic emergency snapshot (`bodyloop.v1.backup`) saved before any import or reset.
- **Privacy:** Your workout logs, body weight, and check-in numbers never leave your device. Basic anonymous, cookie-free usage events are collected via Umami Cloud.

## Project Structure

```text
.
├── index.html              # App shell, theme tokens, CSS, Umami script
├── app.js                  # State, program logic, views, IndexedDB/backup, timers
├── sw.js                   # Service Worker (offline shell + font cache)
├── manifest.webmanifest    # PWA metadata & icons
├── icon-192.png            # App icon (192×192)
├── icon-512.png            # App icon (512×512)
├── icon-maskable-512.png   # Maskable icon (512×512)
├── apple-touch-icon.png    # iOS Home Screen icon
├── og-image.png            # Open Graph preview card (1200×630)
├── CHANGELOG.md            # Release history
├── AGENTS.md               # Repository conventions for AI agents
├── LICENSE                 # MIT license
└── .nojekyll               # Serve static assets as-is on GitHub Pages
```

## Local Development

No build step or package installation is needed. Serve the repository root with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.

When shipping code changes, keep `VERSION` in `app.js`, `CACHE` in `sw.js` (`bodyloop-vX.Y.Z`), and [CHANGELOG.md](CHANGELOG.md) updated in sync so installed PWAs pick up updates automatically and release history stays clear.
