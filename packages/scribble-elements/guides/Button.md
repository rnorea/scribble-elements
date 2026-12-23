# Button

Native button with `type="button"` by default. Set `type="submit"` for form submission.

## Usage

```tsx
import { Button } from "scribble-elements";

export function Example() {
  return <Button type="submit" fill="citron">Save draft</Button>;
}
```

## Props and source

- [Implementation](../src/components/Button.tsx) and [ButtonProps](../src/components/Button.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
