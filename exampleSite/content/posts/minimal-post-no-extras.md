---
title: "Minimal Post Without Extras"
date: 2026-11-20T09:00:00+01:00
draft: false
summary: "Verifies that plain technical posts omit KaTeX and Mermaid assets and preserve currency symbols like $10 to $20."
tags: ["systems", "minimal"]
toc: true
math: false
mermaid: false
---

When `math: false` and no `mermaid` fence is present, `dothqc` omits all external math and diagram dependencies.

## Safe Currency Formatting

Hosting a static Hugo site typically costs between $10 to $20 per year on object storage or a small VPS—and because `render-passthrough.html` respects the per-page `math` flag, dollar signs remain untouched.

## Clean Operational Surface

Fewer moving parts at runtime mean faster cold loads, deterministic builds, and simpler long-term maintenance.
