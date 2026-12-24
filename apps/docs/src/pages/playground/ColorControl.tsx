import { useId, useState, type PointerEvent } from "react";
import { colors as palette } from "scribble-elements";
import type { Settings } from "./settings";

// The shared palette runs from warm to cool hues, then light to dark neutrals.
const presets = Object.entries(palette).map(
  ([name, hex]) => [name[0].toUpperCase() + name.slice(1), hex] as const,
);
const quickColors = [
  ["Citron", palette.citron],
  ["Lilac", palette.lilac],
  ["Peach", palette.peach],
] as const;
const noFill = ["None", "none"] as const;
export const strokeColors = [["Ink", palette.ink], ...quickColors] as const;
export const fillColors = [noFill, ...quickColors] as const;
const fillPresets = [...presets, noFill];

function hexToHsv(hex: string, fallbackHue: number) {
  const color = Number.parseInt(hex.slice(1), 16);
  const red = ((color >> 16) & 255) / 255;
  const green = ((color >> 8) & 255) / 255;
  const blue = (color & 255) / 255;
  const brightness = Math.max(red, green, blue);
  const delta = brightness - Math.min(red, green, blue);
  if (!delta) return { hue: fallbackHue, saturation: 0, brightness };
  const sector =
    brightness === red
      ? (green - blue) / delta
      : brightness === green
        ? (blue - red) / delta + 2
        : (red - green) / delta + 4;
  return {
    hue: (sector * 60 + 360) % 360,
    saturation: delta / brightness,
    brightness,
  };
}

function hsvToHex(hue: number, saturation: number, brightness: number) {
  const channels = [5, 3, 1].map((offset) => {
    const sector = (offset + hue / 60) % 6;
    const channel =
      brightness *
      (1 - saturation * Math.max(0, Math.min(sector, 4 - sector, 1)));
    return Math.round(channel * 255)
      .toString(16)
      .padStart(2, "0");
  });
  return "#" + channels.join("");
}

export function ColorControl({
  label,
  choices,
  value,
  onChange,
}: {
  label: string;
  choices: readonly (readonly [string, string])[];
  value: string;
  onChange: (value: string) => void;
}) {
  const popupId = useId();
  const allowNone = choices.some(([, color]) => color === "none");
  const [lastHue, setLastHue] = useState(0);
  const [hexDraft, setHexDraft] = useState<string | null>(null);
  const pickerColor = value === "none" ? palette.citron : value;
  const { hue, saturation, brightness } = hexToHsv(pickerColor, lastHue);
  function updateColor(
    nextHue: number,
    nextSaturation: number,
    nextBrightness: number,
  ) {
    setLastHue(nextHue);
    onChange(hsvToHex(nextHue, nextSaturation, nextBrightness));
  }
  function selectPoint(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - box.left) / box.width));
    const y = Math.max(0, Math.min(1, (event.clientY - box.top) / box.height));
    updateColor(hue, x, 1 - y);
  }
  const swatches = (entries: typeof choices) =>
    entries.map(([name, color]) => (
      <button
        className="swatch"
        type="button"
        key={name}
        title={name}
        aria-label={name}
        aria-pressed={value.toLowerCase() === color.toLowerCase()}
        data-no-fill={color === "none" || undefined}
        style={{ backgroundColor: color === "none" ? "transparent" : color }}
        onClick={() => onChange(color)}
      />
    ));
  return (
    <div className="field-label" role="group" aria-label={label}>
      <span>{label}</span>
      <div className="color-options">
        {swatches(choices)}
        <button
          type="button"
          className="swatch custom-swatch"
          popoverTarget={popupId}
          aria-label={"Custom " + label.toLowerCase()}
          title="More colors"
          style={{ backgroundColor: pickerColor }}
        >
          +
        </button>
        <div
          id={popupId}
          className="picker-popover color-popover"
          popover="auto"
          role="group"
          aria-label={label + " palette"}
        >
          <div
            className="color-plane"
            aria-hidden="true"
            style={{ backgroundColor: `hsl(${hue} 100% 50%)` }}
            onPointerDown={(event) => {
              if (event.button !== 0) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              selectPoint(event);
            }}
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                selectPoint(event);
            }}
          >
            <span
              className="color-point"
              style={{
                left: saturation * 100 + "%",
                top: (1 - brightness) * 100 + "%",
                backgroundColor: pickerColor,
              }}
            />
          </div>
          <input
            className="color-hue"
            type="range"
            min={0}
            max={359}
            step="any"
            aria-label={label + " hue"}
            value={hue}
            onChange={(event) =>
              updateColor(event.target.valueAsNumber, saturation, brightness)
            }
          />
          <label className="custom-color-row">
            Hex
            <input
              type="text"
              className="number-input"
              spellCheck={false}
              maxLength={7}
              value={hexDraft ?? (value === "none" ? "" : value)}
              onChange={(event) => setHexDraft(event.target.value)}
              onBlur={() => {
                const hex = hexDraft?.trim().replace(/^#/, "");
                if (hex && /^[\da-f]{6}$/i.test(hex))
                  onChange("#" + hex.toLowerCase());
                setHexDraft(null);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") event.currentTarget.blur();
              }}
            />
          </label>
          <div
            className="color-options preset-colors"
            role="group"
            aria-label="Preset colors"
          >
            {swatches(allowNone ? fillPresets : presets)}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TextColorControls({
  settings,
  canMatchStroke,
  onChange,
  onMatchStroke,
}: {
  settings: Settings;
  canMatchStroke: boolean;
  onChange: (color: string | undefined) => void;
  onMatchStroke: (checked: boolean) => void;
}) {
  const matching = canMatchStroke && settings.textUsesStroke;
  return (
    <>
      {matching ? (
        <div className="field-label">
          <span>Text color</span>
          <span className="linked-color">
            <span
              className="swatch"
              style={{ backgroundColor: settings.ink }}
            />
            {settings.ink}
          </span>
        </div>
      ) : (
        <ColorControl
          label="Text color"
          choices={strokeColors}
          value={settings.textColor ?? palette.ink}
          onChange={onChange}
        />
      )}
      {canMatchStroke && (
        <label className="ink-control">
          Match stroke color
          <input
            type="checkbox"
            checked={matching}
            onChange={(event) => onMatchStroke(event.target.checked)}
          />
        </label>
      )}
      {!matching && settings.textColor !== undefined && (
        <button
          type="button"
          className="text-btn prop-reset"
          onClick={() => onChange(undefined)}
        >
          Use default text color
        </button>
      )}
    </>
  );
}
