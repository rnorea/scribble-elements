import { useState } from "react";
import { PickerField, type PickerFieldProps } from "../internal/PickerField";
import { Calendar, type CalendarProps } from "./Calendar";
import { splitProps } from "../theme/theme";

export type DateInputProps = PickerFieldProps &
  Pick<
    CalendarProps,
    | "value"
    | "defaultValue"
    | "defaultMonth"
    | "locale"
    | "minDate"
    | "maxDate"
    | "onChange"
  >;

export function DateInput(props: DateInputProps) {
  const {
    sketch,
    html: {
      value,
      defaultValue,
      defaultMonth,
      locale,
      minDate,
      maxDate,
      onChange,
      placeholder = "Select a date",
      ...field
    },
  } = splitProps(props);
  const [selected, setSelected] = useState(defaultValue);
  const date = value === undefined ? selected : value;
  const formatted = date ? new Intl.DateTimeFormat(locale).format(date) : "";
  const serialized = date
    ? [
        String(date.getFullYear()).padStart(4, "0"),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-")
    : "";
  return (
    <PickerField
      {...field}
      sketch={sketch}
      placeholder={placeholder}
      formatted={formatted}
      serialized={serialized}
      popupLabel="Choose a date"
      icon="calendar"
      focusSelector={
        '[aria-pressed="true"]:not(:disabled), [data-part="day"]:not(:disabled)'
      }
    >
      {(options) => (
        <Calendar
          {...sketch}
          {...options}
          value={date ?? null}
          defaultMonth={defaultMonth}
          locale={locale}
          minDate={minDate}
          maxDate={maxDate}
          onChange={(next) => {
            if (value === undefined) setSelected(next);
            onChange?.(next);
          }}
        />
      )}
    </PickerField>
  );
}
