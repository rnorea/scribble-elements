import { colors, resolveColor, type SketchColor } from "./colors";
import { useId, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from "react";
import rough from "roughjs";
import type { Drawable, Options } from "roughjs/bin/core";
import { splitProps, useSketch, type Elevation, type LabelPosition, type SketchOptions } from "./theme";

export type ChartDatum = { label: string; value: number; color?: SketchColor };
type ChartProps = Omit<ComponentPropsWithoutRef<"figure">, "children" | "title"> & SketchOptions & { title?: string };
export type DataChartProps = ChartProps & { data: readonly ChartDatum[] };
export type PieLabelPosition = LabelPosition | "inside";
export type PieChartProps = DataChartProps & { labelPosition?: PieLabelPosition };
export type PercentagePieProps = ChartProps & { value: number; trackColor?: SketchColor; labelPosition?: PieLabelPosition };

const pen = rough.generator();
const palette = [colors.citron, colors.lilac, colors.peach, colors.sky, colors.rose];
const colorAt = (index: number) => palette[index % palette.length];

function Paths({ drawable }: { drawable: Drawable }) {
  return pen.toPaths(drawable).map((path, index) => {
    const set = drawable.sets[index];
    const opts = drawable.options;
    return <path key={index} {...path} d={pen.opsToPath(set, opts.fixedDecimalPlaceDigits)}
      strokeDasharray={(set.type === "path" ? opts.strokeLineDash : set.type === "fillSketch" ? opts.fillLineDash : undefined)?.join(" ")}
      strokeDashoffset={set.type === "path" ? opts.strokeLineDashOffset : set.type === "fillSketch" ? opts.fillLineDashOffset : undefined}
      strokeLinecap="round" strokeLinejoin="round" />;
  });
}

function Figure({ title, size, summary, legend, labelPosition = "bottom", children, className, elevation, shadowColor, ...html }: ComponentPropsWithoutRef<"figure"> & {
  size: string; summary: string; legend?: ReactNode; labelPosition?: PieLabelPosition; elevation: Elevation; shadowColor?: string;
}) {
  const id = useId();
  return <figure {...html} className={["sc-chart", className].filter(Boolean).join(" ")} data-size={size}>
    {title && <figcaption>{title}</figcaption>}
    <div data-part="chart-body" data-label-position={labelPosition}>
    <svg viewBox="0 0 320 205" role="img" aria-labelledby={id} data-elevation={elevation}
      style={shadowColor ? { "--scribble-shadow-color": shadowColor } as CSSProperties : undefined}>
      <title id={id}>{summary}</title>
      {children}
    </svg>
    {legend}
    </div>
  </figure>;
}

type Series = ChartDatum;
function summarize(data: readonly Series[], empty = "No data") {
  return data.length ? data.map(item => item.label + ": " + item.value).join(", ") : empty;
}
function Legend({ data, colors }: { data: readonly Series[]; colors: boolean }) {
  return <ul data-part="legend">{data.map((item, index) =>
    <li key={index}>{colors && <i aria-hidden="true" style={{ backgroundColor: item.color ?? colorAt(index) }} />}
      {item.label} <b>{item.value}</b></li>)}</ul>;
}

function Slices({ values, options, label }: { values: readonly Series[]; options: Options; label?: (item: Series) => string }) {
  const max = Math.max(0, ...values.map(item => item.value));
  if (!max) return null;
  const total = values.reduce((sum, item) => sum + item.value / max, 0);
  let start = -Math.PI / 2;
  const slices = values.flatMap((item, index) => {
    const fraction = item.value / max / total;
    if (!fraction) return [];
    const end = start + fraction * Math.PI * 2;
    const point = (angle: number) => `${160 + 78 * Math.cos(angle)} ${102 + 78 * Math.sin(angle)}`;
    const opts = { ...options, fill: options.fillStyle === "outline" ? undefined : item.color ?? options.fill };
    const slice = fraction === 1 ? pen.circle(160, 102, 156, opts) :
      pen.path(`M 160 102 L ${point(start)} A 78 78 0 ${fraction > .5 ? 1 : 0} 1 ${point(end)} Z`, opts);
    const middle = (start + end) / 2;
    start = end;
    const distance = fraction === 1 ? 0 : 45;
    return [{
      index, slice, item,
      x: 160 + distance * Math.cos(middle), y: 102 + distance * Math.sin(middle),
      fontSize: Math.min(12, Math.max(6, fraction * 140))
    }];
  });
  return <>
    {slices.map(({ index, slice }) => <Paths key={index} drawable={slice} />)}
    {label && slices.map(({ index, item, x, y, fontSize }) => <text key={index} data-part="slice-label"
      x={x} y={y} fontSize={fontSize} textAnchor="middle" dominantBaseline="central">{label(item)}</text>)}
  </>;
}

export function PieChart({ data, labelPosition = "bottom", ...props }: PieChartProps) {
  const { sketch, html } = splitProps(props);
  const { drawing, size } = useSketch("PieChart", sketch);
  const values = data.filter(item => Number.isFinite(item.value) && item.value > 0)
    .map((item, index) => ({ ...item, color: resolveColor(item.color) ?? (index === 0 ? drawing.options.fill : colorAt(index)) }));
  return <Figure {...html} size={size} elevation={drawing.elevation} shadowColor={drawing.shadowColor} summary={summarize(values, "No positive values")}
    labelPosition={labelPosition} legend={values.length ? labelPosition !== "inside" && <Legend data={values} colors /> : <p>No positive values</p>}>
    <Slices values={values} options={drawing.options} label={labelPosition === "inside" ? item => item.label : undefined} />
  </Figure>;
}

export function PercentagePie({ value, trackColor = "#eeeede", labelPosition = "bottom", ...props }: PercentagePieProps) {
  const { sketch, html } = splitProps(props);
  const { drawing, size } = useSketch("PercentagePie", sketch);
  const percent = Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;
  const formatter = new Intl.NumberFormat("en", { style: "percent", maximumFractionDigits: 1 });
  const label = formatter.format(percent / 100);
  const values = [{ label: "Complete", value: percent }, { label: "Remaining", value: 100 - percent, color: resolveColor(trackColor) }];
  return <Figure {...html} size={size} elevation={drawing.elevation} shadowColor={drawing.shadowColor} summary={label + " complete"}
    labelPosition={labelPosition} legend={labelPosition !== "inside" && <p>{label} complete</p>}>
    <Slices values={values} options={drawing.options} label={labelPosition === "inside" ? item => formatter.format(item.value / 100) : undefined} />
  </Figure>;
}

function Cartesian({ data, options, line }: { data: readonly Series[]; options: Options; line?: boolean }) {
  if (!data.length) return null;
  const scale = Math.max(1, ...data.map(item => Math.abs(item.value)));
  const values = data.map(item => item.value / scale);
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const y = (value: number) => 19 + (max - value) / (max - min || 1) * 154;
  const baseline = y(0);
  const step = 270 / data.length;
  const points: [number, number][] = values.map((value, index) => [28 + step * (index + .5), y(value)]);
  const axis = { stroke: options.stroke, strokeWidth: 1, roughness: .5, seed: options.seed };
  return <>
    <Paths drawable={pen.line(28, baseline, 298, baseline, axis)} />
    {line ? <>
      {points.length > 1 && <Paths drawable={pen.linearPath(points, options)} />}
      {points.map(([x, height], index) => <Paths key={index} drawable={pen.circle(x, height, 7, {
        ...options, fill: resolveColor(data[index].color) ?? options.fill
      })} />)}
    </> : points.map(([x, height], index) => height !== baseline && <Paths key={index} drawable={pen.rectangle(
      x - step * .32, Math.min(height, baseline), step * .64, Math.abs(height - baseline),
      { ...options, fill: options.fillStyle === "outline" ? undefined : resolveColor(data[index].color) ?? options.fill }
    )} />)}
  </>;
}

function DataPlot({ data, line, ...props }: DataChartProps & { line?: boolean }) {
  const { sketch, html } = splitProps(props);
  const { drawing, size } = useSketch(line ? "LineChart" : "BarChart", sketch);
  const values = data.filter(item => Number.isFinite(item.value));
  return <Figure {...html} size={size} elevation={drawing.elevation} shadowColor={drawing.shadowColor} summary={summarize(values)}
    legend={values.length ? <Legend data={values} colors={false} /> : <p>No data</p>}>
    <Cartesian data={values} line={line} options={drawing.options} />
  </Figure>;
}
export function BarChart(props: DataChartProps) { return <DataPlot {...props} />; }
export function LineChart(props: DataChartProps) { return <DataPlot {...props} line />; }
