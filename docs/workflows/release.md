# Release and deployment

[Developer handbook](../development.md) · [Review checklist](../../CONTRIBUTING.md#before-opening-a-pull-request)

Use this workflow to prepare a build for review. The [library manifest](../../packages/scribble-elements/package.json) marks the package private. Local packing and deploying the documentation website are separate operations.

## Check version and links

1. Compare `version`, `homepage` and `repository` in the library manifest with the intended release. For a version change, also check the local dependency in the [website manifest](../../apps/docs/package.json) and the workspace lockfile. Keep the dependency compatible with the local workspace.
2. After manual metadata edits, run `npm run sync:metadata`. The library's npm version hook also calls the [sync script](../../scripts/sync-metadata.mjs). Review the [README](../../README.md) and [website HTML](../../apps/docs/index.html). A missing metadata error means the script could not match the expected markup.
3. [Website links](../../apps/docs/src/links.ts) read the library manifest. A fork can set `VITE_GITHUB_URL` in `apps/docs/.env.local`. Check the source links on a guide, including the repository branch.

## Verify the package

From a fresh checkout with the intended lockfile, run the following commands at the root.

```sh
npm ci
npm run build
npm pack -w scribble-elements --dry-run
```

Inspect the pack list for `dist/index.js`, `dist/index.d.ts`, `dist/style.css`, `src/`, `reference.md`, `guides/` and `api.json`. For a local installation test, omit `--dry-run` to produce a tarball and install that file in a separate React app. Render a Button and confirm that the package import brings in the stylesheet. Check the prop declarations in the consuming editor.

## Verify the website

The Cloudflare Pages settings for this project use the repository root, production branch `main`, build command `npm run build` and output directory `apps/docs/dist`. A static host must serve `index.html` on direct navigation to client routes.

After deployment, check the [home page](https://scribble-elements.pages.dev/), [Checkbox guide](https://scribble-elements.pages.dev/components/checkbox) and [playground](https://scribble-elements.pages.dev/playground?component=Checkbox). Reload each page directly. Confirm `/components` leads to the component directory, try one edited example and follow a source link. If navigation works but a direct reload fails, inspect the host's route fallback.
