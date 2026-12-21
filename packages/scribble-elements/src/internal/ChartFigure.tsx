import {
  useId,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { type Elevation } from "../theme/theme";
import type { PieLabelPosition } from "./chart";

export function ChartFigure({
  title,
  size,
  summary,
  legend,
  labelPosition = "bottom",
  children,
  className,
  elevation,
  shadowColor,
  ...html
}: ComponentPropsWithoutRef<"figure"> & {
  size: string;
  summary: string;
  legend?: ReactNode;
  labelPosition?: PieLabelPosition;
  elevation: Elevation;
  shadowColor?: string;
}) {
  const id = useId();
  return (
    <figure
      {...html}
      className={["sc-chart", className].filter(Boolean).join(" ")}
      data-size={size}
    >
      {title && <figcaption>{title}</figcaption>}
      <div data-part="chart-body" data-label-position={labelPosition}>
        <svg
          viewBox="0 0 320 205"
          role="img"
          aria-labelledby={id}
          data-elevation={elevation}
          style={
            shadowColor
              ? ({ "--scribble-shadow-color": shadowColor } as CSSProperties)
              : undefined
          }
        >
          <title id={id}>{summary}</title>
          {children}
        </svg>
        {legend}
      </div>
    </figure>
  );
}
