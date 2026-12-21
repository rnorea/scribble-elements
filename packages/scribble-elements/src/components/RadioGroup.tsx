import {
  forwardRef,
  type ComponentPropsWithoutRef,
  useId,
  type ReactNode,
} from "react";
import { Drawing } from "../internal/Drawing";
import {
  splitProps,
  useSketch,
  type SketchOptions,
  type LabelPosition,
} from "../theme/theme";

export type RadioOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};
export type RadioGroupProps = Omit<
  ComponentPropsWithoutRef<"fieldset">,
  "children" | "onChange"
> &
  SketchOptions & {
    legend?: ReactNode;
    labelPosition?: LabelPosition;
    options: readonly RadioOption[];
    value?: string;
    defaultValue?: string;
    required?: boolean;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  };
export const RadioGroup = forwardRef<HTMLFieldSetElement, RadioGroupProps>(
  function RadioGroup(props, ref) {
    const {
      sketch,
      html: {
        name,
        legend,
        labelPosition = "right",
        options,
        value,
        defaultValue,
        required,
        onChange,
        form,
        className,
        ...html
      },
    } = splitProps(props);
    const id = useId();
    const { drawing, size, stateAttributes } = useSketch(
      "RadioGroup",
      sketch,
      "ellipse",
    );
    return (
      <fieldset
        {...html}
        style={{ ...stateAttributes.style, ...html.style }}
        ref={ref}
        form={form}
        className={["sc-radio", className].filter(Boolean).join(" ")}
        data-size={size}
      >
        {legend != null && <legend>{legend}</legend>}
        {options.map((option) => (
          <label
            key={option.value}
            data-sc-states={stateAttributes["data-sc-states"]}
            data-label-position={labelPosition}
          >
            <input
              type="radio"
              name={name || id}
              form={form}
              value={option.value}
              required={required}
              disabled={option.disabled}
              checked={value === undefined ? undefined : value === option.value}
              defaultChecked={
                value === undefined && defaultValue === option.value
                  ? true
                  : undefined
              }
              onChange={onChange}
            />
            <span data-part="frame">
              <Drawing {...drawing} />
              <span data-part="radio-dot">
                <Drawing
                  shape="ellipse"
                  options={{
                    ...drawing.options,
                    stroke: "none",
                    fill:
                      drawing.options.stroke === "none"
                        ? "currentColor"
                        : drawing.options.stroke,
                    fillStyle: "solid",
                  }}
                />
              </span>
            </span>
            <span data-part="label">{option.label}</span>
          </label>
        ))}
      </fieldset>
    );
  },
);
