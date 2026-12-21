import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { Drawing } from "../internal/Drawing";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";

export type BadgeProps = ComponentPropsWithoutRef<"span"> & SketchOptions;
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  function Badge(props, ref) {
    const {
      sketch,
      html: { children, className, ...html },
    } = splitProps(props);
    const { drawing, size } = useSketch("Badge", sketch);
    return (
      <span
        {...html}
        ref={ref}
        className={["sc-badge", className].filter(Boolean).join(" ")}
        data-size={size}
      >
        <Drawing {...drawing} />
        <span data-part="content">{children}</span>
      </span>
    );
  },
);
