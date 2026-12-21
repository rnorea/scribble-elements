import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { Drawing } from "../internal/Drawing";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";

export type DividerProps = ComponentPropsWithoutRef<"div"> &
  SketchOptions & { orientation?: "horizontal" | "vertical" };
export const Divider = forwardRef<HTMLDivElement, DividerProps>(
  function Divider(props, ref) {
    const {
      sketch,
      html: { orientation = "horizontal", className, ...html },
    } = splitProps(props);
    const { drawing, size } = useSketch("Divider", sketch);
    return (
      <div
        {...html}
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        className={["sc-divider", className].filter(Boolean).join(" ")}
        data-size={size}
        data-orientation={orientation}
      >
        <Drawing
          {...drawing}
          line={orientation}
          options={{ disableMultiStroke: true, ...drawing.options }}
        />
      </div>
    );
  },
);
