import { forwardRef, type ReactNode } from "react";
import { FieldFrame, useField, type FieldProps } from "../internal/FieldFrame";

export type TextFieldProps = FieldProps<"input"> & { endIcon?: ReactNode };

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField({ endIcon, ...props }, ref) {
    const { wrapper, input } = useField<"input">("TextField", props);
    return (
      <FieldFrame {...wrapper}>
        <input {...input} ref={ref} />
        {endIcon && (
          <span data-part="field-end" aria-hidden="true">
            {endIcon}
          </span>
        )}
      </FieldFrame>
    );
  },
);
