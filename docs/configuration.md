# Configuration Reference

Below is the full recommended `hugo.toml` configuration for the `dothqc` theme.

## Site & Outputs

```toml
baseURL = 'https://example.org/'
locale = 'en-us'
title = 'Your Name'
theme = 'dothqc'

[pagination]
  pagerSize = 10

[taxonomies]
  tag = 'tags'

[outputs]
  home = ['HTML', 'RSS']
  section = ['HTML', 'RSS']
```

> **Note:** Hugo `v0.158.0+` deprecated `languageCode` in favor of `locale`.

## Navigation Menus

```toml
[menus]
  [[menus.main]]
    name = 'Posts'
    pageRef = '/posts'
    weight = 10
  [[menus.main]]
    name = 'Archive'
    pageRef = '/archive'
    weight = 20
  [[menus.main]]
    name = 'Tags'
    pageRef = '/tags'
    weight = 30
```

## Theme Parameters (`[params]`)

| Key | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `author` | string | `site.Title` | Author name used in meta tags, footer copyright, and RSS `<author>`. |
| `handle` | string | `""` | Optional handle used in the home `<title>` and, when `showHeaderHandle` is `true`, next to the header brand. |
| `showHeaderHandle` | bool | `false` | Display `@handle` next to the header brand. |
| `tagline` | string | `""` | Monospace subtitle displayed under the homepage `<h1>`. |
| `description` | string | `site.Title` | Fallback meta description when a page has no summary or description. |
| `mainSections` | array | `['posts']` | Sections included in homepage recent posts, archive, and home RSS feed. |
| `recentPostsCount` | int | `8` | Maximum number of recent posts shown on the homepage. |
| `toc` | bool | `false` | Global default for Table of Contents display on posts/pages (opt-in per post with `toc: true`). |
| `showReadingTime` | bool | `true` | Display estimated reading time on post lists and articles. |
| `showWordCount` | bool | `true` | Display word count in article metadata. |
| `showTags` | bool | `true` | Display tag pills on post lists and article headers. |
| `colorScheme` | string | `'auto'` | Color mode: `'auto'` (user toggle + system preference), `'light'` (light-only), or `'dark'` (dark-only). |
| `showThemeCredit` | bool | `false` | Show a subtle `dothqc theme` link in the footer. |
| `dateFormat` | string | `'2006-01-02'` | Go time layout string for dates. |
| `math` | bool | `false` | Enable KaTeX globally (recommended to keep `false` and opt-in per post). |

### Social Links (`[params.social]`)

```toml
  [params.social]
    github = 'https://github.com/dothqc'
    email = 'mailto:you@example.org'
    rss = true

### Content License (`[params.license]`)

Display a Creative Commons (or custom) license notice at the bottom of posts, in the site footer, and in the RSS `<copyright>` element:

```toml
  [params.license]
    name = 'CC BY-SA 4.0'
    url = 'https://creativecommons.org/licenses/by-sa/4.0/'
    text = 'Except where otherwise noted, content on this site is licensed under'
```

Set `license: false` in an individual post's front matter to suppress the notice for that post.
```

### Fluid ASCII Background (`[params.asciiBg]`)

Place an image (e.g., `assets/dothq.jpeg`) in your site's `assets/` directory to enable the homepage side-margin ASCII renderer:

```toml
  [params.asciiBg]
    enable = false
    image = 'dothq.jpeg'
    word = 'dothqc'
    cx = 0.5115
    cy = 0.491
    radius = 0.292
```

Disabled by default; set `enable = true` (with a valid image) to enable the canvas.

## Markup, Chroma & Goldmark Passthrough

```toml
[markup]
  [markup.highlight]
    noClasses = false
    codeFences = true
    guessSyntax = false
    lineNos = false
    tabWidth = 2

  [markup.goldmark]
    [markup.goldmark.renderer]
      unsafe = false
    [markup.goldmark.parser]
      autoHeadingID = true
      autoHeadingIDType = 'github'
      wrapStandAloneImageWithinParagraph = false
    [markup.goldmark.extensions]
      [markup.goldmark.extensions.passthrough]
        enable = true
        [markup.goldmark.extensions.passthrough.delimiters]
          block = [['\[', '\]'], ['$$', '$$']]
          inline = [['\(', '\)'], ['$', '$']]

  [markup.tableOfContents]
    startLevel = 2
    endLevel = 4
    ordered = false
```
