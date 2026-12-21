import { resolveColor } from "../theme/colors";
import { splitProps, useSketch } from "../theme/theme";
import { ChartFigure as Figure } from "../internal/ChartFigure";
import { ChartLegend as Legend } from "../internal/ChartLegend";
import { PieSlices as Slices } from "../internal/PieSlices";
import {
  colorAt,
  summarize,
  type PieLabelPosition,
  type DataChartProps,
} from "../internal/chart";

export type PieChartProps = DataChartProps & {
  labelPosition?: PieLabelPosition;
};

export function PieChart({
  data,
  labelPosition = "bottom",
  ...props
}: PieChartProps) {
  const { sketch, html } = splitProps(props);
  const { drawing, size } = useSketch("PieChart", sketch);
  const values = data
    .filter((item) => Number.isFinite(item.value) && item.value > 0)
    .map((item, index) => ({
      ...item,
      color:
        resolveColor(item.color) ??
        (index === 0 ? drawing.options.fill : colorAt(index)),
    }));
  return (
    <Figure
      {...html}
      size={size}
      elevation={drawing.elevation}
      shadowColor={drawing.shadowColor}
      summary={summarize(values, "No positive values")}
      labelPosition={labelPosition}
      legend={
        values.length ? (
          labelPosition !== "inside" && <Legend data={values} colors />
        ) : (
          <p>No positive values</p>
        )
      }
    >
      <Slices
        values={values}
        options={drawing.options}
        label={labelPosition === "inside" ? (item) => item.label : undefined}
      />
    </Figure>
  );
}
