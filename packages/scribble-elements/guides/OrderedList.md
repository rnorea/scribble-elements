# OrderedList

Native `ol` with `markerVariant="period"` for decimal, `"I"` for uppercase Roman, `"i"` for lowercase Roman, and `"k"` for Khmer numerals. Honors `start`, `reversed`, and item `value`. Roman variants use decimal outside 1–3999.

Use `listTitle` for a heading, `orientation` for layout and `hideMarker` to suppress numbers.

## Usage

```tsx
import { OrderedList, ListItem } from "scribble-elements";

export function Example() {
  return <OrderedList><ListItem>Sketch</ListItem><ListItem>Paint</ListItem></OrderedList>;
}
```

## Props and source

- [Implementation](../src/components/List.tsx) and [OrderedListProps](../src/components/List.tsx)
- [List layout and markers](../reference.md#lists)
- [All guides](../reference.md#usage-guides)
