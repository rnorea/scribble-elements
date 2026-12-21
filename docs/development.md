# Developing Scribble Elements

Use this guide to change the library or its website. For component props and usage examples, see the [API reference](reference.md).

## Run locally

Use Node.js 20.19+ on the 20.x line or 22.12+ and npm. Run commands from the repository root.

```sh
npm ci
npm run build -w scribble-elements
npm run dev
```

Open the URL printed by Vite. Append `/playground?component=Button` to test a single component. The dev server uses the library's source export. Rebuild the library after changing public types to refresh its generated declarations.

## Find the right workspace

| Location | Responsibility |
| --- | --- |
| [Root package](../package.json) | npm workspaces, shared tooling, build and metadata scripts |
| [Library package](../packages/scribble-elements/package.json) | Public exports, dependencies, peer compatibility, version and URLs |
| [Website package](../apps/docs/package.json) | Vite development server and docs build |
| [Website pages](../apps/docs/src/pages) | Landing page, catalog, setup instructions and playground |
| [Documentation](./) | GitHub guides and screenshots |

Keep reusable components in the library. Website code imports them through `scribble-elements`. Edit source files and regenerate `dist/` outputs with the build commands.

## Add a component

Follow [Button.tsx](../packages/scribble-elements/src/components/Button.tsx) for a control with a native HTML element.

1. Create a named component and props type under `packages/scribble-elements/src/components/`. Combine native props with `SketchOptions`. Forward the ref, event handlers, class name and styles. Preserve native keyboard behavior and accessible labels.
2. Add the component name to `ComponentName` in [theme.tsx](../packages/scribble-elements/src/theme/theme.tsx). Call `splitProps` to keep drawing options off the DOM, then pass the sketch props to `useSketch`.
3. Render `Drawing` with the returned drawing settings. Apply size and state attributes to the control as appropriate. Use an `sc-` class and `data-part` attributes for internal elements in the [shared stylesheet](../packages/scribble-elements/src/styles/style.css).
4. Export the component and its props from the [public entry point](../packages/scribble-elements/src/index.ts). Add a usage example to the [reference](reference.md).
5. Register the component in the playground and test both rendering paths below.

### How drawing works

`useSketch` resolves drawing options in order. Later values override earlier ones.

1. Library defaults
2. Provider defaults
3. Provider settings for the named component
4. Component props
5. Internal overrides

[Drawing.tsx](../packages/scribble-elements/src/internal/Drawing.tsx) measures the SVG, observes size changes with `ResizeObserver`, and uses Rough.js to generate paths. When comparing two styles, keep the seed and dimensions fixed. If an outline is clipped, inspect the measured size, padding and overflow before adjusting roughness.

### Register and test the playground

- Add the exported name to a group in [catalog.ts](../apps/docs/src/pages/catalog.ts). The component list and `Kind` type come from these groups.
- In [Playground.tsx](../apps/docs/src/pages/playground/Playground.tsx), import the component and add its live rendering case. Check `content`, `exampleProps`, `defaultShapes` and the relevant control conditions. Include required props in generated JSX.
- In [editedPreview.tsx](../apps/docs/src/pages/playground/editedPreview.tsx), import the component and add it to `tags` so the JSX editor recognizes it.
- Open the component by URL. Change a prop, inspect the generated JSX, then edit it and check the preview. If the live component works but the editor fails, check `tags` and the generated props first.

## Extend the visual system

| Change | Where to work |
| --- | --- |
| Named color | Add a unique key in [colors.ts](../packages/scribble-elements/src/theme/colors.ts). The docs show swatches in object order, so keep similar hues together. |
| Icon | Add reusable parts in [general.ts](../packages/scribble-elements/src/icons/general.ts) or [profiles.ts](../packages/scribble-elements/src/icons/profiles.ts). Check stroke and filled variants in SketchIcon. |
| Fill or stroke preset | Edit [fillPresets.ts](../packages/scribble-elements/src/presets/fillPresets.ts) or [strokePresets.ts](../packages/scribble-elements/src/presets/strokePresets.ts). Preset names derive from the object keys. |
| Drawing style | Update [drawingStyles.ts](../packages/scribble-elements/src/theme/drawingStyles.ts) and its website sample in [drawingPalette.ts](../apps/docs/src/pages/drawingPalette.ts). |

## Version and project links

Edit `version`, `homepage` and `repository` in the library package. The website reads these values through [links.ts](../apps/docs/src/links.ts). A fork can override the website's GitHub link with `VITE_GITHUB_URL` in `apps/docs/.env.local`.

After manual metadata changes, run `npm run sync:metadata`. The library's npm version hook also runs the [sync script](../scripts/sync-metadata.mjs). It updates the README and the social preview URL in the website HTML. Review both files before committing. If the script reports a missing field, compare its matching pattern with the edited markup.

## Check and deploy

1. Format changed source files with Prettier. Follow the existing TypeScript conventions for named exports and type-only imports.
2. Run `npm run build`. This builds the library, checks TypeScript and bundles the docs. Use `npm pack -w scribble-elements --dry-run` to inspect package contents before sharing a build.
3. Check the affected controls on desktop and mobile, including keyboard navigation, focus indicators and both playground appearances. Run `git diff --cached --check` after staging.
4. For Cloudflare Pages, use the repository root, production branch `main`, build command `npm run build` and output directory `apps/docs/dist`. After deployment, check the [home page](https://scribble-elements.pages.dev/) and reload a [direct playground link](https://scribble-elements.pages.dev/playground?component=Button).
