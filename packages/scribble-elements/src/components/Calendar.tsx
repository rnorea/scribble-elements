import {
  forwardRef,
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
} from "react";
import { Drawing } from "../internal/Drawing";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";

function dateAt(date: Date, dayOffset = 0, monthOffset = 0) {
  const result = new Date(date.getTime());
  result.setHours(0, 0, 0, 0);
  result.setDate(1);
  result.setMonth(date.getMonth() + monthOffset);
  result.setDate(date.getDate() + dayOffset);
  return result;
}

export type CalendarProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "onChange" | "defaultValue"
> &
  SketchOptions & {
    value?: Date | null;
    defaultValue?: Date;
    defaultMonth?: Date;
    locale?: string;
    minDate?: Date;
    maxDate?: Date;
    onChange?: (date: Date) => void;
  };

export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(
  function Calendar(props, ref) {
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
        className,
        ...html
      },
    } = splitProps(props);
    const { drawing, size } = useSketch("Calendar", sketch, "circle");
    const [selected, setSelected] = useState(defaultValue);
    const [view, setView] = useState(
      () => defaultMonth ?? value ?? defaultValue ?? new Date(),
    );
    const headingId = useId();
    const today = dateAt(new Date()).getTime();
    const selection = value === undefined ? selected : value;
    const selectedDay = selection ? dateAt(selection).getTime() : undefined;
    const first = dateAt(view, 1 - view.getDate());
    const nextMonth = dateAt(first, 0, 1);
    const min = minDate ? dateAt(minDate).getTime() : -Infinity;
    const max = maxDate ? dateAt(maxDate).getTime() : Infinity;
    const monthLabel = new Intl.DateTimeFormat(locale, {
      month: "long",
      year: "numeric",
    });
    const weekdayLabel = new Intl.DateTimeFormat(locale, { weekday: "short" });
    const dateLabel = new Intl.DateTimeFormat(locale, { dateStyle: "full" });
    const dayLabel = new Intl.NumberFormat(locale);
    const days = Array.from({ length: 42 }, (_, index) =>
      dateAt(first, index - first.getDay()),
    );

    function moveFocus(event: KeyboardEvent<HTMLButtonElement>) {
      const offsets: Record<string, number> = {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -7,
        ArrowDown: 7,
      };
      const offset = offsets[event.key];
      if (!offset) return;
      event.preventDefault();
      const buttons = Array.from(
        event.currentTarget.closest("table")?.querySelectorAll("button") ?? [],
      );
      const next = buttons[buttons.indexOf(event.currentTarget) + offset];
      if (next && !next.disabled) next.focus();
    }

    return (
      <div
        {...html}
        ref={ref}
        className={["sc-calendar", className].filter(Boolean).join(" ")}
        data-size={size}
      >
        <div data-part="navigation">
          <button
            type="button"
            aria-label="Previous month"
            disabled={first.getTime() <= min}
            onClick={() => setView(dateAt(first, 0, -1))}
          >
            <Drawing mark="previous" options={drawing.options} />
          </button>
          <span id={headingId} aria-live="polite">
            {monthLabel.format(first)}
          </span>
          <button
            type="button"
            aria-label="Next month"
            disabled={nextMonth.getTime() > max}
            onClick={() => setView(nextMonth)}
          >
            <Drawing mark="next" options={drawing.options} />
          </button>
        </div>
        <table aria-labelledby={headingId}>
          <thead>
            <tr>
              {days.slice(0, 7).map((date, index) => (
                <th key={index} scope="col">
                  {weekdayLabel.format(date)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 6 }, (_, week) => (
              <tr key={week}>
                {days.slice(week * 7, week * 7 + 7).map((date) => {
                  const timestamp = date.getTime();
                  const active = timestamp === selectedDay;
                  return (
                    <td key={timestamp}>
                      <button
                        type="button"
                        data-part="day"
                        data-shape={drawing.shape}
                        data-outside={date.getMonth() !== first.getMonth()}
                        aria-label={dateLabel.format(date)}
                        aria-pressed={active}
                        aria-current={timestamp === today ? "date" : undefined}
                        disabled={timestamp < min || timestamp > max}
                        onKeyDown={moveFocus}
                        onClick={() => {
                          if (value === undefined) setSelected(date);
                          onChange?.(dateAt(date));
                        }}
                      >
                        {active && <Drawing {...drawing} />}
                        <span>{dayLabel.format(date.getDate())}</span>
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  },
);
