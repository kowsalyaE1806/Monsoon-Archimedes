# Changelog

## v1.1.0 — Hardening, Accessibility, & Expanded Verification

- **Accessibility & PWA**: Added `prefers-reduced-motion` support, `<noscript>` fallback, `aria-live="polite"` HUD banners, synchronized `aria-hidden` dialog state, and manifest `scope`/`categories`.
- **Cross-Browser & Input Safety**: Added `drawRoundedRectPath` fallback for Canvas2D `roundRect`, `dt` upper-bound clamping in physics, `AudioContext.dispose()` lifecycle cleanup, `localStorage` schema validation, and `pagehide` input reset.
- **Documentation & Governance**: Added `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `docs/LEVEL_DESIGN.md`, and GitHub issue/PR templates.
- **Tests**: Added `tests/levels.test.js` and `tests/audio.test.js` alongside `tests/physics.test.js` and `tests/ui.test.js`.

## v1.0.0 — Initial Release & Polish

- **Core Engine & Physics**: Implemented dual-wheel spring-damper suspension, 5-station Archimedes buoyancy, hydrodynamic drag, water currents, and bidirectional floating platform/obstacle interactions.
- **Three Playable Levels**: Built `Rainy Roads` (Level 1), `Flooded Village` (Level 2), and `Monsoon Survival` (Level 3).
- **Audio & Visuals**: Added procedural Web Audio rain ambience, pentatonic soundtrack, dynamic engine/water audio, parallax monsoon scenery, waterline displacement ripples, and Hydro Surge pontoon glow.
- **Accessibility & Input Safety**: Added keyboard `:focus-visible` outlines, dialog ARIA roles, `touch-action: none` mobile controls, and automatic input clearing / auto-pause on tab hide or window blur.
- **Testing & CI**: Added zero-dependency Node physics and UI verification tests (`npm test`) and GitHub Actions CI + GitHub Pages configuration (`.nojekyll`, `manifest.webmanifest`).
