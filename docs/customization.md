# Customization

## Overriding CSS Design Tokens

Every color, measure, and font stack lives in `assets/css/tokens.css`:

- `--content-width`: reading column width (default `48rem`)
- `--header-height`: sticky header height (default `3.25rem`)
- `--color-bg`, `--color-surface`, `--color-surface-elevated`, `--color-code-bg`
- `--color-border`, `--color-border-strong`
- `--color-text`, `--color-text-bright`, `--color-text-secondary`, `--color-text-muted`
- `--color-accent`, `--color-accent-hover`, `--color-accent-subtle`

To override tokens without forking the theme, copy `themes/dothqc/assets/css/tokens.css` to your site's `assets/css/tokens.css` and adjust the CSS variables—Hugo's asset lookup automatically prefers your site's file.

## Customizing the ASCII Sphere Background

In `[params.asciiBg]`, you can point `image` to any file in your site's `assets/` directory, change `word` (e.g. `word = 'yourhandle'`), and tune `cx`, `cy`, and `radius` (normalized `0..1` coordinates of the focal sphere in your source image).

## Overriding Layouts or Partials

Any file under `themes/dothqc/layouts/` can be overridden cleanly by placing a file at the same relative path under your site's `layouts/` directory:

- `layouts/_partials/head.html`
- `layouts/_partials/header.html`
- `layouts/_partials/footer.html`
- `layouts/home.html`
- `layouts/page.html`
