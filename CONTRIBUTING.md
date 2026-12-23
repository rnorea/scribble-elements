# Contributing to Scribble Elements

Start with the [developer handbook](docs/development.md) for setup and the command list. If you want to use the library in an app, start with the [usage guides](packages/scribble-elements/reference.md#usage-guides).

## Pick a starting point

- **Bug fix** — [Reproduce the problem and check the fix](docs/workflows/modify-component.md).
- **New API** — [Add a component](docs/workflows/create-component.md) or [change a prop](docs/workflows/add-prop.md).
- **Artwork** — [Add an icon](docs/workflows/add-icon.md) or [change a drawing style](docs/workflows/add-drawing-style.md).
- **Examples and API reference** — [Update the package guides](docs/workflows/update-docs.md).

## Keep the guides in sync

Write usage examples and behavior notes in the [package guides](packages/scribble-elements/guides). Run `npm run docs:check` for a quick check. When the public API changes, run `npm run docs:generate` and review [api.json](packages/scribble-elements/api.json). The [documentation workflow](docs/workflows/update-docs.md#diagnose-a-failure) explains how to resolve failed checks.

## Before opening a pull request

- [ ] Describe the user-visible change and how to reproduce it. For a public API change, include an example and flag any existing calls that would break.
- [ ] Follow the [repository conventions](docs/conventions.md). Include the affected guide and any regenerated API metadata in the same change.
- [ ] Run `npm run build` from the repository root. Report any checks you could not run.
- [ ] For UI changes, describe what you tested with a keyboard and at narrow and wide widths. For drawing changes, include comparable before and after images with the same seed and dimensions.
- [ ] Review `git diff --cached` and run `git diff --cached --check` after staging. Check `git status --short` for new files you intended to include.

The build compiles examples. It cannot confirm the behavior of the rendered control. Include the steps a reviewer can use to verify that behavior.
