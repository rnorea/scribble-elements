# Extend drawing styles

[Developer handbook](../development.md) · [Review checklist](../../CONTRIBUTING.md#before-opening-a-pull-request)

Choose the smallest change that produces the desired effect.

| Goal | Edit | Verify |
| --- | --- | --- |
| Reusable color | [colors.ts](../../packages/scribble-elements/src/theme/colors.ts) | Use the unique key as `fill` and `stroke`. Check the swatch order at `/styling#colors`. |
| Fill pattern | [fillPresets.ts](../../packages/scribble-elements/src/presets/fillPresets.ts) | Compare a filled frame and an outline. |
| Stroke pattern | [strokePresets.ts](../../packages/scribble-elements/src/presets/strokePresets.ts) | Compare a frame and a divider. |
| Coordinated theme | [drawingStyles.ts](../../packages/scribble-elements/src/theme/drawingStyles.ts) | Try a provider with several component types. |

[Preset names](../../packages/scribble-elements/src/presets/presetNames.ts) derive from object keys. Keep the [palette and preset reference](../../packages/scribble-elements/reference.md#presets-and-palette) in sync, including any counts.

## Add a provider theme

1. Add a named entry to `presets` in [drawingStyles.ts](../../packages/scribble-elements/src/theme/drawingStyles.ts). Use `pencil` as a starting point for a pure Rough.js style. Set the label, category, background, blend mode, filter ID and drawing options. `DrawingStyle` derives from the resulting keys.
2. For an SVG effect, follow `chalk` in [ThemeFilters.tsx](../../packages/scribble-elements/src/theme/ThemeFilters.tsx). Use the supplied ID. [SketchProvider](../../packages/scribble-elements/src/theme/theme.tsx) generates an ID for each mounted provider. Verify that two instances on the same page do not share filter references.
3. Add sample background, stroke and fill values to the typed [website palette](../../apps/docs/src/pages/drawingPalette.ts). These sample colors appear in copied examples. A provider does not paint the surrounding page background for the consumer.
4. Update the [theme reference](../../packages/scribble-elements/reference.md#theme-and-drawing-options). Search for hardcoded style lists and examples that depend on the old set.

## Verify

At `/styling#themes`, switch between the new style and the default. In the playground, compare a button, a checked control and an icon with fixed dimensions and seed. Inspect copied JSX for color overrides. Also test a nested `SketchProvider theme="none"` and an explicit `strokeWidth`. Check text and focus contrast on the sample background.

Run `npm run docs:check` and review any API changes before regenerating. Finish with `npm run build` to check the palette's complete set of theme keys.
