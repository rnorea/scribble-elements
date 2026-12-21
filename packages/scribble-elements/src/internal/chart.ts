import { colors, type SketchColor } from "../theme/colors";
import { type ComponentPropsWithoutRef } from "react";
import rough from "roughjs";
import { type LabelPosition, type SketchOptions } from "../theme/theme";

export type ChartDatum = { label: string; value: number; color?: SketchColor };
export type ChartProps = Omit<
  ComponentPropsWithoutRef<"figure">,
  "children" | "title"
> &
  SketchOptions & { title?: string };
export type DataChartProps = ChartProps & { data: readonly ChartDatum[] };
export type PieLabelPosition = LabelPosition | "inside";

export const pen = rough.generator();
const palette = [
  colors.citron,
  colors.lilac,
  colors.peach,
  colors.sky,
  colors.rose,
];
export const colorAt = (index: number) => palette[index % palette.length];

export function summarize(data: readonly ChartDatum[], empty = "No data") {
  return data.length
    ? data.map((item) => item.label + ": " + item.value).join(", ")
    : empty;
}
