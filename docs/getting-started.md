# Getting Started

## Prerequisites

- **Hugo Extended** `v0.146.0` or newer (required for Hugo Pipes CSS/JS processing and image resizing, as well as Hugo's modern `layouts/_partials/` and `layouts/_markup/` structure).

Verify your local installation:

```bash
hugo version
```

Ensure the output includes `+extended` or `hugo-extended`.

## Installing the Theme

### As a Git Submodule

From the root of your Hugo site:

```bash
git submodule add https://github.com/dothqc/dothqc-theme.git themes/dothqc
```

To pin a specific release tag (for example `v0.1.0`):

```bash
git -C themes/dothqc checkout v0.1.0
git add themes/dothqc
```

### As a Hugo Module

From the root of your Hugo site:

```bash
hugo mod init github.com/yourname/yourblog
```

Add the module import to `hugo.toml`:

```toml
[module]
  [[module.imports]]
    path = 'github.com/dothqc/dothqc-theme'
```

## Creating Core Pages

1. **Homepage (`content/_index.md`)**:

```markdown
---
title: "Your Name"
---

Short editorial introduction shown above your recent posts list.
```

2. **Archive (`content/archive.md`)**:

```markdown
---
title: "Archive"
layout: "archive"
url: "/archive/"
---
```

3. **First Post**:

```bash
hugo new content posts/hello-world.md
```

## Running Locally

```bash
hugo server -D
```
