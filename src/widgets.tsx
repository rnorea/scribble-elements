import { forwardRef, useEffect, useId, useRef, useState, type ComponentPropsWithoutRef, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Drawing } from "./Drawing";
import { TextField } from "./moreComponents";
import { splitProps, useSketch, type LabelPosition, type SketchOptions } from "./theme";

function dateAt(date: Date, dayOffset = 0, monthOffset = 0) {
  const result = new Date(date.getTime());
  result.setHours(0, 0, 0, 0);
  result.setDate(1);
  result.setMonth(date.getMonth() + monthOffset);
  result.setDate(date.getDate() + dayOffset);
  return result;
}

export type CalendarProps = Omit<ComponentPropsWithoutRef<"div">, "onChange" | "defaultValue"> & SketchOptions & {
  value?: Date | null;
  defaultValue?: Date;
  defaultMonth?: Date;
  locale?: string;
  minDate?: Date;
  maxDate?: Date;
  onChange?: (date: Date) => void;
};

export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(function Calendar(props, ref) {
  const { sketch, html: { value, defaultValue, defaultMonth, locale, minDate, maxDate, onChange, className, ...html } } = splitProps(props);
  const { drawing, size } = useSketch("Calendar", sketch, "circle");
  const [selected, setSelected] = useState(defaultValue);
  const [view, setView] = useState(() => defaultMonth ?? value ?? defaultValue ?? new Date());
  const headingId = useId();
  const today = dateAt(new Date()).getTime();
  const selection = value === undefined ? selected : value;
  const selectedDay = selection ? dateAt(selection).getTime() : undefined;
  const first = dateAt(view, 1 - view.getDate());
  const nextMonth = dateAt(first, 0, 1);
  const min = minDate ? dateAt(minDate).getTime() : -Infinity;
  const max = maxDate ? dateAt(maxDate).getTime() : Infinity;
  const monthLabel = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
  const weekdayLabel = new Intl.DateTimeFormat(locale, { weekday: "short" });
  const dateLabel = new Intl.DateTimeFormat(locale, { dateStyle: "full" });
  const dayLabel = new Intl.NumberFormat(locale);
  const days = Array.from({ length: 42 }, (_, index) => dateAt(first, index - first.getDay()));

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>) {
    const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    const offset = offsets[event.key];
    if (!offset) return;
    event.preventDefault();
    const buttons = Array.from(event.currentTarget.closest("table")?.querySelectorAll("button") ?? []);
    const next = buttons[buttons.indexOf(event.currentTarget) + offset];
    if (next && !next.disabled) next.focus();
  }

  return <div {...html} ref={ref} className={["sc-calendar", className].filter(Boolean).join(" ")} data-size={size}>
    <div data-part="navigation">
      <button type="button" aria-label="Previous month" disabled={first.getTime() <= min}
        onClick={() => setView(dateAt(first, 0, -1))}>‹</button>
      <span id={headingId} aria-live="polite">{monthLabel.format(first)}</span>
      <button type="button" aria-label="Next month" disabled={nextMonth.getTime() > max}
        onClick={() => setView(nextMonth)}>›</button>
    </div>
    <table aria-labelledby={headingId}>
      <thead><tr>{days.slice(0, 7).map((date, index) => <th key={index} scope="col">{weekdayLabel.format(date)}</th>)}</tr></thead>
      <tbody>{Array.from({ length: 6 }, (_, week) => <tr key={week}>
        {days.slice(week * 7, week * 7 + 7).map(date => {
          const timestamp = date.getTime();
          const active = timestamp === selectedDay;
          return <td key={timestamp}><button type="button" data-part="day" data-shape={drawing.shape}
            data-outside={date.getMonth() !== first.getMonth()} aria-label={dateLabel.format(date)}
            aria-pressed={active} aria-current={timestamp === today ? "date" : undefined}
            disabled={timestamp < min || timestamp > max} onKeyDown={moveFocus} onClick={() => {
              if (value === undefined) setSelected(date);
              onChange?.(dateAt(date));
            }}>
            {active && <Drawing {...drawing} />}<span>{dayLabel.format(date.getDate())}</span>
          </button></td>;
        })}
      </tr>)}</tbody>
    </table>
  </div>;
});

export type DateInputProps = SketchOptions & Pick<CalendarProps, "value" | "defaultValue" | "defaultMonth" | "locale" | "minDate" | "maxDate" | "onChange"> & {
  label?: ReactNode;
  labelPosition?: LabelPosition;
  name?: string;
  id?: string;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
};

export function DateInput(props: DateInputProps) {
  const { sketch, html: { value, defaultValue, defaultMonth, locale, minDate, maxDate, onChange, label, labelPosition, name, id, disabled, placeholder = "Select a date", className, "aria-label": accessibleName } } = splitProps(props);
  const [selected, setSelected] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const popupId = useId();
  const date = value === undefined ? selected : value;
  const formatted = date ? new Intl.DateTimeFormat(locale).format(date) : "";
  const serialized = date ? [String(date.getFullYear()).padStart(4, "0"), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-") : "";
  useEffect(() => {
    const panel = popup.current;
    const field = input.current;
    if (!open || !panel || !field) return;
    function position() {
      if (!panel || !field) return;
      const anchor = field.getBoundingClientRect();
      const { width, height } = panel.getBoundingClientRect();
      const below = anchor.bottom + 6;
      const above = anchor.top - height - 6;
      panel.style.left = Math.max(6, Math.min(anchor.left, window.innerWidth - width - 6)) + "px";
      panel.style.top = (below + height <= window.innerHeight - 6 ? below : Math.max(6, above)) + "px";
    }
    panel.showPopover();
    position();
    panel.addEventListener("toggle", sync);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    function sync() {
      if (panel && !panel.matches(":popover-open")) setOpen(false);
    }
    return () => {
      panel.removeEventListener("toggle", sync);
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
      if (panel.matches(":popover-open")) panel.hidePopover();
    };
  }, [open, disabled]);
  function close() {
    setOpen(false);
    input.current?.focus();
  }
  return <div className={["sc-date-input", className].filter(Boolean).join(" ")}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onKeyDown={event => { if (event.key === "Escape" && open) { event.preventDefault(); close(); } }}>
    <TextField {...sketch} shape={undefined} borderRadius={undefined} ref={input} id={id}
      label={label} labelPosition={labelPosition} aria-label={accessibleName ?? (label == null ? placeholder : undefined)}
      readOnly disabled={disabled} value={formatted} placeholder={placeholder} aria-haspopup="dialog"
      aria-expanded={open && !disabled} aria-controls={open && !disabled ? popupId : undefined}
      onClick={() => setOpen(true)} onKeyDown={event => {
        if (["Enter", " ", "ArrowDown"].includes(event.key)) {
          event.preventDefault();
          if (open) document.getElementById(popupId)?.querySelector<HTMLButtonElement>('[aria-pressed="true"]:not(:disabled), [data-part="day"]:not(:disabled)')?.focus();
          else setOpen(true);
        }
      }} />
    {name && <input type="hidden" name={name} value={serialized} disabled={disabled} />}
    {open && !disabled && <div ref={popup} popover="auto" id={popupId} className="sc-date-picker" role="dialog" aria-label="Choose a date">
      <Calendar {...sketch} value={date ?? null} defaultMonth={defaultMonth} locale={locale} minDate={minDate} maxDate={maxDate}
        onChange={next => { if (value === undefined) setSelected(next); close(); onChange?.(next); }} />
    </div>}
  </div>;
}

export type SwitchProps = Omit<ComponentPropsWithoutRef<"input">, "size" | "type" | "children"> & SketchOptions & {
  children?: ReactNode; labelPosition?: LabelPosition;
};
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(props, ref) {
  const { sketch, html: { children, labelPosition = "right", className, ...html } } = splitProps(props);
  const { drawing, size, stateAttributes } = useSketch("Switch", sketch, "pill");
  return <label {...stateAttributes} className={["sc-switch", className].filter(Boolean).join(" ")} data-size={size} data-label-position={labelPosition}>
    <input {...html} type="checkbox" role="switch" ref={ref} />
    <span data-part="track">
      <Drawing {...drawing} />
      <span data-part="thumb"><Drawing shape="circle" options={{
        ...drawing.options, fill: "var(--scribble-switch-thumb, #fffef8)", fillStyle: "solid"
      }} /></span>
    </span>
    <span data-part="label">{children}</span>
  </label>;
});

export type ProgressProps = Omit<ComponentPropsWithoutRef<"progress">, "value" | "max"> & SketchOptions & {
  value?: number;
  max?: number;
};
export const Progress = forwardRef<HTMLProgressElement, ProgressProps>(function Progress(props, ref) {
  const { sketch, html: { value, max = 100, className, style, ...html } } = splitProps(props);
  const { drawing, size } = useSketch("Progress", sketch, "pill");
  const limit = Number.isFinite(max) && max > 0 ? max : 100;
  const current = value === undefined || !Number.isFinite(value) ? undefined : Math.min(limit, Math.max(0, value));
  const remainder = current === undefined ? "65%" : (100 - current / limit * 100) + "%";
  return <span className={["sc-progress", className].filter(Boolean).join(" ")} data-size={size}
    data-indeterminate={current === undefined} style={{ ...style, "--sc-progress-remainder": remainder } as CSSProperties}>
    <progress {...html} value={current} max={limit} ref={ref} />
    <span data-part="bar"><Drawing {...drawing} elevation={0} options={{ ...drawing.options, stroke: "none" }} /></span>
    {current !== undefined && current > 0 && current < limit && <span data-part="indicator">
      <Drawing line="vertical" options={{ ...drawing.options, stroke: drawing.options.stroke === "none" ? "currentColor" : drawing.options.stroke, disableMultiStroke: true }} />
    </span>}
    <Drawing {...drawing} options={{ ...drawing.options, fill: undefined }} />
  </span>;
});
