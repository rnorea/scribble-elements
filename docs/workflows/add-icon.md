# Add an icon

[Developer handbook](../development.md) · [Review checklist](../../CONTRIBUTING.md#before-opening-a-pull-request)

Use this workflow for a new `SketchIcon` name. A single icon normally needs a definition and a reference update. The existing React component handles rendering.

1. Choose a unique key across [general icons](../../packages/scribble-elements/src/icons/general.ts) and [profiles](../../packages/scribble-elements/src/icons/profiles.ts). [SketchIcon](../../packages/scribble-elements/src/icons/SketchIcon.tsx) merges both objects. A duplicate key can overwrite a definition.
2. Add paths in the existing 24-unit coordinate system. Use [part and dot](../../packages/scribble-elements/src/icons/parts.ts) for named pieces. Give independently styled pieces distinct IDs. Mark closed areas with `closed: true` when they should fill.
3. Check `activeTransform`, `origin` and opacity options against neighboring definitions if the icon changes with `active`. Use the existing `SketchIconName` and `sketchIconNames` derived from the keys.
4. Update the [icon list](../../packages/scribble-elements/reference.md#icons-and-glyphs). If adding a new public prop, follow [Change a prop](add-prop.md).

For example, a diamond outline could be represented by this entry in the definitions object.

```ts
diamond: [
  part("outline", "M12 2 L22 12 L12 22 L2 12 Z", { closed: true }),
],
```

## Verify

Open `/playground?component=SketchIcon` and select the new key. Compare stroke and filled variants at 16, 24 and 48 pixels. Check clipping, gaps, and contrast. For stateful artwork, toggle active and animated independently. Try the icon in a labeled button and an icon-only button with an accessible name.

Run `npm run docs:check`. If the API changed, [regenerate the metadata](update-docs.md#refresh-the-api). Run `npm run build`. The checker does not compare the handwritten icon list with the definition keys.
