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
| `handle` | string | `""` | Optional handle displayed as `@handle` next to the header brand and in the home `<title>`. |
| `tagline` | string | `""` | Monospace subtitle displayed under the homepage `<h1>`. |
| `description` | string | `site.Title` | Fallback meta description when a page has no summary or description. |
| `mainSections` | array | `['posts']` | Sections included in homepage recent posts, archive, and home RSS feed. |
| `recentPostsCount` | int | `8` | Maximum number of recent posts shown on the homepage. |
| `toc` | bool | `true` | Global default for Table of Contents display on posts/pages. |
| `showReadingTime` | bool | `true` | Display estimated reading time on post lists and articles. |
| `showWordCount` | bool | `true` | Display word count in article metadata. |
| `showThemeCredit` | bool | `false` | Show a subtle `dothqc theme` link in the footer. |
| `dateFormat` | string | `'2006-01-02'` | Go time layout string for dates. |
| `math` | bool | `false` | Enable KaTeX globally (recommended to keep `false` and opt-in per post). |

### Social Links (`[params.social]`)

```toml
  [params.social]
    github = 'https://github.com/dothqc'
    email = 'mailto:you@example.org'
    rss = true
```

### Fluid ASCII Background (`[params.asciiBg]`)

Place an image (e.g., `assets/dothq.jpeg`) in your site's `assets/` directory to enable the homepage side-margin ASCII renderer:

```toml
  [params.asciiBg]
    enable = true
    image = 'dothq.jpeg'
    word = 'dothqc'
    cx = 0.5115
    cy = 0.491
    radius = 0.292
```

Set `enable = false` (or omit the image) to disable the canvas completely.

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
