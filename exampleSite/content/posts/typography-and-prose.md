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

Technical writing demands clarity over decoration. `dothqc` uses a compact `0.9375rem` body scale with a `48rem` measure so dense articles stay scannable without excessive vertical scrolling.

## Headings and Anchors

Hover any heading from `h2` through `h6` to reveal its clickable `#` anchor link. On desktop viewports (`>= 1280px`), the Table of Contents stays pinned to the right rail with live scrollspy highlighting; on narrower viewports, it collapses neatly above the article body.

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
| `--color-bg` | `#080d1a` | `#f6f9ff` | Primary canvas |
| `--color-code-bg` | `#050912` | `#eef4fd` | Code block surface |
| `--color-accent` | `#5ca4ff` | `#236fe9` | Links & active indicators |

[^1]: All theme tokens live in `assets/css/tokens.css` and switch instantaneously via `[data-theme]`.
