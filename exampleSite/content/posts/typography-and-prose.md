---
title: "Typography and Editorial Prose"
date: 2026-12-05T10:00:00+01:00
draft: false
summary: "Demonstration of headings, blockquotes, lists, tables, footnotes, and tight reading rhythm for long-form technical writing."
tags: ["typography", "editorial"]
toc: true
math: false
mermaid: false
---

Long-form essays and technical writing demand clarity over decoration. `dothqc` uses a comfortable `1.15625rem` self-hosted variable `Source Serif 4` body scale with a `42.5rem` single-column measure so essays and dense technical articles remain a pleasure to read.

## Headings and Anchors

Hover any heading from `h2` through `h6` to reveal its clickable `§` anchor link. When a post opts into a Table of Contents via `toc: true`, a quiet borderless outline renders above the prose body without cluttering the reading margins.

### Lists and Callouts

Ordered lists keep steps unambiguous:

1. Write plain Markdown with standard YAML or TOML front matter.
2. Preview locally with `hugo server -D`.
3. Deploy static output from `public/` to any CDN or object store.

> Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away.
> — Antoine de Saint-Exupéry

#### Inline Formatting and Links

Combine inline `code()`, **strong emphasis**, *italics*, [internal links](/docs/configuration/), and [external links](https://gohugo.io/)—external URLs automatically receive `target="_blank" rel="noopener noreferrer"`.

## Tables and Footnotes

Tables render cleanly with monospace uppercase headers and horizontal overflow protection on mobile[^1]:

| Token | Dark Value | Light Value | Role |
| :--- | :--- | :--- | :--- |
| `--color-bg` | `#141312` | `#faf8f5` | Primary canvas |
| `--color-code-bg` | `#191816` | `#f4f0ea` | Code block surface |
| `--color-accent` | `#8ab0d6` | `#2b4c6f` | Links & hover accents |

[^1]: All theme tokens live in `assets/css/tokens.css` and switch instantaneously via `[data-theme]`.
