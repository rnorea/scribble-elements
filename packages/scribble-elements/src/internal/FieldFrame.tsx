import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { Drawing } from "./Drawing";
import {
  splitProps,
  useSketch,
  type SketchOptions,
  type LabelPosition,
  type Size,
} from "../theme/theme";

type FieldOptions = SketchOptions & {
  label?: ReactNode;
  labelPosition?: LabelPosition;
  hint?: ReactNode;
  error?: ReactNode;
};
type FieldElement = "input" | "textarea" | "select";
export type FieldProps<T extends FieldElement> = Omit<
  ComponentPropsWithoutRef<T>,
  "size"
> &
  FieldOptions;

export function useField<T extends FieldElement>(
  name: "TextField" | "TextArea" | "Select",
  props: FieldProps<T>,
) {
  const {
    sketch,
    html: { label, labelPosition, hint, error, id, className, ...html },
  } = splitProps(props);
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const message = error ?? hint;
  const messageId = message != null ? fieldId + "-message" : undefined;
  const { drawing, size, stateAttributes } = useSketch(name, sketch);
  return {
    wrapper: {
      label,
      labelPosition,
      message,
      messageId,
      error,
      fieldId,
      className,
      drawing,
      size,
      stateAttributes,
    },
    input: {
      ...html,
      id: fieldId,
      "aria-invalid": html["aria-invalid"] ?? (error != null || undefined),
      "aria-describedby":
        [html["aria-describedby"], messageId].filter(Boolean).join(" ") ||
        undefined,
    },
  };
}

export function FieldFrame({
  label,
  labelPosition = "top",
  message,
  messageId,
  error,
  fieldId,
  size,
  className,
  drawing,
  stateAttributes,
  children,
}: {
  label?: ReactNode;
  labelPosition?: LabelPosition;
  message?: ReactNode;
  messageId?: string;
  error?: ReactNode;
  fieldId: string;
  size: Size;
  className?: string;
  drawing: Parameters<typeof Drawing>[0];
  stateAttributes: ReturnType<typeof useSketch>["stateAttributes"];
  children: ReactNode;
}) {
  return (
    <div
      className={["sc-field", className].filter(Boolean).join(" ")}
      data-size={size}
      data-label-position={label != null ? labelPosition : undefined}
    >
      {label != null && (
        <label htmlFor={fieldId} data-part="label">
          {label}
        </label>
      )}
      <div data-part="frame" {...stateAttributes}>
        <Drawing {...drawing} />
        {children}
      </div>
      {messageId && (
        <div id={messageId} data-part={error != null ? "error" : "hint"}>
          {message}
        </div>
      )}
    </div>
  );
}
