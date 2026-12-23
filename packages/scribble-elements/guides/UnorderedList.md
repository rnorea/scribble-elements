# UnorderedList

Native `ul` with `"dot"` (default), `"ring"`, `"diamond"`, `"dash"`, `"start"` (asterisk), `"plus"`, or `"timeline"`. Use `listTitle` to render a title above the timeline.

Choose a bullet with `markerVariant`, set `orientation` for layout or hide bullets with `hideMarker`.

## Usage

```tsx
import { UnorderedList, ListItem } from "scribble-elements";

export function Example() {
  return <UnorderedList markerVariant="ring"><ListItem>Pencil</ListItem></UnorderedList>;
}
```

## Props and source

- [Implementation](../src/components/List.tsx) and [UnorderedListProps](../src/components/List.tsx)
- [List layout and markers](../reference.md#lists)
- [All guides](../reference.md#usage-guides)
