## v0.2.1 — 2026-12-26

### Changed

- **Dependencies (Dependabot & Expo SDK 58)**:
  - Bumped `mermaid` (`^12.3.0` → `^12.4.1`), `test-renderer` (`^1.3.1` → `^1.3.3`), `@babel/eslint-parser` (`^8.1.2` → `^8.1.7`), `expo-sharing` (`~58.0.22` → `~58.0.24`), and `@react-navigation/native` (`^7.5.2` → `^7.5.3`) (#66, #67, #68, #69, #70).
  - Applied Expo SDK 58 patch updates for `expo-sqlite` (`~58.0.19` → `~58.0.20`) and `react-native-worklets` (`0.13.0` → `0.13.3`) to satisfy `expo-doctor`.
  - Bumped Android `versionCode` to `8`.

## v0.2.0 — 2026-12-13

### Added

- **Dual Human Physical Adepts (`350 ¥` each)**: Added `human-adept-m` (**Kenji "Kuzushi" Sato**) and `human-adept-f` (**Hana "Ukemi" Takahashi**) with full-body `765×1024` WebP portraits, distinct CyberRig skins/head glyphs (`'headband'` & `'bun-ribbon'`), and custom TTS voice profiles (#65).
- **Judo Mat Armor 20m Cycles & Active Mobility (`judo-mat-armor`)**: Added `'martial'` program category with 4 workouts (Full 20m Rings + 12kg KB + Grippers, Mat-Eve Grip-Safe 20m, 15m Minimal Floor & Towel, and 10m Active Mobility Flow) plus 13 curated Judo strength & mobility seed exercises (#65).
- **48h Mat-Day Grip-Fatigue Guard (`src/engine/disciplines.ts`)**: Added Settings discipline selector (`General Deck` / `Judo // Mat Armor`) & weekly dojo mat-day toggles that automatically swap heavy gripper/forearm work inside 48h while preserving mobility/stretching release (#65).
- **1-Tap Pre-Flex & Post-Flex Mobility in Session Logger**: Added `OPTIONAL PRE-FLEX // DYNAMIC PRIMER` (`prependWarmupWorkout` with `isWarmup: true`) and discipline-prioritized `judo-pre-flex` & `judo-post-flex` blocks (#65).

### Fixed

- **Additive Exercise Seed Sync**: Updated `seedExercisesIfEmpty()` so existing installs receive newly added seed exercises automatically on upgrade (#65).
- **Stale IDs & Rig Labels**: Fixed 6 stale exercise IDs in `plan.ts`/`trainers.ts` and swapped `orc-merc`/`human-soldier` CyberRig labels (#65).
- Bumped Android `versionCode` to `7`.

## v0.1.6 — 2026-12-12

### Changed

- **Dependencies (Dependabot & Expo SDK 58)**:
  - Bumped `vue` (`^3.5.46` → `^3.5.47`) and `prettier` (`^3.10.1` → `^3.10.2`) (#61, #62).
  - Applied Expo SDK 58 updates for `expo-dev-client` (`~58.0.22` → `~58.0.23`), `expo-file-system` (`~58.0.15` → `~58.0.18`), `expo-sqlite` (`~58.0.18` → `~58.0.19`), `expo-status-bar` (`~58.0.5` → `~58.0.6`), `react-native` (`0.88.1` → `0.88.2`), and `react-native-screens` (`~4.30.1` → `~4.31.0`) to satisfy `expo-doctor`.
  - Bumped Android `versionCode` to `6`.

## v0.1.5 — 2026-11-28

### Changed

- **Dependencies (Dependabot & Expo SDK 58)**:
  - Bumped `expo-splash-screen` (`~58.0.12` → `~58.0.14`) and `jest-expo` (`~58.0.14` → `~58.0.15`) (#58, #59).
  - Applied Expo SDK 58 patch updates for `expo-dev-client` (`~58.0.21` → `~58.0.22`) and `expo-file-system` (`~58.0.14` → `~58.0.15`) to satisfy `expo-doctor`.
  - Bumped `zustand` (`^5.0.16` → `^5.1.0`), `vue` (`^3.5.45` → `^3.5.46`), and `prettier` (`^3.9.10` → `^3.10.1`) (#60, #61, #62).
  - Bumped GitHub Actions in `.github/workflows/android-build.yml`: `actions/setup-java` (`v5` → `v6`), `gradle/actions/setup-gradle` (`v4` → `v6`), and `actions/upload-artifact` (`v4` → `v7`) (#55, #56, #57).
  - Bumped Android `versionCode` to `5`.

## v0.1.4 — 2026-11-21

### Changed

- **Dependencies (Dependabot & Expo SDK 58)**:
  - Bumped `expo` (`~58.0.23` → `~58.0.26`) (#48, #54).
  - Bumped `@react-navigation/native` (`^7.5.1` → `^7.5.2`) and `@react-navigation/native-stack` (`^7.20.0` → `^7.21.1`) (#47, #50, #54).
  - Bumped `@babel/core` (`^7.29.0` → `^7.29.13`) and `eslint` (`^10.14.0` → `^10.15.0`) (#46, #49, #54).
  - Bumped Android `versionCode` to `4` (#54).

## v0.1.3 — 2026-11-20

### Added

- **Settings About Card & Version Footer**: Added a collapsible **About ShadowTrain** card (version/build, MIT license, open-source stack, and Source Code / Docs links) plus a centered `ShadowTrain vX.Y.Z` footer at the bottom of Settings (matching ShadowList).
- **GitHub Actions Android APK & Release Pipeline**: Replaced EAS cloud workflow with native `ubuntu-latest` Gradle builds (`arm64-v8a` preview APKs with PR download comments, docs-only PR `paths-ignore`, and automated GitHub Releases on `v*.*.*` tags) (#51).

## v0.1.2 — 2026-11-19

### Changed

- **Dependencies (Dependabot & Expo SDK 58)**:
  - Bumped `expo/expo-github-action` from `v8` to `v9` in `.github/workflows/eas-build.yml` (#39, #45).
  - Bumped `vue` (`3.5.44` → `3.5.45`), `react-native-paper` (`5.15.3` → `5.15.4`), `mermaid` (`12.2.0` → `12.3.0`), and `@babel/eslint-parser` (`8.0.7` → `8.1.2`) (#41, #42, #43, #44, #45).
  - Applied Expo SDK 58 patch updates for `expo-dev-client` (`~58.0.21`), `expo-file-system` (`~58.0.14`), and `expo-sqlite` (`~58.0.18`) to satisfy `expo-doctor` (#45).
  - Added `react-native-svg` to `.github/dependabot.yml` ignore list (pinned to `15.16.0` by Expo SDK 58; closed incompatible #40) (#45).

## v0.1.1 — 2026-11-03

### Added

- **Documentation & Status Badges**: Added `README.md` with CI, GitHub Pages Docs, MIT License, and Version badges, implementation status table (`M0`–`M9`), and 8-stage CI pipeline reference (#2).
- **VitePress Docs & GitHub Pages**: Expanded `docs/index.md` with Mermaid build roadmap and milestone table, added `docs/ci-and-testing.md` and `docs/coverage.md` (embedding LCOV report at `/shadowtrain/coverage/index.html`), and configured GitHub Pages deployment in `.github/workflows/ci.yml` (#2).
- **Component Testing (CT) & Coverage Thresholds**: Added `src/__tests__/components.ct.test.tsx` (`npm run test:ct`) covering `CyberpunkCard`, `HomeScreen`, `ExercisesScreen`, `ProgressScreen`, `SettingsScreen`, and `SessionLoggerScreen`, and raised global Jest coverage thresholds to 80% (#2).
- **Local CI, Linting, Formatting & Pre-Commit Hook**:
  - Added 8-stage local CI pipeline `scripts/ci-local.sh` (`npm run ci` / `npm run ci:quick`) running Gitleaks, ESLint, Prettier, TypeScript strict check, Expo Config introspection, Expo Doctor (20/20 checks), Jest coverage, and VitePress build (#2).
  - Added `.githooks/pre-commit` (`npm run hooks:install`) enforcing staged Gitleaks scan, Neural Deck v5.1 header verification, ESLint, Prettier, `tsc --noEmit`, and Jest coverage (#2).
  - Configured ESLint 10 (`eslint.config.mjs`), Prettier (`.prettierrc`), and `.github/dependabot.yml` (#2).
  - Updated `AGENTS.md` to enforce mandatory human-in-the-loop PR review before squash merging (#2).

## v0.1.0 — 2026-11-02

### Added

- **M0 Scaffold**: Bootable React Native 0.88 + Expo SDK 58 app shell with TypeScript 7 strict mode (#1).
- **Cyberpunk Theme System**: 5 Shadowrun themes (_Fixer's Notebook_, _Stuffer Shack_, _Decker's Den_, _Cyber Blue_, _Fiddler's Green_) with `useAppTheme` and `useThemeStyles` hooks (#1).
- **Core Navigation & Surfaces**: Tab navigation across `HomeScreen`, `ExercisesScreen`, `ProgressScreen`, `SettingsScreen`, and modal `SessionLoggerScreen`, plus `CyberpunkCard` component (#1).
- **Operator Profile Store**: Zustand `useProfileStore` defaulting to minimalist personal kit (`kettlebell`, `rings`, `bodyweight`, `hand_gripper`, `jump_rope`, `stretching`) and `fixedKettlebellWeight: 16` (#1).
