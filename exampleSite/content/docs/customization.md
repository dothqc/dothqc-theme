---
title: "Customization"
date: 2026-12-05T11:00:00+01:00
summary: "Override CSS design tokens, customize the ASCII sphere word, or extend theme layouts cleanly."
toc: true
---

`dothqc` is structured so you can customize colors, typography, and templates without modifying theme files directly.

## Overriding Design Tokens

Copy `assets/css/tokens.css` from the theme into your site's `assets/css/tokens.css` and adjust any CSS custom property:

```css
:root,
[data-theme="dark"] {
  --content-width: 42.5rem;
  --color-bg: #141312;
  --color-accent: #8ab0d6;
}
```

Hugo's asset pipeline automatically resolves your site's `assets/css/tokens.css` ahead of the theme's copy.

## Customizing the ASCII Sphere

Change the characters forming the 3D sphere or point `image` to any asset in your site's `assets/` directory:

```toml
[params.asciiBg]
  enable = true
  image = 'sphere.jpg'
  word = 'mybrand'
```

## Overriding Templates

Place a template at the matching path under your site's `layouts/` folder—for example `layouts/_partials/footer.html` or `layouts/page.html`—and Hugo will use your override cleanly.
