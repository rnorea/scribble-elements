# SketchIcon

Requires a `name` from `sketchIconNames`. Numeric `size` defaults to 24. `variant` accepts `"stroke"` or `"filled"`; heart and play default to filled. `fillWidth` defaults to 3. Use `active` and `animated` for icons with active states, and `nonScalingStroke` to preserve outline thickness during scaling.

## Usage

```tsx
import { SketchIcon } from "scribble-elements";

export function Example() {
  return <SketchIcon name="star" size={24} />;
}
```

## Props and source

- [Implementation](../src/icons/SketchIcon.tsx) and [SketchIconProps](../src/icons/SketchIcon.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
