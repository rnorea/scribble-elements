# ListItem

Native `li`, including the `value` attribute for ordered lists.

Set `hideMarker` to hide this marker without changing numbering.

## Usage

```tsx
import { OrderedList, ListItem } from "scribble-elements";

export function Example() {
  return <OrderedList><ListItem value={3}>Paint</ListItem></OrderedList>;
}
```

## Props and source

- [Implementation](../src/components/List.tsx) and [ListItemProps](../src/components/List.tsx)
- [List layout and markers](../reference.md#lists)
- [All guides](../reference.md#usage-guides)
