# Dialog

Native modal controlled by `open` and `onOpenChange`. Supply a `title` and children. Escape requests dismissal. Include a close or cancel action in the dialog content so users can also dismiss it with a pointer or touch.

## Usage

```tsx
import { useState } from "react";
import { Dialog } from "scribble-elements";

export function Example() {
  const [open, setOpen] = useState(false);
  return (<>
    <button onClick={() => setOpen(true)}>View draft</button>
    <Dialog open={open} onOpenChange={setOpen} title="Draft"><button onClick={() => setOpen(false)}>Close</button></Dialog>
  </>);
}
```

## Props and source

- [Implementation](../src/components/Dialog.tsx) and [DialogProps](../src/components/Dialog.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
