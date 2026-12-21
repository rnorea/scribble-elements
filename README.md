<p align="center">
  <img src="apps/docs/public/palette.svg" width="88" alt="" />
</p>

<h1 align="center">Scribble Elements</h1>

<p align="center"><strong>Hand-drawn React components for forms, charts, and everyday controls.</strong></p>

<p align="center">
  <a href="packages/scribble-elements/package.json"><img alt="Version v0.1.0" src="https://img.shields.io/badge/version-v0.1.0-505050?style=flat-square" /></a>
  <img alt="React 18 or 19" src="https://img.shields.io/badge/React-18%20%7C%2019-61DAFB?style=flat-square&amp;logo=react" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white" />
  <img alt="Drawn with Rough.js" src="https://img.shields.io/badge/drawn%20with-Rough.js-FFDA59?style=flat-square" />
</p>

<p align="center">
  <a href="https://scribble-elements.pages.dev/">Website</a> &middot;
  <a href="https://scribble-elements.pages.dev/playground">Playground</a> &middot;
  <a href="#getting-started">Getting started</a> &middot;
  <a href="#installation">Installation</a> &middot;
  <a href="#usage">Usage</a> &middot;
  <a href="docs/reference.md">API reference</a>
</p>

![A yellow hatched button, mint checkbox, blue switch, and two hand-drawn badges](docs/components.png)

Scribble Elements draws SVG outlines and fills with Rough.js. Give a whole screen a pencil or watercolor texture, or change the strokes on a single button. The playground lets you try each style and copy the JSX.

## Getting started

Run the docs and playground locally with Git, npm, and Node.js 20.19+ on the 20.x line or Node.js 22.12+.

### 1. Clone the repository

Run these commands to clone [Scribble Elements](https://github.com/rnorea/scribble-elements) and enter the project folder.

```sh
git clone https://github.com/rnorea/scribble-elements.git
cd scribble-elements
```

### 2. Install dependencies and build

```sh
npm ci
npm run build -w scribble-elements
```

### 3. Start the docs site

```sh
npm run dev
```

Open the local URL printed by Vite. Select **Playground** to edit a component and copy its JSX. For a first experiment, choose **Button**, change the fill to `mint`, and compare the pencil and marker styles.

## Installation

The package is private. To use it in another React app, complete steps 1 and 2 above. You can skip the docs server.

### 1. Pack the library

Run this command from the repository root to create a local archive.

```sh
npm pack -w scribble-elements
```

### 2. Install the archive

In your React app directory, install the resulting archive. Replace the example path with the location of your `.tgz` file.

```sh
npm install /path/to/scribble-elements-0.1.0.tgz
```

## Usage

Use React and React DOM 18 or 19 with a bundler that handles CSS imports. The package loads its stylesheet automatically. Save this example as `SketchCounter.tsx`, then import and render `<SketchCounter />` in your app.

```tsx
import { useState } from "react";
import { Button, SketchProvider } from "scribble-elements";

export function SketchCounter() {
  const [count, setCount] = useState(0);

  return (
    <SketchProvider theme="pencil">
      <Button fill="mint" seed={7} onClick={() => setCount(count + 1)}>
        Clicks: {count}
      </Button>
    </SketchProvider>
  );
}
```

Change `theme` to `"watercolor"` to try a different texture. Keep `seed` fixed to repeat the same strokes for the same drawing settings and dimensions.

## Documentation

| What you want to build | Where to start |
| --- | --- |
| A form with validation, dates, or times | [Forms and pickers](docs/reference.md#forms-and-pickers) |
| Cards, alerts, and progress indicators | [Layout and feedback](docs/reference.md#layout-and-feedback) |
| Switchable panels or structured content | [Tabs](docs/reference.md#tabs) and [lists](docs/reference.md#lists) |
| A hand-drawn data visualization | [Charts](docs/reference.md#charts) |
| Icons or hand-lettered text | [Icons and glyphs](docs/reference.md#icons-and-glyphs) |
| A shared visual style | [Presets and palette](docs/reference.md#presets-and-palette) and [CSS customization](docs/reference.md#css-customization) |

## Development

See the [developer guide](docs/development.md) for component development, playground integration, versioning, and deployment.

The [library](packages/scribble-elements/src) and [docs app](apps/docs/src) share an npm workspace. Run `npm run build` from the root to build the library, check TypeScript, and bundle the docs site.

| Workspace | Build output |
| --- | --- |
| [Scribble Elements](packages/scribble-elements) | `packages/scribble-elements/dist/` contains JavaScript, types, and CSS |
| [Docs and playground](apps/docs/src/pages) | `apps/docs/dist/` contains the static site |

The library version, homepage, and repository live in `packages/scribble-elements/package.json`. Run `npm run sync:metadata` after editing these fields to refresh this README and the social preview URL. The library's `npm version` hook runs the same sync automatically.

For forks, set `VITE_GITHUB_URL` in `apps/docs/.env.local` to use your repository URL in the navigation and setup guide. When hosting the docs, route `/playground` and legacy `/components` requests to `index.html`.
