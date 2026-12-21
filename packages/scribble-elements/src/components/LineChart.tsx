import { DataPlot } from "../internal/DataPlot";
import type { DataChartProps } from "../internal/chart";

export function LineChart(props: DataChartProps) {
  return <DataPlot {...props} line />;
}
