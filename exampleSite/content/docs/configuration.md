---
title: "Configuration"
date: 2026-12-05T11:30:00+01:00
summary: "All parameters, menu entries, Chroma settings, Goldmark passthrough, and ASCII background options."
toc: true
---

Configure `dothqc` in your site's `hugo.toml`.

## Core Parameters

| Key | Default | Purpose |
| :--- | :--- | :--- |
| `author` | `site.Title` | Author in meta tags, footer copyright, and RSS |
| `handle` | `""` | Optional `@handle` shown next to header brand |
| `tagline` | `""` | Monospace subtitle on the homepage |
| `mainSections` | `['posts']` | Sections shown in recent posts, archive, and RSS |
| `recentPostsCount` | `8` | Number of posts on the homepage |
| `toc` | `true` | Default Table of Contents visibility |
| `showThemeCredit` | `false` | Show subtle `dothqc theme` link in the footer |

## Fluid ASCII Background

Enable or customize the side-margin ASCII renderer under `[params.asciiBg]`:

```toml
[params.asciiBg]
  enable = true
  image = 'dothq.jpeg'
  word = 'dothqc'
  cx = 0.5115
  cy = 0.491
  radius = 0.292
```

Set `enable = false` to render a solid background on the homepage.

## Syntax Highlighting & Math

Keep `noClasses = false` under `[markup.highlight]` so code blocks use `dothqc`'s dual light/dark `syntax.css` classes, and enable Goldmark's `passthrough` extension for KaTeX delimiters (`$...$`, `$$...$$`, `\(...\)`, `\[...\]`).
