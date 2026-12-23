# PieChart

Show shares of a whole using positive values. Each entry in `data` has a `label`, a numeric `value` and an optional `color`. Use `title` to describe the series.

Set `labelPosition` to place labels inside or around the pie.

## Usage

```tsx
import { PieChart } from "scribble-elements";

export function Example() {
  return <PieChart title="Visits" data={[{ label: "Mon", value: 12 }, { label: "Tue", value: 18 }]} />;
}
```

## Props and source

- [Implementation](../src/components/PieChart.tsx) and [PieChartProps](../src/components/PieChart.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
