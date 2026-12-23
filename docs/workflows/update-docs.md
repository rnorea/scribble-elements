# Update documentation

[Developer handbook](../development.md) · [Review checklist](../../CONTRIBUTING.md#before-opening-a-pull-request)

Edit the package Markdown for consumer-facing changes. The website reads those same files. Edit the [developer handbook](../development.md) for repository procedures.

## Choose what to edit

| Change | Edit | Verify |
| --- | --- | --- |
| Usage, examples or behavior | [Component Markdown](../../packages/scribble-elements/guides) | Run `npm run docs:check` and read the rendered guide. |
| Shared concepts or guide index | [Package reference](../../packages/scribble-elements/reference.md) | Open `/components/reference` and follow the affected links. |
| Prop types or JSDoc | [Library source](../../packages/scribble-elements/src) | [Refresh the API](#refresh-the-api) and check the prop tables. |
| Web layout or presentation | [Reference.tsx](../../apps/docs/src/pages/Reference.tsx) and [reference.css](../../apps/docs/src/pages/reference.css) | Check both the index and a component page at narrow and wide widths. |

## Write a guide

1. Create `packages/scribble-elements/guides/Name.md` using the exact exported name. Start the file with `# Name` and a blank line. See [Checkbox.md](../../packages/scribble-elements/guides/Checkbox.md) for a complete example.
2. Explain when to use the component. Name each component prop in the prose or provide JSDoc on its declaration. Explain defaults, required values and interactions a type cannot express.
3. Include at least one fenced `tsx` block. In the first block, write `export function Example()` with no required arguments. The website runs this example as a live preview, so review it like any other application code. Give each block its own imports and example function. The checker compiles each block independently.
4. Link the implementing file with a package-relative link such as `[Implementation](../src/components/Checkbox.tsx)`. Check the actual export path. All three list components live in `List.tsx`. Link shared settings only when applicable.
5. Add `[Name](./guides/Name.md)` to the [usage index](../../packages/scribble-elements/reference.md#usage-guides). Check the guide directly on the site at `/components/<slug>`.

## Describe prop tables

The package keeps reusable descriptions and documented defaults in [guides/props.json](../../packages/scribble-elements/guides/props.json). Use a prop name for a shared meaning or a qualified name such as `Checkbox.labelPosition` for a component-specific entry. JSDoc takes precedence over the description. Only include a default verified in the implementation. If it varies by theme or component, explain that in the description.

After edits, run `npm run docs:generate` and review the generated API. The checker flags unused note keys and stale generated data. It cannot verify the meaning of a description or a runtime default.

## Refresh the API

```sh
npm run docs:generate
git diff -- packages/scribble-elements/api.json
npm run docs:check
```

For prose alone, start with `npm run docs:check`. Generate when an API or guide mapping changes. The generator validates the guides before writing [api.json](../../packages/scribble-elements/api.json). Include the generated changes with the implementation. [Reference.tsx](../../apps/docs/src/pages/Reference.tsx) uses this JSON to find each guide and render its prop tables.

The [checker](../../scripts/check-guides.mjs) treats capitalized callable exports from [index.ts](../../packages/scribble-elements/src/index.ts) as components. It inspects the first call signature. Properties with the same declaration as a `SketchOptions` property are shared. Other props declared inside the package source are grouped under the component, including field helpers. Native attributes inherited from React are excluded.

## Diagnose a failure

| Message or symptom | Next action |
| --- | --- |
| Missing guide or no matching component export | Compare file name, case and public export. Remove obsolete links after a rename. |
| Expected implementation link | Follow the export to its declaration and link that exact source path. |
| Document a prop | Explain the prop outside code fences or add JSDoc to the declaration. |
| `Dialog.md.0.tsx` with a TypeScript error | Open the reported line in `Dialog.md`. The zero indicates the first extracted example. |
| API key changed | Inspect the type change, update usage and regenerate. If generation fails, fix the earlier guide diagnostics first. |
| The guide redirects to the component directory | Check the URL slug, the JSON guide path and the Markdown filename. |

Review the rendered page. The checker looks for prop names and relative file targets in the package guides. It cannot judge prose, verify section anchors, execute examples, or validate the developer handbook. A named type can keep the same printed name while its allowed values change. Review such changes manually.
