# Tabs

Switch between panels. Give the tab list a descriptive `label` and each item a unique `value`. Use `defaultValue` for the initial panel or pair `value` with `onValueChange` for controlled selection.

Supply panels through `items`. Set `orientation` for layout, `tabWidth` and `tabHeight` for button dimensions and `gap` for spacing. Use `selectedStyle` and `unselectedStyle` to distinguish the active tab.

## Usage

```tsx
import { Tabs } from "scribble-elements";

export function Example() {
  return <Tabs label="Notebook" items={[{ value: "a", label: "Notes", content: "First draft" }, { value: "b", label: "Ideas", content: "New ideas" }]} />;
}
```

## Props and source

- [Implementation](../src/components/Tabs.tsx) and [TabsProps](../src/components/Tabs.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
