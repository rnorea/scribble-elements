# TextField

Native input with `label`, `labelPosition`, `hint`, `error`, and decorative `endIcon`. Supports standard input attributes and events.

## Usage

```tsx
import { TextField } from "scribble-elements";

export function Example() {
  return <TextField label="Email" type="email" name="email" required />;
}
```

## Props and source

- [Implementation](../src/components/TextField.tsx) and [TextFieldProps](../src/components/TextField.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
