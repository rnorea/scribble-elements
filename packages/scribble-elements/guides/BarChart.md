# BarChart

Compare values across categories. Each entry in `data` has a `label`, a numeric `value` and an optional `color`. Use `title` to describe the series.

## Usage

```tsx
import { BarChart } from "scribble-elements";

export function Example() {
  return <BarChart title="Visits" data={[{ label: "Mon", value: 12 }, { label: "Tue", value: 18 }]} />;
}
```

## Props and source

- [Implementation](../src/components/BarChart.tsx) and [DataChartProps](../src/internal/chart.ts)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
