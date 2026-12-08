# dothqc

A minimal, literary-technical editorial [Hugo](https://gohugo.io/) theme built from scratch with zero CSS/JS frameworks, self-hosted variable serif & monospace typography, warm paper/obsidian syntax highlighting, opt-in KaTeX and Mermaid support, and an optional fluid ASCII side-margin background.

Live demo: [luispernia.blog](https://luispernia.blog/)

## Features

- **Minimal Literary-Technical Editorial Design** — self-hosted variable Source Serif 4 prose paired with JetBrains Mono metadata and code, generous whitespace, and a focused single-column reading measure.
- **Warm Paper & Ink / Warm Obsidian Palettes** — warm paper daylight (`#faf8f5` / `#2b4c6f`) and warm obsidian dark mode (`#141312` / `#8ab0d6`), persisted in `localStorage` with zero-FOUC initialization.
- **Native Chroma Syntax Highlighting** — dual-theme warm token stylesheets (`noClasses = false`), subtle language indicator, and hover-revealed copy-code button.
- **Opt-In Outline Table of Contents** — off by default; when enabled via `toc: true`, renders a quiet borderless outline above the prose.
- **Opt-In Math & Diagrams** — KaTeX (`math: true`) via Goldmark passthrough and Mermaid v11 (` ```mermaid ` or `mermaid: true`) with automatic light/dark re-rendering.
- **Fluid ASCII Side-Margin Background** — optional canvas renderer (`[params.asciiBg]`) that turns a reference image into a drifting `dothqc` ASCII sphere and diagonal fluid current in the outer margins.
- **Modern Hugo Layouts** — uses Hugo `v0.146.0+` top-level layout conventions (`layouts/*.html`, `layouts/_partials/`, `layouts/_markup/`), RSS 2.0 feed, yearly archive, tags index, and 404 page.

## Requirements

- **Hugo Extended** `v0.146.0` or newer (tested on `v0.171.0`).

## Installation

### Option A: Git Submodule (recommended)

```bash
git submodule add https://github.com/dothqc/dothqc-theme.git themes/dothqc
```

Set `theme = 'dothqc'` in your `hugo.toml`.

### Option B: Hugo Modules

Initialize a Hugo module in your site and import the theme:

```bash
hugo mod init github.com/yourname/yourblog
```

```toml
# hugo.toml
[module]
  [[module.imports]]
    path = 'github.com/dothqc/dothqc-theme'
```

## Quick Configuration

```toml
baseURL = 'https://example.org/'
locale = 'en-us'
title = 'Your Name'
theme = 'dothqc'

[pagination]
  pagerSize = 10

[taxonomies]
  tag = 'tags'

[outputs]
  home = ['HTML', 'RSS']
  section = ['HTML', 'RSS']

[menus]
  [[menus.main]]
    name = 'Posts'
    pageRef = '/posts'
    weight = 10
  [[menus.main]]
    name = 'Archive'
    pageRef = '/archive'
    weight = 20
  [[menus.main]]
    name = 'Tags'
    pageRef = '/tags'
    weight = 30

[params]
  author = 'Your Name'
  handle = 'yourhandle'
  tagline = 'Software engineering, systems, and tools.'
  description = 'Personal technical blog.'
  mainSections = ['posts']
  recentPostsCount = 8
  toc = false
  showReadingTime = true
  showWordCount = true
  showThemeCredit = true
  dateFormat = '2006-01-02'

  [params.social]
    github = 'https://github.com/yourhandle'
    rss = true

  [params.asciiBg]
    enable = false
    image = 'dothq.jpeg'
    word = 'dothqc'
```

See [docs/configuration.md](docs/configuration.md) for the complete `[markup]` setup (Chroma, Goldmark passthrough, and Table of Contents).

## Documentation

- [Getting Started](docs/getting-started.md)
- [Configuration Reference](docs/configuration.md)
- [Writing Content](docs/writing-content.md)
- [Customization](docs/customization.md)

## Running the Example Site

```bash
hugo server --source exampleSite --themesDir ../.. --theme dothqc-theme -D
```

## Versioning & Contributing

This repository follows [Semantic Versioning](https://semver.org/) and [Conventional Commits](https://www.conventionalcommits.org/). See [CONTRIBUTING.md](CONTRIBUTING.md) and [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE) © 2026 Luis Pernia (`dothqc`).
