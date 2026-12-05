---
title: "Installation"
date: 2026-12-05T12:00:00+01:00
summary: "Install the dothqc theme via Git submodule or Hugo Modules and scaffold your first content."
toc: true
---

`dothqc` requires **Hugo Extended `v0.146.0+`** because it uses Hugo Pipes asset bundling, image resizing, and modern top-level template paths (`layouts/_partials/`, `layouts/_markup/`).

## Git Submodule

Run from the root of your Hugo project:

```bash
git submodule add https://github.com/dothqc/dothqc-theme.git themes/dothqc
```

Pin a specific release tag:

```bash
git -C themes/dothqc checkout v0.1.0
```

## Hugo Modules

Initialize modules in your site and import `github.com/dothqc/dothqc-theme`:

```toml
[module]
  [[module.imports]]
    path = 'github.com/dothqc/dothqc-theme'
```

## Minimal Site Structure

```text
my-blog/
├── hugo.toml
├── assets/
│   └── dothq.jpeg        # optional image for fluid ASCII background
├── content/
│   ├── _index.md
│   ├── archive.md        # layout: "archive", url: "/archive/"
│   └── posts/
│       └── hello-world.md
└── themes/
    └── dothqc/
```
