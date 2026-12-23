# Create a component

[Developer handbook](../development.md) · [Review checklist](../../CONTRIBUTING.md#before-opening-a-pull-request)

Start with the smallest existing component that has the same behavior. A native control, a composite widget and a chart need different foundations.

| If you need | Follow | Look for |
| --- | --- | --- |
| A native control with a sketch frame | [Button](../../packages/scribble-elements/src/components/Button.tsx) | Ref forwarding, default type, state styles |
| A field with a label, hint or error | [TextField](../../packages/scribble-elements/src/components/TextField.tsx) and [FieldFrame](../../packages/scribble-elements/src/internal/FieldFrame.tsx) | Label association and message IDs |
| A collection with keyboard navigation | [Tabs](../../packages/scribble-elements/src/components/Tabs.tsx) | Selection, focus and panel relationships |
| A visualization | [BarChart](../../packages/scribble-elements/src/components/BarChart.tsx) and [DataPlot](../../packages/scribble-elements/src/internal/DataPlot.tsx) | Shared data contract and chart geometry |

## Implement the public API

1. Write the smallest JSX call a consumer should be able to use. Identify required inputs, the underlying element and what a ref points to. Check the [conventions](../conventions.md#public-contracts) for native prop collisions.
2. Create a named component and props type in [components](../../packages/scribble-elements/src/components). For a sketch-enabled component, combine the relevant native props with `SketchOptions`. Add the name to `ComponentName` in [theme.tsx](../../packages/scribble-elements/src/theme/theme.tsx) if it needs its own theme settings.
3. Separate drawing options with `splitProps`. Remove component-only values from the remaining attributes. Call `useSketch` with the matching name. Use [Drawing](../../packages/scribble-elements/src/internal/Drawing.tsx) for measured sketch geometry where appropriate.
4. Apply the returned size and interaction attributes that the control supports. Add layout rules to [style.css](../../packages/scribble-elements/src/styles/style.css). Keep event handlers and focus on the semantic control.
5. Export the component and its public type from [index.ts](../../packages/scribble-elements/src/index.ts). Add a [package guide and index link](update-docs.md#write-a-guide), then run `npm run docs:generate`. Inspect the new component in [api.json](../../packages/scribble-elements/api.json).

## Playground integration

A guide is enough for a component that does not fit the interactive editor. To add a playground example, update all three places together.

1. Add the exact export name to a group in [catalog.ts](../../apps/docs/src/pages/catalog.ts). This expands `Kind` and adds a component directory entry.
2. Add the live rendering case to [Specimen.tsx](../../apps/docs/src/pages/playground/Specimen.tsx). Share sample content and required example props in [sampleData.ts](../../apps/docs/src/pages/playground/sampleData.ts). Check [settings.ts](../../apps/docs/src/pages/playground/settings.ts) for defaults and [ComponentControls.tsx](../../apps/docs/src/pages/playground/ComponentControls.tsx) for control visibility.
3. Verify that [example.ts](../../apps/docs/src/pages/playground/example.ts) generates JSX with the same required props and defaults as the live example.
4. Import it in [editedPreview.tsx](../../apps/docs/src/pages/playground/editedPreview.tsx) and register it in `tags`. Check any child components used by the example too.

## Verify

Open `/components/<slug>` with the lowercase, hyphenated component name (for example, `/components/text-field`). Check the source link and prop groups. For a playground entry, open `/playground?component=Name`, change a control, then edit the generated JSX. Both previews should render. Finish the [manual checks](../conventions.md#manual-checks) and run `npm run build`.
