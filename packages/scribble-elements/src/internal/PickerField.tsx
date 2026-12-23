import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Drawing } from "./Drawing";
import { SketchIcon } from "../icons/SketchIcon";
import { FieldFrame, useField } from "./FieldFrame";
import {
  type useSketch,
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

export function PickerField<Value>({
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
  formatHint,
  parse,
  onChange,
  popupLabel,
  focusSelector,
  icon,
  children,
}: PickerFieldProps & {
  sketch: SketchOptions;
  formatted: string;
  serialized: string;
  formatHint: string;
  parse: (text: string) => Value | undefined;
  onChange: (value: Value) => void;
  popupLabel: string;
  focusSelector: string;
  icon: "calendar" | "clock";
  children: (
    options: ReturnType<typeof useSketch>["drawing"]["options"],
  ) => ReactNode;
}) {
  const fieldSketch = { ...sketch, shape: undefined, borderRadius: undefined };
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);
  const [invalid, setInvalid] = useState(false);
  const { wrapper, input: field } = useField<"input">("TextField", {
    ...fieldSketch,
    id,
    label,
    labelPosition,
    disabled,
    placeholder,
    error: invalid ? formatHint : undefined,
    "aria-label": accessibleName ?? (label == null ? placeholder : undefined),
  });
  const { drawing } = wrapper;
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
    panel.querySelector<HTMLElement>(focusSelector)?.focus({ preventScroll: true });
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
  }, [open, disabled, focusSelector]);
  function resetDraft() {
    setDraft(null);
    setInvalid(false);
    input.current?.setCustomValidity("");
  }
  function commit() {
    if (draft === null) return;
    const text = draft.trim();
    if (!text || text === serialized) {
      resetDraft();
      return;
    }
    const next = parse(text);
    if (next === undefined) {
      setInvalid(true);
      input.current?.setCustomValidity(formatHint);
      return;
    }
    onChange(next);
    resetDraft();
  }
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
        if (event.key === "Escape" && (open || draft !== null)) {
          event.preventDefault();
          if (open) close();
          resetDraft();
        }
      }}
    >
      <FieldFrame {...wrapper}>
        <input
          {...field}
          ref={input}
          value={draft ?? formatted}
          title={formatHint}
          onFocus={() => setDraft((current) => current ?? serialized)}
          onChange={(event) => {
            setDraft(event.target.value);
            setInvalid(false);
            event.currentTarget.setCustomValidity("");
          }}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (
              event.key === "Enter" &&
              draft !== null &&
              draft.trim() !== serialized
            ) {
              event.preventDefault();
              commit();
              event.currentTarget.reportValidity();
            }
            if (event.altKey && event.key === "ArrowDown") {
              event.preventDefault();
              commit();
              resetDraft();
              setOpen(true);
            }
          }}
        />
        <button
          type="button"
          data-part="field-end"
          disabled={disabled}
          aria-label={popupLabel}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={open ? popupId : undefined}
          onClick={() => {
            resetDraft();
            setOpen(!open);
          }}
        >
          <SketchIcon {...drawing.options} name={icon} size={16} />
        </button>
      </FieldFrame>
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
