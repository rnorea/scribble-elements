import {
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import rough from "roughjs";
import type { Options } from "roughjs/bin/core";
import { GlyphText } from "../icons/GlyphText";
import { Button } from "./Button";
import { Drawing } from "../internal/Drawing";
import { Select } from "./Select";
import { PickerField, type PickerFieldProps } from "../internal/PickerField";
import { splitProps, type SketchOptions } from "../theme/theme";

export type TimeInputProps = PickerFieldProps & {
  /** Time in 24-hour HH:mm format. */
  value?: string | null;
  defaultValue?: string;
  locale?: string;
  onChange?: (time: string) => void;
  picker?: "select" | "clock";
  /** Display AM/PM instead of 24-hour time. Defaults to true for the clock picker. */
  hour12?: boolean;
};

export function TimeInput(props: TimeInputProps) {
  const {
    sketch,
    html: {
      value,
      defaultValue,
      locale,
      onChange,
      picker = "select",
      hour12 = picker === "clock",
      placeholder = "Select a time",
      ...field
    },
  } = splitProps(props);
  const [selected, setSelected] = useState(defaultValue);
  const time = (value === undefined ? selected : value) ?? "";
  const valid = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(time);
  const formatted = valid
    ? new Intl.DateTimeFormat(locale, {
        hour: hour12 ? "numeric" : "2-digit",
        hourCycle: hour12 ? "h12" : "h23",
        minute: "2-digit",
        timeZone: "UTC",
      }).format(new Date("2000-01-01T" + time + ":00Z"))
    : "";
  const pickerTime = valid ? time : "00:00";
  function change(next: string) {
    if (value === undefined) setSelected(next);
    onChange?.(next);
  }
  return (
    <PickerField
      {...field}
      sketch={sketch}
      placeholder={placeholder}
      formatted={formatted}
      serialized={valid ? time : ""}
      formatHint="Enter a time as 14:30 or 2:30 PM."
      parse={parseTime}
      onChange={change}
      popupLabel="Choose a time"
      icon="clock"
      focusSelector={
        picker === "clock" ? '[data-part="clock-value"]' : "select"
      }
    >
      {(options) =>
        picker === "clock" ? (
          <ClockTimePicker
            options={options}
            time={valid ? time : ""}
            onChange={change}
          />
        ) : (
          <TimePicker
            sketch={sketch}
            time={pickerTime}
            hour12={hour12}
            onChange={change}
          />
        )
      }
    </PickerField>
  );
}

function TimePicker({
  sketch,
  time,
  hour12,
  onChange,
}: {
  sketch: SketchOptions;
  time: string;
  hour12: boolean;
  onChange: (time: string) => void;
}) {
  const [hour, minute] = time.split(":");
  const hours = Number(hour);
  const period = hours < 12 ? "AM" : "PM";
  const periodOffset = hours - (hours % 12);
  return (
    <div className="sc-time-picker">
      <Select
        {...sketch}
        label="Hour"
        value={hour12 ? String(hours % 12 || 12) : hour}
        onChange={(event) => {
          const next = event.target.value;
          const nextHour = hour12 ? pad((Number(next) % 12) + periodOffset) : next;
          onChange(nextHour + ":" + minute);
        }}
      >
        {hour12
          ? Array.from({ length: 12 }, (_, index) => (
              <option key={index + 1}>{index + 1}</option>
            ))
          : timeOptions(24)}
      </Select>
      <Select
        {...sketch}
        label="Minute"
        value={minute}
        onChange={(event) => onChange(hour + ":" + event.target.value)}
      >
        {timeOptions(60)}
      </Select>
      {hour12 && (
        <Select
          {...sketch}
          label="AM or PM"
          value={period}
          onChange={(event) => {
            const offset = event.target.value === "PM" ? 12 : 0;
            onChange(pad((hours % 12) + offset) + ":" + minute);
          }}
        >
          <option>AM</option>
          <option>PM</option>
        </Select>
      )}
    </div>
  );
}

function timeOptions(count: number) {
  return Array.from({ length: count }, (_, index) => {
    const value = String(index).padStart(2, "0");
    return (
      <option key={value} value={value}>
        {value}
      </option>
    );
  });
}

const pen = rough.generator();
const steps = { hour: 12, minute: 60 };
const lengths = { hour: 42, minute: 62 };
type Hand = keyof typeof steps;
const hands = ["hour", "minute"] as const;
const ticks = Array.from({ length: 60 }, (_, index) => index);
const center = 100;
const pad = (value: number) => String(value).padStart(2, "0");

function parseTime(text: string) {
  const match = /^(\d{1,2}):([0-5]\d)(?:\s*(AM|PM))?$/i.exec(text);
  if (!match) return;
  const [, digits, minutes, period] = match;
  const hours = Number(digits);
  if (!period) return hours < 24 ? pad(hours) + ":" + minutes : undefined;
  if (hours < 1 || hours > 12) return;
  return pad((hours % 12) + (period.toUpperCase() === "PM" ? 12 : 0)) + ":" + minutes;
}

function point(step: number, count: number, radius: number) {
  const angle = (step * Math.PI * 2) / count;
  return {
    x: center + Math.sin(angle) * radius,
    y: center - Math.cos(angle) * radius,
  };
}

function ClockTimePicker({
  time,
  options,
  onChange,
}: {
  time: string;
  options: Options;
  onChange: (time: string) => void;
}) {
  const [hours, minute] = (time || "00:00").split(":").map(Number);
  const hour = hours % 12;
  const afternoon = hours >= 12;
  const values = { hour, minute };
  const [active, setActive] = useState<Hand>("hour");
  const drag = useRef<{ id: number; hand: Hand; last: number | null } | null>(
    null,
  );
  const ink = {
    ...options,
    stroke: "currentColor",
    seed: (options.seed ?? 0) || 1,
  };
  const signature = JSON.stringify(ink);
  const handPaths = useMemo(() => {
    const opts: Options = JSON.parse(signature);
    function drawHand(hand: Hand) {
      const tip = center - lengths[hand];
      const shaft = pen.line(center, center, center, tip, {
        ...opts,
        strokeWidth: hand === "hour" ? 4.5 : 2.5,
        preserveVertices: true,
      });
      const dot = pen.circle(center, tip, hand === "hour" ? 8 : 7, {
        ...opts,
        fill: "currentColor",
        fillStyle: "solid",
        stroke: "none",
      });
      return [shaft, dot].flatMap((drawable) => pen.toPaths(drawable));
    }
    return { hour: drawHand("hour"), minute: drawHand("minute") };
  }, [signature]);

  function update(hand: Hand, value: number) {
    const nextHour = (hand === "hour" ? value : hour) + (afternoon ? 12 : 0);
    const next = pad(nextHour) + ":" + pad(hand === "minute" ? value : minute);
    if (next !== time) onChange(next);
  }

  function adjust(event: KeyboardEvent<HTMLButtonElement>, hand: Hand) {
    const direction =
      event.key === "ArrowUp" || event.key === "ArrowRight"
        ? 1
        : event.key === "ArrowDown" || event.key === "ArrowLeft"
          ? -1
          : 0;
    if (!direction) return;
    event.preventDefault();
    setActive(hand);
    update(hand, (values[hand] + direction + steps[hand]) % steps[hand]);
  }

  function move(event: PointerEvent<SVGSVGElement>) {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    if (Math.hypot(x, y) < rect.width * 0.04) return;
    const count = steps[current.hand];
    const value =
      (Math.round((Math.atan2(x, -y) / (Math.PI * 2)) * count) + count) % count;
    if (value === current.last) return;
    current.last = value;
    update(current.hand, value);
  }

  function start(event: PointerEvent<SVGSVGElement>) {
    if (drag.current || event.button !== 0) return;
    event.preventDefault();
    const hit = (event.target as SVGElement).closest<SVGGElement>(
      "[data-hand]",
    );
    const hand = hit ? (hit.getAttribute("data-hand") as Hand) : active;
    setActive(hand);
    drag.current = {
      id: event.pointerId,
      hand,
      last: hit ? values[hand] : null,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    if (!hit) move(event);
  }

  return (
    <div className="sc-time-picker sc-clock-picker">
      <div data-part="clock-controls" role="group" aria-label="Selected time">
        {hands.map((hand) => (
          <Button
            key={hand}
            data-part="clock-value"
            roughOptions={ink}
            borderRadius={4}
            fill={
              hand === active ? "var(--sc-clock-selection, #eae5fa)" : "none"
            }
            aria-label={
              (hand === "hour"
                ? "Hour " + (hour || 12)
                : "Minute " + pad(minute)) + ". Use arrow keys to adjust."
            }
            aria-pressed={hand === active}
            onClick={() => setActive(hand)}
            onKeyDown={(event) => adjust(event, hand)}
          >
            <GlyphText
              aria-hidden="true"
              text={hand === "hour" ? pad(hour || 12) : pad(minute)}
              height={19}
              roughOptions={ink}
              strokeWidth={5}
            />
          </Button>
        ))}
        <div role="group" aria-label="AM or PM">
          {[false, true].map((pm) => (
            <Button
              key={String(pm)}
              aria-label={pm ? "PM" : "AM"}
              roughOptions={ink}
              borderRadius={4}
              aria-pressed={afternoon === pm}
              fill={
                afternoon === pm ? "var(--sc-clock-selection, #eae5fa)" : "none"
              }
              onClick={() => {
                if (!time || pm !== afternoon)
                  onChange(pad(hour + (pm ? 12 : 0)) + ":" + pad(minute));
              }}
            >
              <GlyphText
                aria-hidden="true"
                text={pm ? "PM" : "AM"}
                height={14}
                roughOptions={ink}
                strokeWidth={5}
              />
            </Button>
          ))}
        </div>
      </div>
      <div data-part="clock-face">
        <Drawing shape="circle" options={{ ...options, fill: undefined }} />
        <svg
          viewBox="0 0 200 200"
          aria-hidden="true"
          onPointerDown={start}
          onPointerMove={move}
          onLostPointerCapture={(event) => {
            if (drag.current?.id === event.pointerId) drag.current = null;
          }}
        >
          {ticks.map((step) => {
            const outer = point(step, 60, 92);
            const inner = point(step, 60, step % 5 === 0 ? 86 : 89);
            return (
              <line
                key={step}
                x1={outer.x}
                y1={outer.y}
                x2={inner.x}
                y2={inner.y}
                stroke="currentColor"
                opacity={step % 5 === 0 ? 0.8 : 0.4}
              />
            );
          })}
          {Array.from({ length: 12 }, (_, step) => {
            const { x, y } = point(step, 12, 75);
            const label = String(step || 12);
            return (
              <GlyphText
                key={step}
                text={label}
                height={15}
                x={x - label.length * 4.5}
                y={y - 7.5}
                style={{ maxWidth: "none", height: 15 }}
                roughOptions={ink}
                strokeWidth={5}
              />
            );
          })}
          {(
            [active === "hour" ? "minute" : "hour", active] satisfies Hand[]
          ).map((unit) => {
            const angle = (values[unit] * 360) / steps[unit];
            return (
              <g
                key={unit}
                data-hand={unit}
                data-active={unit === active}
                transform={`rotate(${angle} ${center} ${center})`}
              >
                {handPaths[unit].map((path, index) => (
                  <path key={index} {...path} strokeLinecap="round" />
                ))}
                <circle
                  cx={center}
                  cy={center - lengths[unit]}
                  r="12"
                  fill="transparent"
                />
              </g>
            );
          })}
          <circle
            cx={center}
            cy={center}
            r="4"
            fill="currentColor"
            pointerEvents="none"
          />
        </svg>
      </div>
    </div>
  );
}
