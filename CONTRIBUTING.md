# Contributing to Monsoon Archimedes

Thank you for contributing to **Monsoon Archimedes**!

## Development Setup

1. Clone or open the repository locally (`index.html` runs directly in any modern browser without a build step).
2. Make focused, cleanly scoped changes to HTML, CSS, or vanilla JS modules under `js/`.
3. Preserve all existing module boundaries (`MA.levels`, `MA.physics`, `MA.GameRenderer`, `MA.audio`, `MA.UIManager`, `MA.app`).

## Running Automated Tests

Before opening a pull request, run the zero-dependency Node verification suite:

```bash
npm test
```

## Pull Request Guidelines

- Keep commits small, descriptive, and focused on a single improvement or fix.
- Verify there are no console errors, syntax issues, or regressions across Levels 1–3.
