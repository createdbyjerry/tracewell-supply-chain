# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-08

First tagged release. Brings the repo up to the createdbyjerry house standard. The prototype looks and behaves as before.

### Added
- `package.json` with the standard `start`, `tokens:build`, `tokens:check` and `tokens:watch` scripts.
- `.github/workflows/ci.yml` (token check on pushes to `main` and pull requests) and `.github/workflows/pages.yml` (deploys `main` to GitHub Pages through GitHub Actions).
- `.editorconfig`, `.nvmrc` (Node 24), `LICENSE` (MIT) and this changelog.
- `docs/screenshot.png` and `docs/og-image.png`, plus a meta description, theme-color, Open Graph tags and an SVG favicon on both pages.
- Palette (`--twsc-c-`), spacing, type scale, size, z-index and motion tokens, so `twsc.css` uses tokens instead of raw values.
- Media overrides in `tokens.json`: a shorter app bar below 900px, and zero-length transitions for `prefers-reduced-motion`.
- Design system page: every token group rendered live from `tokens/tokens.json`, light and dark palettes, spacing, radius and shadow previews, a full token table, and working examples of each component built from the prototype's own classes.

### Changed
- Restored the dotfiles the web upload stripped: `github/` → `.github/`, `gitignore` → `.gitignore`, `nojekyll` → `.nojekyll`.
- `tokens.json` → `tokens/tokens.json`, converted from the `shared`/`themes` format to the house `groups`/`media` format. Tokens keep the `--twsc-` prefix and now carry the standard group prefixes (for example `--twsc-primary` → `--twsc-color-primary`, `--twsc-float-gap` → `--twsc-space-float`, `--twsc-panel-width` → `--twsc-size-panel`, `--twsc-float` → `--twsc-shadow-float`).
- `scripts/build-tokens.mjs` replaced with the house compiler. It writes only `tokens.css`, under the standard header, and fails on duplicate names, unknown references, self references and cycles.
- The dark theme moved from generated CSS into `twsc.css`: `#twsc-root[data-theme="dark"]` swaps each semantic token for its `--twsc-color-dark-*` twin.
- Flat `assets/` split into `assets/css/` (`tokens.css`, `twsc.css`, `design-system.css`), `assets/js/` (`twsc.js`, `design-system.js`) and `assets/images/`.
- `design-system.html` → `design-system/index.html`; its inline styles moved to `design-system.css`.
- `twsc.js` is now an ES module.
- The minimap and the traceability heading use classes instead of inline `style` attributes.
- Graph edges glow with the theme's accent instead of a hard-coded light-theme violet.
- README rewritten to the house template, including why the widget keeps the `--twsc-` prefix and `#twsc-root` scoping.

### Removed
- `github/workflows/build-tokens.yml`, which committed `tokens.css` to `main` from CI.
- Webflow leftovers: Webflow comments, the duplicated reset block in `twsc.css`, and the code path for host-supplied widget markup. The `#twsc-root` isolation reset stays, because embedding still needs it.
- `console.warn`; a missing `#twsc-root` is now reported with `console.error`.

[1.0.0]: https://github.com/createdbyjerry/tracewell-supply-chain/releases/tag/v1.0.0
