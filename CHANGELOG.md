# Changelog

All notable changes to **Bodyloop** are documented in this file.
Format loosely follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and Semantic Versioning (`MAJOR.MINOR.PATCH`).

## [1.6.5] — 2026-12-17

### Changed
- Moved day-type switching inside the unified **Edit entry** sheet (`vLogSheet`) so day type, exercises, reps, and rating are all edited in one place; logged days in Diary (`vDaySheet`) now have a single **Edit entry** button + **Close**.

## [1.6.4] — 2026-12-17

### Changed
- Tapping a logged day in the Diary (`vDaySheet`) now opens a read-only history view showing the type badge, workout summary, full exercise + rep breakdown (or test numbers), and day photos; empty days still open directly to the day-type picker.
- Added confirmation dialogs before overwriting a logged workout with another day type (`dsReplace`) or deleting a logged workout entry (`clearDayConfirm`).

## [1.6.3] — 2026-12-17

### Changed
- Removed the hidden `target` ceiling from auto level-up (`levelUpReady`) and updated the “How it works” copy so three “easy” workouts in a row always suggest the next rep scheme (`S.base + 1`).

## [1.6.2] — 2026-12-17

### Changed
- Decluttered Settings by removing redundant base/target rep steppers and duplicate rest/warm-up/cool-down controls (already available directly on Home and in the Workout Editor), keeping the rest-end sound toggle under Program.

## [1.6.1] — 2026-12-17

### Added
- Mid-workout exercise swapping: tap the current exercise name during a workout (circuits or sets mode) to switch its variation and reps on the fly for the current and remaining rounds.
- Post-workout exercise editing: tap any exercise row inside the Log result sheet (`vLogSheet`) to change its variation for that day’s log entry without overwriting your future program defaults.

## [1.6.0] — 2026-12-17

### Changed
- Refreshed the customizable cool-down list around hip mobility and core basics: kept **Forward fold**, **Parallel bar knee raises**, and **Deep squat hold**; replaced chest/cat-cow/butterfly/twist/superman with **90/90 hip switches**, **Hip flexor lunge** (merged with lunge stretch), **Frog stretch**, and **Cossack squats**.

### Added
- Consistent dark-theme exercise illustrations (`img/cd-*.jpg`, precached offline in `sw.js`) shown as `46×46` tappable thumbnails in both the cool-down picker sheet and the live workout cool-down checklist.
- Technique preview modal (`vCdGuide`) with full illustration and localized form cues (`uk`/`en`) on thumbnail tap.

## [1.5.1] — 2026-12-13

### Added
- Quick camera button (`44×44`, `capture="environment"`) in the workout screen header so progress photos can be taken directly during rest pauses between rounds, with a live count badge (`1–3`) and 1-tap viewer access at `3/3`.

## [1.5.0] — 2026-12-11

### Added
- Optional **Progress photos** (*Фото прогресу*) block on the workout finish screen and in the Diary day sheet: up to 3 photos per day captured directly with the rear camera (`capture="environment"`), compressed client-side via `<canvas>` (max 1280 px JPEG), and stored strictly on-device in `IndexedDB` (`photos` store).
- Fullscreen photo viewer with prev/next navigation, native share (`navigator.share()`), and delete.
- **Progress photos** gallery and side-by-side **Before & after** (*До і після*) comparison overlay in the Progress tab.

## [1.4.4] — 2026-12-11

### Added
- Swipe-down-to-dismiss gesture for all bottom sheets (`.sheet`): drag down from the top grabber area or from `scrollTop === 0` with live finger tracking, velocity/distance threshold, and smooth spring-back when cancelled.

## [1.4.3] — 2026-12-11

### Fixed
- Prevented `.btn` elements from shrinking vertically inside scrollable `.sheet` flex containers (`flex-shrink: 0`), keeping the **Done** (*Готово*) button full height (56 px) in the cool-down sheet and other tall sheets.

## [1.4.2] — 2026-11-29

### Added
- Per-exercise duration, sets, and reps steppers for every enabled exercise in the customizable cool-down sheet (`COOLDOWNS` + `S.cooldownCfg`), synced with the live cool-down countdown timer and workout time estimate.

## [1.4.1] — 2026-11-29

### Added
- **Parallel bar knee raises** (*Підйом колін на брусах*) option in the customizable cool-down checklist (`COOLDOWNS`).

## [1.4.0] — 2026-11-29

### Added
- Customizable cool-down sheet (`vCooldownSheet`) accessible from Home, Workout Editor, and Settings, including **Superman hold** (*Човник / супермен*) and **Deep squat hold** (*Глибокий присід*) with configurable duration (1–20 min).
- Interactive cool-down checklist during workouts (`ss.phase === 'cooldown'`) with a built-in countdown timer (pause/resume, +30 s, audio cue on completion) for deep squat and other timed stretches.

## [1.3.0] — 2026-11-29

### Added
- Warm-up variation picker sheet (`vWarmupSheet`) accessible from Home, Workout Editor, and Settings: **Program default**, **Rowing machine** (*Гребний тренажер*), **Run or bike**, and **Jump rope**.
- Configurable warm-up duration (3–15 min) synced with the live warm-up timer, coaching cues, and estimated workout time.

## [1.2.7] — 2026-11-29

### Added
- Dismissible in-app **Add to Home Screen** install prompt when opened in a regular browser (`!standalone`): tailored hint for iOS Safari and 1-tap `beforeinstallprompt` install button on Android Chrome.
- Dark `color-scheme` meta/CSS for native iOS date pickers and scrollbars, plus `<link rel="canonical">`.
- `id` and `categories` fields in `manifest.webmanifest`.
- `AGENTS.md` repository rules and MIT `LICENSE`.

### Changed
- Clarified privacy note in Settings to reflect local-only workout data alongside anonymous, cookie-free usage analytics.
- Updated `README.md` project structure to include `og-image.png`, `CHANGELOG.md`, `AGENTS.md`, and `LICENSE`.

## [1.2.6] — 2026-11-29

### Added
- Branded 1200×630 Open Graph preview card (`og-image.png`) and Open Graph / Twitter Card (`summary_large_image`) meta tags in `index.html` for rich link previews in Telegram, iMessage, WhatsApp, and Slack.

## [1.2.5] — 2026-11-29

### Added
- In-app **What’s new** (`Що нового`) changelog bottom sheet accessible directly next to the version label in Settings (offline-ready, `uk`/`en`).

## [1.2.4] — 2026-11-29

### Added
- Anonymous, cookie-free usage analytics via Umami Cloud (`index.html`, `app.js`).
- Privacy-safe PWA events (`pwa_open`, `workout_start`, `workout_done`, `workout_log_manual`, `stretch_done`, `test_saved`, `help_open`, `intro_dismiss`, `backup_saved`, `level_up`, `lang_switch`) without sending personal data, weights, or workout logs.

## [1.2.3] — 2026-11-29

### Changed
- Isolated toast notifications into a dedicated `#toast` element outside `#app` so toast timers no longer re-render the page or drop keyboard/input focus.
- Added dirty-checking in `save()` (`lastSavedJson`) to eliminate redundant `localStorage` and `IndexedDB` writes on pure UI clicks; tapping the already active tab is now a no-op.
- Switched the 250 ms workout timer to run on-demand only while a workout is active in the foreground; suspended `AudioContext` after workouts, skipped `unlockAudio()` when sound is muted, deduplicated `wakeLock()` requests, and throttled `swReg.update()` checks.
- Switched Google Fonts loading to non-blocking (`media="print" onload="this.media='all'"`).
- Added a 2-second `AbortController` timeout to same-origin Service Worker network fetches so slow/flaky networks fall back immediately to cache, plus error handling on font requests.

### Fixed
- Preserved scroll position in `vStretch` (`data-scroll="stretch"`), stopped inheriting scroll position across different bottom sheets, reset scroll on program restart, and eliminated the `00:00` flash / double render on `visibilitychange` after rest ends.
- Fixed `selectExp()` losing focus and text selection right after copying fallback.

## [1.2.2] — 2026-11-29

### Fixed
- Stopped bottom sheets and toasts from replaying their open animations on in-sheet updates (such as switching exercise variations or tapping `+/−` reps).

## [1.2.1] — 2026-11-28

### Added
- Semantic patch version constant (`VERSION`) shown in Settings and synced 1-to-1 with the Service Worker cache name (`bodyloop-vX.Y.Z`).

### Fixed
- Disabled iOS double-tap zoom (`touch-action: manipulation`, `maximum-scale=1, user-scalable=no`) and pinch-to-zoom (`gesturestart`), fixing accidental zoom on rapid `+/−` stepper taps.
- Revalidated PWA assets via ETag (`cache: 'no-cache'`, `updateViaCache: 'none'`) and added automatic reload on Service Worker activation when idle so GitHub Pages updates arrive without waiting 10 minutes.

## [1.2.0] — 2026-11-28

### Added
- Home screen **?** button, dismissible **How Bodyloop works** intro card (`S.introSeen`), and full-screen **How it works** guide (`ui.overlay = 'help'`) with live plan numbers, Day 29 lunge adaptation, and dynamic target scheme text.
- **How it works** entry in Settings → Program, automatic `introSeen = true` migration for existing users with logged days, and preservation of `introSeen` on program restart.
- Dual local persistence: `IndexedDB` mirror (`bodyloop/kv`) alongside `localStorage` + `navigator.storage.persist()` with automatic recovery if `localStorage` is cleared or corrupted.
- One-tap backup via Web Share API (`navigator.share` for iCloud Drive / Telegram) with file download and clipboard fallbacks, plus periodic backup reminders (every 14 days or after midpoint/finish check-in tests).
- Automatic deep-cloned emergency backup (`bodyloop.v1.backup`) before import or reset, with one-tap restore in Settings → Data.

### Fixed
- Hardened state loading and JSON import with full schema validation and HTML escaping.
- Fixed iOS `AudioContext` resuming from `'interrupted'` state, weekly technique turn-off visibility across all 7 days, `repsOverride` clearing on `levelUp`/`setBase`, stale workout duration capping (3 h), manual log editing preserving actual totals and past dates, day-type switcher after rest/sick marks, live delta updates in test inputs, and `Escape` key closing modals/sheets.
- Set Ukrainian (`uk`) as the default app language regardless of device locale.

## [1.1.0] — 2026-11-28

### Added
- Initial public release of Bodyloop PWA on GitHub Pages (100-day bodyweight circuit tracker, timer, diary, progress & check-ins, Ukrainian/English UI, offline Service Worker, `.nojekyll`).
