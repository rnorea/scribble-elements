import { forwardRef, useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { Drawing } from "./Drawing";
import { splitProps, useSketch, type LabelPosition, type SketchOptions, type Size } from "./theme";

type FieldOptions = SketchOptions & { label?: ReactNode; labelPosition?: LabelPosition; hint?: ReactNode; error?: ReactNode };
type FieldElement = "input" | "textarea" | "select";
type FieldProps<T extends FieldElement> = Omit<ComponentPropsWithoutRef<T>, "size"> & FieldOptions;
export type TextFieldProps = FieldProps<"input">;
export type TextAreaProps = FieldProps<"textarea">;
export type SelectProps = FieldProps<"select"> & { nativePicker?: boolean };

function useField<T extends FieldElement>(name: "TextField" | "TextArea" | "Select", props: FieldProps<T>) {
  const { sketch, html: { label, labelPosition, hint, error, id, className, ...html } } = splitProps(props);
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const message = error ?? hint;
  const messageId = message != null ? fieldId + "-message" : undefined;
  const { drawing, size, stateAttributes } = useSketch(name, sketch);
  return {
    wrapper: { label, labelPosition, message, messageId, error, fieldId, className, drawing, size, stateAttributes },
    input: {
      ...html,
      id: fieldId,
      "aria-invalid": html["aria-invalid"] ?? (error != null || undefined),
      "aria-describedby": [html["aria-describedby"], messageId].filter(Boolean).join(" ") || undefined
    }
  };
}

function FieldFrame({ label, labelPosition = "top", message, messageId, error, fieldId, size, className, drawing, stateAttributes, children }: {
  label?: ReactNode; labelPosition?: LabelPosition; message?: ReactNode; messageId?: string; error?: ReactNode; fieldId: string;
  size: Size; className?: string; drawing: Parameters<typeof Drawing>[0]; stateAttributes: ReturnType<typeof useSketch>["stateAttributes"]; children: ReactNode;
}) {
  return <div className={["sc-field", className].filter(Boolean).join(" ")} data-size={size} data-label-position={label != null ? labelPosition : undefined}>
    {label != null && <label htmlFor={fieldId} data-part="label">{label}</label>}
    <div data-part="frame" {...stateAttributes}><Drawing {...drawing} />{children}</div>
    {messageId && <div id={messageId} data-part={error != null ? "error" : "hint"}>{message}</div>}
  </div>;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(props, ref) {
  const { wrapper, input } = useField<"input">("TextField", props);
  return <FieldFrame {...wrapper}><input {...input} ref={ref} /></FieldFrame>;
});
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(props, ref) {
  const { wrapper, input } = useField<"textarea">("TextArea", props);
  return <FieldFrame {...wrapper}><textarea {...input} ref={ref} /></FieldFrame>;
});
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ nativePicker, ...props }, ref) {
  const { wrapper, input } = useField<"select">("Select", props);
  return <FieldFrame {...wrapper}><select {...input} ref={ref}
    data-picker={nativePicker || input.multiple ? undefined : "sketch"} /></FieldFrame>;
});

export type RadioOption = { value: string; label: ReactNode; disabled?: boolean };
export type RadioGroupProps = Omit<ComponentPropsWithoutRef<"fieldset">, "children" | "onChange"> & SketchOptions & {
  legend?: ReactNode;
  labelPosition?: LabelPosition;
  options: readonly RadioOption[];
  value?: string;
  defaultValue?: string;
  required?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
};
export const RadioGroup = forwardRef<HTMLFieldSetElement, RadioGroupProps>(function RadioGroup(props, ref) {
  const { sketch, html: { name, legend, labelPosition = "right", options, value, defaultValue, required, onChange, form, className, ...html } } = splitProps(props);
  const id = useId();
  const { drawing, size, stateAttributes } = useSketch("RadioGroup", sketch, "ellipse");
  return <fieldset {...html} style={{ ...stateAttributes.style, ...html.style }} ref={ref} form={form} className={["sc-radio", className].filter(Boolean).join(" ")} data-size={size}>
    {legend != null && <legend>{legend}</legend>}
    {options.map(option => <label key={option.value} data-sc-states={stateAttributes["data-sc-states"]} data-label-position={labelPosition}>
      <input type="radio" name={name || id} form={form} value={option.value} required={required} disabled={option.disabled}
        checked={value === undefined ? undefined : value === option.value}
        defaultChecked={value === undefined && defaultValue === option.value ? true : undefined} onChange={onChange} />
      <span data-part="frame"><Drawing {...drawing} /><span data-part="radio-dot"><Drawing shape="ellipse"
        options={{ ...drawing.options, stroke: "none", fill: drawing.options.stroke === "none" ? "currentColor" : drawing.options.stroke, fillStyle: "solid" }} /></span></span>
      <span data-part="label">{option.label}</span>
    </label>)}
  </fieldset>;
});

export type BadgeProps = ComponentPropsWithoutRef<"span"> & SketchOptions;
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(props, ref) {
  const { sketch, html: { children, className, ...html } } = splitProps(props);
  const { drawing, size } = useSketch("Badge", sketch);
  return <span {...html} ref={ref} className={["sc-badge", className].filter(Boolean).join(" ")} data-size={size}>
    <Drawing {...drawing} /><span data-part="content">{children}</span>
  </span>;
});

export type AlertProps = ComponentPropsWithoutRef<"div"> & SketchOptions;
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
  const { sketch, html: { children, className, role = "status", ...html } } = splitProps(props);
  const { drawing, size } = useSketch("Alert", sketch);
  return <div {...html} ref={ref} role={role} className={["sc-alert", className].filter(Boolean).join(" ")} data-size={size}>
    <Drawing {...drawing} /><div data-part="content">{children}</div>
  </div>;
});

export type DividerProps = ComponentPropsWithoutRef<"div"> & SketchOptions & { orientation?: "horizontal" | "vertical" };
export const Divider = forwardRef<HTMLDivElement, DividerProps>(function Divider(props, ref) {
  const { sketch, html: { orientation = "horizontal", className, ...html } } = splitProps(props);
  const { drawing, size } = useSketch("Divider", sketch);
  return <div {...html} ref={ref} role="separator" aria-orientation={orientation}
    className={["sc-divider", className].filter(Boolean).join(" ")} data-size={size} data-orientation={orientation}>
    <Drawing {...drawing} line={orientation} options={{ disableMultiStroke: true, ...drawing.options }} />
  </div>;
});
