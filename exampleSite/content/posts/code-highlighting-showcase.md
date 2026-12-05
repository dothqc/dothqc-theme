---
title: "Code Highlighting Showcase"
date: 2026-12-03T16:00:00+01:00
draft: false
summary: "Dual-theme Chroma syntax highlighting across Go, Rust, Python, Bash, TOML, and unified diffs with one-click copy buttons."
tags: ["syntax", "code", "hugo"]
toc: true
math: false
mermaid: false
---

Every fenced code block renders through Hugo's Chroma engine with semantic CSS classes (`noClasses = false`), paired with a compact header showing the language label and a clipboard copy button.

## Go

```go
package scheduler

import (
	"context"
	"time"
)

type Job struct {
	ID      string
	Timeout time.Duration
	Run     func(context.Context) error
}

func Execute(ctx context.Context, j Job) error {
	ctx, cancel := context.WithTimeout(ctx, j.Timeout)
	defer cancel()
	return j.Run(ctx)
}
```

## Rust

```rust
use std::collections::HashMap;

pub fn word_frequencies<'a>(input: &'a str) -> HashMap<&'a str, usize> {
    let mut counts = HashMap::new();
    for token in input.split_whitespace() {
        *counts.entry(token).or_insert(0) += 1;
    }
    counts
}
```

## Python

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class CacheEntry:
    key: str
    ttl_seconds: int = 300

    def is_ephemeral(self) -> bool:
        return self.ttl_seconds <= 60
```

## Shell & TOML

```bash
hugo --gc --minify --cleanDestinationDir --printPathWarnings
```

```toml
[params.asciiBg]
  enable = true
  image = 'dothq.jpeg'
  word = 'dothqc'
```

## Unified Diff

```diff
- font-size: 1.0625rem;
- line-height: 1.7;
+ font-size: 0.9375rem;
+ line-height: 1.58;
```
