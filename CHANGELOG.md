# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.5.0] - 2026-12-08

### Added
- Self-hosted SIL OFL 1.1 variable `Source Serif 4` (`opsz` + italics) and `JetBrains Mono` WOFF2 fonts in `static/fonts/` with `<link rel="preload">` in `head.html`.
- `showHeaderHandle` parameter (default `false`) to keep the masthead minimal by default while preserving `handle` for `<title>` metadata.

### Changed
- Warm Paper & Ink (`#faf8f5` / `#22201d` / `#2b4c6f`) and Warm Obsidian & Parchment (`#141312` / `#e6e1d8` / `#8ab0d6`) palettes across CSS design tokens, Chroma syntax highlighting, Mermaid diagrams, ASCII side-margin canvas, and SVG favicon.
- Literary-technical reading typography: `1.15625rem` (`18.5px`) variable serif prose with `1.74` line-height, `42.5rem` single-column measure, static borderless masthead, hover-revealed copy button on single-surface code blocks, `§` heading anchors, and quiet borderless `.toc-outline`.
- `toc` and `asciiBg.enable` now default to `false` (opt-in per post or site configuration).

### Removed
- Sticky frosted-glass header bar, wide-screen right-rail TOC sidebar (`.toc-rail`) and scrollspy observer, boxed `<details>` inline TOC (`.toc-box`), `.code-block-header` toolbar, and horizontal divider borders on headings and post lists.

## [0.4.0] - 2026-12-06

### Added
- `colorScheme` theme parameter (`'auto'`, `'light'`, or `'dark'`, default `'auto'`) to optionally lock the site to light-only or dark-only mode and omit the theme toggle button.

## [0.3.0] - 2026-12-05

### Added
- `showTags` theme parameter (default `true`) to toggle tag visibility on post lists and article headers cleanly without empty wrapper elements.

## [0.2.2] - 2026-12-05

### Changed
- Reserved monospace typography strictly for inline code, code blocks, and the ASCII canvas; switched tags, headings, dates, and UI chrome to sans-serif with `tabular-nums`.
- Rendered all taxonomy tags in lowercase (`#tag`).

## [0.2.1] - 2026-12-05

### Fixed
- Replaced HTML `&copy;` entity with UTF-8 `©` in `layouts/rss.xml` `<copyright>` so RSS feeds remain valid XML.

## [0.2.0] - 2026-12-05

### Added
- Configurable content license support (`[params.license]`) rendering a post license notice, footer license link, and RSS `<copyright>` element (opt-out per post via `license: false`).

## [0.1.1] - 2026-12-05

### Changed
- Removed external theme-name references from copy, comments, and metadata.

## [0.1.0] - 2026-12-05

### Added
- Initial release of the `dothqc` Hugo theme using modern `v0.146.0+` layout paths (`layouts/*.html`, `layouts/_partials/`, `layouts/_markup/`).
- Dark color tokens (`#080d1a` / `#5ca4ff`) with an ice-navy light theme companion (`#f6f9ff` / `#236fe9`) and zero-FOUC theme toggle.
- Native dual-theme Chroma syntax highlighting (`syntax.css`), code block language header, and copy-code button.
- Responsive Table of Contents (collapsible inline `<details>` on narrow screens, sticky right rail with scrollspy on `>= 1280px`).
- Opt-in per-post KaTeX math (`math: true`) via Goldmark passthrough and Mermaid v11 diagrams (` ```mermaid ` / `mermaid: true`) with live theme switching.
- Optional fluid ASCII side-margin canvas background (`[params.asciiBg]`) with `prefers-reduced-motion` and tab-visibility throttling.
- Yearly archive template, tags taxonomy pages, RSS 2.0 feed, 404 page, SVG favicon, documentation (`docs/`), `exampleSite/`, and GitHub Actions CI.
