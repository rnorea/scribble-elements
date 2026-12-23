# Image

Sketch-framed native image. Pass `src`, required `alt`, and optional dimensions. `fit` defaults to `"cover"`. Use `frameClassName` to style the wrapper.

## Usage

```tsx
import { Image } from "scribble-elements";

export function Example() {
  return <Image src="/palette.svg" alt="Artist palette" width={160} height={160} fit="cover" />;
}
```

## Props and source

- [Implementation](../src/components/Image.tsx) and [ImageProps](../src/components/Image.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
