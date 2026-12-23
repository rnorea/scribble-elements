# Container

Wrapper or standalone sketch background. `edges` accepts `"smooth"`, `"torn"`, or an object with `top`, `right`, `bottom`, and `left`. Each side also accepts `{ amplitude, spacing }` in pixels.

## Usage

```tsx
import { Container } from "scribble-elements";

export function Example() {
  return <Container edges="torn">Field notes</Container>;
}
```

## Props and source

- [Implementation](../src/components/Container.tsx) and [ContainerProps](../src/components/Container.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
