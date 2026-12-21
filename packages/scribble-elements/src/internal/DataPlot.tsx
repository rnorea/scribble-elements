import type { Options } from "roughjs/bin/core";
import { resolveColor } from "../theme/colors";
import { ChartPaths as Paths } from "./ChartPaths";
import { splitProps, useSketch } from "../theme/theme";
import { ChartFigure as Figure } from "./ChartFigure";
import { ChartLegend as Legend } from "./ChartLegend";
import { pen, summarize, type ChartDatum, type DataChartProps } from "./chart";
import { PaintedArtwork } from "./PaintedArtwork";

export function DataPlot({
  data,
  line,
  ...props
}: DataChartProps & { line?: boolean }) {
  const { sketch, html } = splitProps(props);
  const { drawing, size } = useSketch(line ? "LineChart" : "BarChart", sketch);
  const values = data.filter((item) => Number.isFinite(item.value));
  return (
    <Figure
      {...html}
      size={size}
      elevation={drawing.elevation}
      shadowColor={drawing.shadowColor}
      summary={summarize(values)}
      legend={
        values.length ? <Legend data={values} colors={false} /> : <p>No data</p>
      }
    >
      <PaintedArtwork bounds={[320, 205]}>
        <Cartesian data={values} line={line} options={drawing.options} />
      </PaintedArtwork>
    </Figure>
  );
}

function Cartesian({
  data,
  options,
  line,
}: {
  data: readonly ChartDatum[];
  options: Options;
  line?: boolean;
}) {
  if (!data.length) return null;
  const scale = Math.max(1, ...data.map((item) => Math.abs(item.value)));
  const values = data.map((item) => item.value / scale);
  const min = Math.min(0, ...values);
  const max = Math.max(0, ...values);
  const y = (value: number) => 19 + ((max - value) / (max - min || 1)) * 154;
  const baseline = y(0);
  const step = 270 / data.length;
  const points: [number, number][] = values.map((value, index) => [
    28 + step * (index + 0.5),
    y(value),
  ]);
  const axis = {
    stroke: options.stroke,
    strokeWidth: 1,
    roughness: 0.5,
    seed: options.seed,
  };
  return (
    <>
      <Paths drawable={pen.line(28, baseline, 298, baseline, axis)} />
      {line ? (
        <>
          {points.length > 1 && (
            <Paths drawable={pen.linearPath(points, options)} />
          )}
          {points.map(([x, height], index) => (
            <Paths
              key={index}
              drawable={pen.circle(x, height, 7, {
                ...options,
                fill: resolveColor(data[index].color) ?? options.fill,
              })}
            />
          ))}
        </>
      ) : (
        points.map(
          ([x, height], index) =>
            height !== baseline && (
              <Paths
                key={index}
                drawable={pen.rectangle(
                  x - step * 0.32,
                  Math.min(height, baseline),
                  step * 0.64,
                  Math.abs(height - baseline),
                  {
                    ...options,
                    fill:
                      options.fillStyle === "outline"
                        ? undefined
                        : (resolveColor(data[index].color) ?? options.fill),
                  },
                )}
              />
            ),
        )
      )}
    </>
  );
}
