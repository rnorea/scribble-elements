import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { Drawing } from "../internal/Drawing";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";

export type ButtonProps = ComponentPropsWithoutRef<"button"> & SketchOptions;
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(props, ref) {
    const {
      sketch,
      html: { children, className = "", type = "button", ...html },
    } = splitProps(props);
    const { drawing, size, stateAttributes } = useSketch("Button", sketch);
    return (
      <button
        {...html}
        {...stateAttributes}
        style={{ ...stateAttributes.style, ...html.style }}
        ref={ref}
        type={type}
        className={"sc-button " + className}
        data-size={size}
      >
        <Drawing {...drawing} />
        <span data-part="content">{children}</span>
      </button>
    );
  },
);
