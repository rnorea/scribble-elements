import { colorAt, type ChartDatum } from "./chart";

export function ChartLegend({
  data,
  colors,
}: {
  data: readonly ChartDatum[];
  colors: boolean;
}) {
  return (
    <ul data-part="legend">
      {data.map((item, index) => (
        <li key={index}>
          {colors && (
            <i
              aria-hidden="true"
              style={{ backgroundColor: item.color ?? colorAt(index) }}
            />
          )}
          {item.label} <b>{item.value}</b>
        </li>
      ))}
    </ul>
  );
}
