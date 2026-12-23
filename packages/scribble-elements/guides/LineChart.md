# LineChart

Show a trend across an ordered series. Each entry in `data` has a `label`, a numeric `value` and an optional `color`. Use `title` to describe the series.

## Usage

```tsx
import { LineChart } from "scribble-elements";

export function Example() {
  return <LineChart title="Visits" data={[{ label: "Mon", value: 12 }, { label: "Tue", value: 18 }]} />;
}
```

## Props and source

- [Implementation](../src/components/LineChart.tsx) and [DataChartProps](../src/internal/chart.ts)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
