import { useId, useState } from "react";
import {
  Container,
  SketchProvider,
  type DrawingStyle,
  type SketchOptions,
} from "scribble-elements";
import { Icon } from "../../components/Icon";

export function NumberControl({
  title,
  value,
  max,
  min = 0,
  step = 0.1,
  unit = "",
  onChange,
}: {
  title: string;
  value: number;
  max: number;
  min?: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <div className="control-line">
      <label htmlFor={id}>{title}</label>
      <div className="number-value">
        <input
          id={id}
          className="number-input"
          type="number"
          min={min}
          max={max}
          step={step}
          value={draft ?? Number(value.toFixed(2))}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={(event) => {
            const next = event.target.valueAsNumber;
            if (draft !== null && Number.isFinite(next)) {
              const rounded = Number(
                (min + Math.round((next - min) / step) * step).toFixed(8),
              );
              onChange(Math.min(max, Math.max(min, rounded)));
            }
            setDraft(null);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") event.currentTarget.blur();
          }}
        />
        {unit && <span>{unit.trim()}</span>}
      </div>
    </div>
  );
}

type StyleChoice = {
  value: string;
  label: string;
  sample: SketchOptions;
  theme?: DrawingStyle;
  background?: string;
};

export function StylePicker({
  label,
  value,
  choices,
  onChange,
}: {
  label: string;
  value: string;
  choices: StyleChoice[];
  onChange: (value: string) => void;
}) {
  const popupId = useId();
  const selected = choices.find((choice) => choice.value === value);
  const [open, setOpen] = useState(false);
  return (
    <div className="field-label">
      <span>{label}</span>
      <button
        className="style-trigger"
        type="button"
        aria-label={label + ": " + (selected?.label ?? value)}
        popoverTarget={popupId}
      >
        {selected?.label ?? value}
        <Icon name="chevron-down" size={14} />
      </button>
      <div
        id={popupId}
        className="picker-popover style-choices"
        popover="auto"
        role="group"
        aria-label={label}
        onToggle={(event) => setOpen(event.newState === "open")}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
          const buttons = Array.from(
            event.currentTarget.querySelectorAll("button"),
          );
          const index = buttons.findIndex(
            (button) => button === document.activeElement,
          );
          const next =
            index < 0 ? 0 : index + (event.key === "ArrowDown" ? 1 : -1);
          buttons[(next + buttons.length) % buttons.length]?.focus();
          event.preventDefault();
        }}
      >
        {open &&
          choices.map((choice) => (
            <button
              type="button"
              key={choice.value}
              aria-pressed={choice.value === value}
              onClick={(event) => {
                event.currentTarget
                  .closest<HTMLElement>("[popover]")
                  ?.hidePopover();
                onChange(choice.value);
              }}
            >
              {choice.label}
              <span
                className="style-sample"
                aria-hidden="true"
                style={{ backgroundColor: choice.background }}
              >
                <SketchProvider theme={choice.theme}>
                  <Container
                    {...choice.sample}
                    roughness={0}
                    seed={42}
                    style={{ width: 72, height: 22 }}
                  />
                </SketchProvider>
              </span>
            </button>
          ))}
      </div>
    </div>
  );
}
