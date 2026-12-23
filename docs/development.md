# Scribble Elements developer handbook

This handbook covers changes to the library and its website. For component usage, see the [package reference](../packages/scribble-elements/reference.md). For review, use the [contribution checklist](../CONTRIBUTING.md#before-opening-a-pull-request).

## First run

Use npm with Node.js 20.19+ on the 20.x line or 22.12+. Run commands from the repository root. On a fresh checkout, install the locked dependencies and build the library once to produce its declarations.

```sh
npm ci
npm run build -w scribble-elements
npm run dev
```

Open the origin Vite prints. Try these paths to confirm the setup.

| Path | What to check |
| --- | --- |
| `/components` | Search for Checkbox and follow its directory link. |
| `/components/checkbox` | Find the example, implementation link, component props and expandable drawing options. |
| `/playground?component=Checkbox` | Toggle the checkbox, change a drawing option and inspect the generated JSX. |

## Trace a component

Follow [Checkbox.tsx](../packages/scribble-elements/src/components/Checkbox.tsx) and its [usage guide](../packages/scribble-elements/guides/Checkbox.md) to see what you maintain by hand. The [checker](../scripts/check-guides.mjs) extracts the prop types into [api.json](../packages/scribble-elements/api.json). The [reference page](../apps/docs/src/pages/Reference.tsx) combines that data with the guide and applies [reference styles](../apps/docs/src/pages/reference.css).

## Choose a task

| Task | Start here |
| --- | --- |
| Trace a control from JSX to SVG or find the owner of a file | [Architecture](architecture.md) |
| Find the preview, JSX editor or stylesheet for a website change | [Playground modules](architecture.md#playground-modules) and [website styles](architecture.md#website-styles) |
| Decide how to name, type, style or test a control | [Conventions](conventions.md) |
| Build a new control | [Create a component](workflows/create-component.md) |
| Investigate a regression | [Modify a component](workflows/modify-component.md) |
| Add, rename or remove a public option | [Change a prop](workflows/add-prop.md) |
| Add artwork to SketchIcon | [Add an icon](workflows/add-icon.md) |
| Change colors, presets or provider themes | [Extend drawing styles](workflows/add-drawing-style.md) |
| Write examples or fix a documentation check | [Update documentation](workflows/update-docs.md) |
| Prepare a package or deploy the website | [Release and deployment](workflows/release.md) |

## Commands

| Root command | Effect |
| --- | --- |
| `npm run dev` | Starts the docs app using library source. Stop with Ctrl+C. |
| `npm run docs:check` | Checks package guides, compiles their examples and compares the API with the tracked JSON. |
| `npm run docs:generate` | Checks guides and rewrites `packages/scribble-elements/api.json` on success. Review the diff. |
| `npm run build -w scribble-elements` | Rebuilds library JS, CSS and declaration files. Useful after editing public types. |
| `npm run build` | Runs the guide checks, builds the library, checks workspace TypeScript and bundles the site in that order. |
| `npm run sync:metadata` | Writes package version and URL information into the README and website HTML. |
| `npm pack -w scribble-elements --dry-run` | Lists what the package would contain without writing a tarball. |

The [root scripts](../package.json) define the complete build. Building only a workspace skips the root guide checks. There is no root unit-test command. Use the [manual checks](conventions.md#manual-checks) for behavior.
