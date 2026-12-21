import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { Drawing } from "../internal/Drawing";
import {
  splitProps,
  useSketch,
  type SketchOptions,
  type LabelPosition,
} from "../theme/theme";

export type SwitchProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "size" | "type" | "children"
> &
  SketchOptions & {
    children?: ReactNode;
    labelPosition?: LabelPosition;
  };
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  function Switch(props, ref) {
    const {
      sketch,
      html: { children, labelPosition = "right", className, ...html },
    } = splitProps(props);
    const { drawing, size, stateAttributes } = useSketch(
      "Switch",
      sketch,
      "pill",
    );
    return (
      <label
        {...stateAttributes}
        className={["sc-switch", className].filter(Boolean).join(" ")}
        data-size={size}
        data-label-position={labelPosition}
      >
        <input {...html} type="checkbox" role="switch" ref={ref} />
        <span data-part="track">
          <Drawing {...drawing} />
          <span data-part="thumb">
            <Drawing
              shape="circle"
              options={{
                ...drawing.options,
                fill: "var(--scribble-switch-thumb, #fffef8)",
                fillStyle: "solid",
              }}
            />
          </span>
        </span>
        <span data-part="label">{children}</span>
      </label>
    );
  },
);
