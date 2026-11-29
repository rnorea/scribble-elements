import { forwardRef, useCallback, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { Drawing } from "./Drawing";
import { splitProps, useSketch, type LabelPosition, type SketchOptions } from "./theme";

export type ButtonProps = ComponentPropsWithoutRef<"button"> & SketchOptions;
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(props, ref) {
  const { sketch, html: { children, className = "", type = "button", ...html } } = splitProps(props);
  const { drawing, size, stateAttributes } = useSketch("Button", sketch);
  return <button {...html} {...stateAttributes} style={{ ...stateAttributes.style, ...html.style }} ref={ref} type={type} className={"sc-button " + className} data-size={size}>
    <Drawing {...drawing} /><span data-part="content">{children}</span>
  </button>;
});

export type CardProps = ComponentPropsWithoutRef<"div"> & SketchOptions;
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(props, ref) {
  const { sketch, html: { children, className = "", ...html } } = splitProps(props);
  const { drawing, size } = useSketch("Card", sketch);
  return <div {...html} ref={ref} className={"sc-card " + className} data-size={size}>
    <Drawing {...drawing} /><div data-part="content">{children}</div>
  </div>;
});

export type CheckboxProps = Omit<ComponentPropsWithoutRef<"input">, "size" | "type" | "children"> & SketchOptions & {
  children?: ReactNode;
  labelPosition?: LabelPosition;
  mixed?: boolean;
  markStrokeWidth?: number;
};
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(props, ref) {
  const { sketch, html: { children, labelPosition = "right", mixed = false, markStrokeWidth, className = "", style, ...html } } = splitProps(props);
  const { drawing, size, stateAttributes } = useSketch("Checkbox", sketch);
  const markOptions = {
    ...drawing.options,
    stroke: drawing.options.stroke === "none" ? "currentColor" : drawing.options.stroke,
    strokeWidth: markStrokeWidth ?? drawing.options.strokeWidth
  };
  const assignRef = useCallback((node: HTMLInputElement | null) => {
    if (node) node.indeterminate = mixed;
    if (typeof ref === "function") return ref(node);
    if (ref) ref.current = node;
  }, [ref, mixed]);
  return <label {...stateAttributes} className={"sc-checkbox " + className} data-size={size} data-label-position={labelPosition}
    style={{ ...stateAttributes.style, ...style }}>
    <input {...html} type="checkbox" ref={assignRef} />
    <span data-part="frame"><Drawing {...drawing} />
      <span data-part="mark"><Drawing mark="check" options={markOptions} /></span>
      {mixed && <span data-part="mixed"><Drawing mark="mixed" options={markOptions} /></span>}
    </span>
    <span data-part="label">{children}</span>
  </label>;
});
