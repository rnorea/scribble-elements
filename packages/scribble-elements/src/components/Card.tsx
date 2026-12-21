import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { Drawing } from "../internal/Drawing";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";

export type CardProps = ComponentPropsWithoutRef<"div"> & SketchOptions;
export const Card = forwardRef<HTMLDivElement, CardProps>(
  function Card(props, ref) {
    const {
      sketch,
      html: { children, className = "", ...html },
    } = splitProps(props);
    const { drawing, size } = useSketch("Card", sketch);
    return (
      <div
        {...html}
        ref={ref}
        className={"sc-card " + className}
        data-size={size}
      >
        <Drawing {...drawing} />
        <div data-part="content">{children}</div>
      </div>
    );
  },
);
