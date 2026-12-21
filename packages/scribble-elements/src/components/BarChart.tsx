import { DataPlot } from "../internal/DataPlot";
import type { DataChartProps } from "../internal/chart";

export function BarChart(props: DataChartProps) {
  return <DataPlot {...props} />;
}
