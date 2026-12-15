# Tracewell Supply Chain

An interactive graph that traces natural gas from well pad to end use, for anyone who needs to see the carbon intensity, methane and throughput behind each stage of a supply chain.

[![CI](https://github.com/createdbyjerry/tracewell-supply-chain/actions/workflows/ci.yml/badge.svg)](https://github.com/createdbyjerry/tracewell-supply-chain/actions/workflows/ci.yml)
[![Pages](https://github.com/createdbyjerry/tracewell-supply-chain/actions/workflows/pages.yml/badge.svg)](https://createdbyjerry.github.io/tracewell-supply-chain/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![Tracewell Supply Chain screenshot](docs/screenshot.png)

**Live demo:** https://createdbyjerry.github.io/tracewell-supply-chain/
**Design system:** https://createdbyjerry.github.io/tracewell-supply-chain/design-system/

## Features
- **Trace any stage.** Select a well pad, processing plant, pipeline or genset and its full upstream and downstream lineage lights up; everything else dims.
- **Node inspector.** Carbon intensity, methane intensity, co-produced CO2, throughput and status for the selected stage, plus clickable upstream and downstream paths and the data source behind each figure, with its last and next refresh.
- **Two views.** *Well pad to data center* follows gas from five well pads to five gensets; *Well pad flow* shows separators, a cooler, sales meters and produced water on a single pad.
- **A real canvas.** Drag to pan, scroll to zoom, drag nodes, fit to view and navigate with the minimap. Nodes are keyboard reachable; Escape clears the selection.
- **Light and dark themes.** The switch in the app bar remembers the choice across visits and pages. The side panel collapses, and becomes a bottom sheet on phones.
- **Embeddable.** The whole widget renders into one empty `<div id="twsc-root">` and can't clash with the page around it (see Design tokens).

All figures are illustrative sample data.

## Quick start
    git clone https://github.com/createdbyjerry/tracewell-supply-chain.git
    cd tracewell-supply-chain
    npm start        # http://localhost:8080

Open `/` for the prototype and `/design-system/` for the design system. Use a server rather than opening the files directly: browsers block ES modules and the token fetch on `file://`.

## Design tokens
Edit `tokens/tokens.json`, run `npm run tokens:build`, commit both files.
CI fails if `tokens.css` is stale. `npm run tokens:watch` rebuilds on every save.

173 tokens in nine groups, all named `--twsc-` plus the standard prefix: palette (`--twsc-c-`), semantic colours for the light theme (`--twsc-color-`), semantic colours for the dark theme (`--twsc-color-dark-`), typography (`--twsc-font-`, `-fs-`, `-lh-`, `-ls-`), spacing (`--twsc-space-`, where `space-N` is N pixels), radius (`--twsc-radius-`), shadow and effects (`--twsc-shadow-`, `-glow-`, `-blur-`), layout (`--twsc-z-`, `-bp-`, `-size-`) and motion (`--twsc-motion-`). Two media blocks shorten the app bar below 900px and zero the motion durations for `prefers-reduced-motion`.

**Why the `--twsc-` prefix and `#twsc-root` scoping.** Tracewell is built to be embedded in other sites, not only served on its own. A host page has its own `--color-primary`, its own `button` and `h2` styles and its own resets, so the widget keeps to its own namespace both ways:
- Every token is `--twsc-…`, so it can't overwrite, or be overwritten by, a host's custom properties.
- Every rule in `twsc.css` starts with `#twsc-root`, and the first block resets the host's styles on every element the widget uses, so nothing leaks in or out.
- The dark theme is `#twsc-root[data-theme="dark"]`, which swaps each `--twsc-color-*` for its `--twsc-color-dark-*` twin, so a dark widget can sit on a light page.

To embed it, load `assets/css/tokens.css`, `assets/css/twsc.css` and Montserrat, add `<div id="twsc-root"></div>` and `<script type="module" src="assets/js/twsc.js"></script>`. Set `--twsc-height` on `#twsc-root` to change its height (the default fills the viewport) and `data-theme="dark"` to start in dark mode; a visitor's saved choice still wins.

## Project structure
```
tracewell-supply-chain/
├── .github/
│   └── workflows/
│       ├── ci.yml                CI: npm run tokens:check on pushes to main and pull requests
│       └── pages.yml             Deploys main to GitHub Pages
├── assets/
│   ├── css/
│   │   ├── tokens.css            Generated from tokens/tokens.json. Don't edit
│   │   ├── twsc.css              The widget: isolation reset, theme switch, components, layout
│   │   └── design-system.css     Design system page layout
│   ├── images/
│   │   └── favicon.svg
│   └── js/
│       ├── twsc.js               The widget: data, graph engine, inspector, theme and panel state
│       └── design-system.js      Design system entry: renders tokens from tokens/tokens.json
├── design-system/
│   └── index.html                The design system
├── docs/
│   ├── og-image.png              Link preview, 1200×630
│   └── screenshot.png            README screenshot, 1600×900
├── scripts/
│   └── build-tokens.mjs          Token compiler (--check, --watch), zero dependencies
├── tokens/
│   └── tokens.json               Design tokens: the single source of truth
├── .editorconfig
├── .gitignore
├── .nojekyll
├── .nvmrc
├── CHANGELOG.md
├── LICENSE
├── README.md
├── index.html                    The prototype
└── package.json
```

The widget keeps the embeddable bundle names `twsc.css` and `twsc.js` instead of the standard `base.css`/`components.css`/`app.css` and `main.js`, so a host page needs exactly one stylesheet and one script besides the tokens.

## Deploy
Pushing to `main` deploys to GitHub Pages through `.github/workflows/pages.yml`.

## Tech stack
Plain HTML, CSS and JavaScript (ES modules, no framework, no bundler, no runtime dependencies). The graph engine is a hand-rolled SVG and DOM renderer with pan, zoom, drag, a minimap and rounded step edges. Node 24 (see `.nvmrc`) only to build tokens and run the local server.

## Credits
- [Montserrat](https://fonts.google.com/specimen/Montserrat) (SIL Open Font License) from Google Fonts.
- Icons drawn for this project.
- All supply chain data is illustrative.

## License
Code: [MIT](LICENSE). Art, 3D models and images: © Jerry Borunda, all rights reserved.
