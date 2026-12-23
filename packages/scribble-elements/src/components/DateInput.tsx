import { useState } from "react";
import { PickerField, type PickerFieldProps } from "../internal/PickerField";
import { Calendar, type CalendarProps } from "./Calendar";
import { splitProps } from "../theme/theme";

function dayStart(date: Date) {
  return new Date(date.getTime()).setHours(0, 0, 0, 0);
}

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
  function parse(text: string) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return;
    const [year, month, day] = text.split("-").map(Number);
    const next = new Date(0);
    next.setHours(0, 0, 0, 0);
    next.setFullYear(year, month - 1, day);
    if (
      next.getFullYear() !== year ||
      next.getMonth() !== month - 1 ||
      next.getDate() !== day ||
      (minDate && next.getTime() < dayStart(minDate)) ||
      (maxDate && next.getTime() > dayStart(maxDate))
    ) return;
    return next;
  }
  function change(next: Date) {
    if (value === undefined) setSelected(next);
    onChange?.(next);
  }
  return (
    <PickerField
      {...field}
      sketch={sketch}
      placeholder={placeholder}
      formatted={formatted}
      serialized={serialized}
      formatHint="Enter a valid date in YYYY-MM-DD format within the allowed range."
      parse={parse}
      onChange={change}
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
          onChange={change}
        />
      )}
    </PickerField>
  );
}
