import { forwardRef } from "react";
import { FieldFrame, useField, type FieldProps } from "../internal/FieldFrame";

export type TextAreaProps = FieldProps<"textarea">;

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea(props, ref) {
    const { wrapper, input } = useField<"textarea">("TextArea", props);
    return (
      <FieldFrame {...wrapper}>
        <textarea {...input} ref={ref} />
      </FieldFrame>
    );
  },
);
