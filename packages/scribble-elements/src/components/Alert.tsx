import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { Drawing } from "../internal/Drawing";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";

export type AlertProps = ComponentPropsWithoutRef<"div"> & SketchOptions;
export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    const {
      sketch,
      html: { children, className, role = "status", ...html },
    } = splitProps(props);
    const { drawing, size } = useSketch("Alert", sketch);
    return (
      <div
        {...html}
        ref={ref}
        role={role}
        className={["sc-alert", className].filter(Boolean).join(" ")}
        data-size={size}
      >
        <Drawing {...drawing} />
        <div data-part="content">{children}</div>
      </div>
    );
  },
);
