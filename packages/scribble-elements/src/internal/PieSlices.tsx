import type { Options } from "roughjs/bin/core";
import { pen, type ChartDatum } from "./chart";
import { ChartPaths as Paths } from "./ChartPaths";
import { PaintedArtwork } from "./PaintedArtwork";

export function PieSlices({
  values,
  options,
  label,
}: {
  values: readonly ChartDatum[];
  options: Options;
  label?: (item: ChartDatum, index: number) => string | null;
}) {
  const max = Math.max(0, ...values.map((item) => item.value));
  if (!max) return null;
  const total = values.reduce((sum, item) => sum + item.value / max, 0);
  let start = -Math.PI / 2;
  const slices = values.flatMap((item, index) => {
    const fraction = item.value / max / total;
    if (!fraction) return [];
    const end = start + fraction * Math.PI * 2;
    const point = (angle: number) =>
      `${160 + 78 * Math.cos(angle)} ${102 + 78 * Math.sin(angle)}`;
    const opts = {
      ...options,
      fill:
        options.fillStyle === "outline"
          ? undefined
          : (item.color ?? options.fill),
    };
    const slice =
      fraction === 1
        ? pen.circle(160, 102, 156, opts)
        : pen.path(
            `M 160 102 L ${point(start)} A 78 78 0 ${fraction > 0.5 ? 1 : 0} 1 ${point(end)} Z`,
            opts,
          );
    const middle = (start + end) / 2;
    start = end;
    const distance = fraction === 1 ? 0 : 45;
    return [
      {
        index,
        slice,
        item,
        x: 160 + distance * Math.cos(middle),
        y: 102 + distance * Math.sin(middle),
        fontSize: Math.min(12, Math.max(6, fraction * 140)),
      },
    ];
  });
  return (
    <>
      <PaintedArtwork bounds={[320, 205]}>
        {slices.map(({ index, slice }) => (
          <Paths key={index} drawable={slice} />
        ))}
      </PaintedArtwork>
      {label &&
        slices.map(({ index, item, x, y, fontSize }) => {
          const text = label(item, index);
          return text == null ? null : (
            <text
              key={index}
              data-part="slice-label"
              x={x}
              y={y}
              fontSize={fontSize}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {text}
            </text>
          );
        })}
    </>
  );
}
