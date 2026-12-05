# Contributing to dothqc

Thank you for contributing to `dothqc`!

## Commit Convention

This project uses [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

- `feat:` — a new feature or theme capability (triggers a minor version bump)
- `fix:` — a bug fix or rendering fix (triggers a patch version bump)
- `docs:` — documentation or `exampleSite` updates
- `style:` — CSS/visual refinements that do not change behavior
- `refactor:` — template or script restructuring without behavior changes
- `ci:` — GitHub Actions or build workflow updates
- `chore:` — maintenance tasks and release bumps

## Versioning

Releases follow [Semantic Versioning](https://semver.org/) with annotated tags (`vMAJOR.MINOR.PATCH`) and corresponding entries in [CHANGELOG.md](CHANGELOG.md).

## Local Testing

Before opening a pull request, verify JavaScript syntax and build the example site with warnings enabled:

```bash
node --check assets/js/*.js
hugo --source exampleSite --themesDir ../.. --theme dothqc-theme --gc --minify --cleanDestinationDir --printPathWarnings --printUnusedTemplates
```

Confirm the build exits with status `0` and produces no errors or deprecation warnings.
