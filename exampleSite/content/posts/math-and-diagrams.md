---
title: "Math and Diagrams"
date: 2026-12-01T14:20:00+01:00
draft: false
summary: "Opt-in KaTeX mathematical typesetting and theme-aware Mermaid v11 diagrams loaded only on pages that request them."
tags: ["math", "mermaid", "diagrams"]
toc: true
math: true
mermaid: true
---

Both KaTeX and Mermaid are strictly opt-in so standard blog posts carry zero extra script or stylesheet weight.

## KaTeX Equations (`math: true`)

Inline expressions like $O(n \log n)$, $\alpha + \beta = \gamma$, and $\mathbb{E}[X]$ integrate directly with surrounding prose.

### Amdahl's Law

$$
S_{\text{latency}}(s) = \frac{1}{(1 - p) + \frac{p}{s}}
$$

### Bayes' Theorem & Gaussian Integral

$$
P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}, \qquad \int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$

## Mermaid Diagrams (`mermaid` code fence)

Toggle the light/dark theme button in the header to watch these diagrams re-render automatically in the matching `dothqc` palette.

### Build Pipeline Flowchart

```mermaid
flowchart LR
    A[Markdown] --> B[Goldmark]
    B --> C{Render Hooks}
    C -->|Code| D[Chroma CSS]
    C -->|Math| E[KaTeX]
    C -->|Mermaid| F[Mermaid v11]
    D & E & F --> G[Static Output]
```

### Request Sequence Diagram

```mermaid
sequenceDiagram
    participant Browser
    participant CDN
    participant Origin
    Browser->>CDN: GET /posts/math-and-diagrams/
    alt Cache Hit
        CDN-->>Browser: 200 OK (fingerprinted CSS/JS)
    else Cache Miss
        CDN->>Origin: Fetch static artifact
        Origin-->>CDN: 200 OK
        CDN-->>Browser: 200 OK
    end
```
