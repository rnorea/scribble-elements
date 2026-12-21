import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from "react";
import { Drawing } from "../internal/Drawing";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";

export type ProgressProps = Omit<
  ComponentPropsWithoutRef<"progress">,
  "value" | "max"
> &
  SketchOptions & {
    value?: number;
    max?: number;
  };
export const Progress = forwardRef<HTMLProgressElement, ProgressProps>(
  function Progress(props, ref) {
    const {
      sketch,
      html: { value, max = 100, className, style, ...html },
    } = splitProps(props);
    const { drawing, size } = useSketch("Progress", sketch, "pill");
    const limit = Number.isFinite(max) && max > 0 ? max : 100;
    const current =
      value === undefined || !Number.isFinite(value)
        ? undefined
        : Math.min(limit, Math.max(0, value));
    const remainder =
      current === undefined ? "65%" : 100 - (current / limit) * 100 + "%";
    return (
      <span
        className={["sc-progress", className].filter(Boolean).join(" ")}
        data-size={size}
        data-indeterminate={current === undefined}
        style={
          { ...style, "--sc-progress-remainder": remainder } as CSSProperties
        }
      >
        <progress {...html} value={current} max={limit} ref={ref} />
        <span data-part="bar">
          <Drawing
            {...drawing}
            elevation={0}
            options={{ ...drawing.options, stroke: "none" }}
          />
        </span>
        {current !== undefined && current > 0 && current < limit && (
          <span data-part="indicator">
            <Drawing
              line="vertical"
              options={{
                ...drawing.options,
                stroke:
                  drawing.options.stroke === "none"
                    ? "currentColor"
                    : drawing.options.stroke,
                disableMultiStroke: true,
              }}
            />
          </span>
        )}
        <Drawing
          {...drawing}
          options={{ ...drawing.options, fill: undefined }}
        />
      </span>
    );
  },
);
