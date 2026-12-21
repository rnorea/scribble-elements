import {
  forwardRef,
  type ComponentPropsWithoutRef,
  useCallback,
  type ReactNode,
} from "react";
import { Drawing } from "../internal/Drawing";
import {
  splitProps,
  useSketch,
  type SketchOptions,
  type LabelPosition,
} from "../theme/theme";

export type CheckboxProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "size" | "type" | "children"
> &
  SketchOptions & {
    children?: ReactNode;
    labelPosition?: LabelPosition;
    mixed?: boolean;
    markStrokeWidth?: number;
  };
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(props, ref) {
    const {
      sketch,
      html: {
        children,
        labelPosition = "right",
        mixed = false,
        markStrokeWidth,
        className = "",
        style,
        ...html
      },
    } = splitProps(props);
    const { drawing, size, stateAttributes } = useSketch("Checkbox", sketch);
    const markOptions = {
      ...drawing.options,
      stroke:
        drawing.options.stroke === "none"
          ? "currentColor"
          : drawing.options.stroke,
      strokeWidth: markStrokeWidth ?? drawing.options.strokeWidth,
    };
    const assignRef = useCallback(
      (node: HTMLInputElement | null) => {
        if (node) node.indeterminate = mixed;
        if (typeof ref === "function") return ref(node);
        if (ref) ref.current = node;
      },
      [ref, mixed],
    );
    return (
      <label
        {...stateAttributes}
        className={"sc-checkbox " + className}
        data-size={size}
        data-label-position={labelPosition}
        style={{ ...stateAttributes.style, ...style }}
      >
        <input {...html} type="checkbox" ref={assignRef} />
        <span data-part="frame">
          <Drawing {...drawing} />
          <span data-part="mark">
            <Drawing mark="check" options={markOptions} />
          </span>
          {mixed && (
            <span data-part="mixed">
              <Drawing mark="mixed" options={markOptions} />
            </span>
          )}
        </span>
        <span data-part="label">{children}</span>
      </label>
    );
  },
);
