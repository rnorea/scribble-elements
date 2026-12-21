import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Drawing } from "./Drawing";
import { SketchIcon } from "../icons/SketchIcon";
import { TextField } from "../components/TextField";
import {
  useSketch,
  type LabelPosition,
  type SketchOptions,
} from "../theme/theme";

export type PickerFieldProps = SketchOptions & {
  label?: ReactNode;
  labelPosition?: LabelPosition;
  name?: string;
  id?: string;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
};

export function PickerField({
  sketch,
  label,
  labelPosition,
  name,
  id,
  disabled,
  placeholder,
  className,
  "aria-label": accessibleName,
  formatted,
  serialized,
  popupLabel,
  focusSelector,
  icon,
  children,
}: PickerFieldProps & {
  sketch: SketchOptions;
  formatted: string;
  serialized: string;
  popupLabel: string;
  focusSelector: string;
  icon: "calendar" | "clock";
  children: (
    options: ReturnType<typeof useSketch>["drawing"]["options"],
  ) => ReactNode;
}) {
  const fieldSketch = { ...sketch, shape: undefined, borderRadius: undefined };
  const { drawing } = useSketch("TextField", fieldSketch);
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const popupId = useId();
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
      panel.style.left =
        Math.max(6, Math.min(anchor.left, window.innerWidth - width - 6)) +
        "px";
      panel.style.top =
        (below + height <= window.innerHeight - 6
          ? below
          : Math.max(6, above)) + "px";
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
  return (
    <div
      className={["sc-date-input", className].filter(Boolean).join(" ")}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          close();
        }
      }}
    >
      <TextField
        {...fieldSketch}
        seed={drawing.options.seed}
        ref={input}
        id={id}
        endIcon={<SketchIcon {...drawing.options} name={icon} size={16} />}
        label={label}
        labelPosition={labelPosition}
        aria-label={accessibleName ?? (label == null ? placeholder : undefined)}
        readOnly
        disabled={disabled}
        value={formatted}
        placeholder={placeholder}
        aria-haspopup="dialog"
        aria-expanded={open && !disabled}
        aria-controls={open && !disabled ? popupId : undefined}
        onClick={() => setOpen(true)}
        onKeyDown={(event) => {
          if (["Enter", " ", "ArrowDown"].includes(event.key)) {
            event.preventDefault();
            if (open)
              popup.current?.querySelector<HTMLElement>(focusSelector)?.focus();
            else setOpen(true);
          }
        }}
      />
      {name && (
        <input
          type="hidden"
          name={name}
          value={serialized}
          disabled={disabled}
        />
      )}
      {open && !disabled && (
        <div
          ref={popup}
          popover="auto"
          id={popupId}
          className="sc-date-picker"
          role="dialog"
          aria-label={popupLabel}
        >
          <div data-part="picker-frame">
            <Drawing
              {...drawing}
              options={{ ...drawing.options, fill: undefined }}
            />
            <div data-part="picker-content">{children(drawing.options)}</div>
          </div>
        </div>
      )}
    </div>
  );
}
