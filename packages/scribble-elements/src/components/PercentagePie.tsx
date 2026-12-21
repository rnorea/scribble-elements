import { resolveColor, type SketchColor } from "../theme/colors";
import { splitProps, useSketch } from "../theme/theme";
import { ChartFigure as Figure } from "../internal/ChartFigure";
import { PieSlices as Slices } from "../internal/PieSlices";
import type { ChartProps, PieLabelPosition } from "../internal/chart";

export type PercentagePieProps = ChartProps & {
  value: number;
  trackColor?: SketchColor;
  labelPosition?: PieLabelPosition;
};

export function PercentagePie({
  value,
  trackColor = "#eeeede",
  labelPosition = "bottom",
  ...props
}: PercentagePieProps) {
  const { sketch, html } = splitProps(props);
  const { drawing, size } = useSketch("PercentagePie", sketch);
  const percent = Number.isFinite(value)
    ? Math.max(0, Math.min(100, value))
    : 0;
  const formatter = new Intl.NumberFormat("en", {
    style: "percent",
    maximumFractionDigits: 1,
  });
  const label = formatter.format(percent / 100);
  const values = [
    { label: "Complete", value: percent },
    {
      label: "Remaining",
      value: 100 - percent,
      color: resolveColor(trackColor),
    },
  ];
  return (
    <Figure
      {...html}
      size={size}
      elevation={drawing.elevation}
      shadowColor={drawing.shadowColor}
      summary={label + " complete"}
      labelPosition={labelPosition}
      legend={labelPosition !== "inside" && <p>{label}</p>}
    >
      <Slices
        values={values}
        options={drawing.options}
        label={
          labelPosition === "inside"
            ? (_, index) => (index === (percent === 0 ? 1 : 0) ? label : null)
            : undefined
        }
      />
    </Figure>
  );
}
