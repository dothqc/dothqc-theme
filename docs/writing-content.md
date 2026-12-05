# Writing Content

## Post Front Matter

Posts created via `hugo new content posts/my-post.md` use this front matter structure:

```yaml
---
title: "My Technical Post"
date: 2026-12-05T19:00:00+01:00
draft: false
summary: "One-sentence overview displayed in post lists and meta descriptions."
tags: ["systems", "go"]
toc: true
math: false
mermaid: false
---
```

## Code Blocks

Fenced code blocks are rendered via `layouts/_markup/render-codeblock.html`, adding a header bar with the language name and a copy-to-clipboard button while preserving Chroma semantic classes (`noClasses = false`).

## KaTeX Math (`math: true`)

KaTeX CSS and JS are loaded **only** on pages with `math: true` (or when `params.math = true` globally).

- Inline math: `$O(n \log n)$` or `\(O(n \log n)\)`
- Display math:

```markdown
$$
S_{\text{latency}}(s) = \frac{1}{(1 - p) + \frac{p}{s}}
$$
```

On pages where `math` is `false`, `render-passthrough.html` outputs raw `$...$` text untouched so currency values like `$10 to $20` are never corrupted.

## Mermaid Diagrams

Any fenced ```` ```mermaid ```` code block triggers `layouts/_markup/render-codeblock-mermaid.html` and loads Mermaid v11 ESM only on that page. Diagrams automatically re-render using the active `dothqc` dark or light palette when the user toggles the site theme.

## Headings & External Links

- Headings `h2`–`h6` receive clickable `#` anchor links (`render-heading.html`).
- External links starting with `http://` or `https://` automatically receive `target="_blank" rel="noopener noreferrer"` (`render-link.html`).
