import { website } from "../../links";
import { drawingPalette } from "../drawingPalette";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import type { Options } from "roughjs/bin/core";
import {
  Button,
  Checkbox,
  Card,
  Container,
  Dialog,
  TextField,
  TextArea,
  Select,
  RadioGroup,
  Badge,
  Alert,
  Divider,
  DateInput,
  TimeInput,
  Switch,
  Progress,
  PieChart,
  PercentagePie,
  BarChart,
  LineChart,
  Image,
  Glyph,
  GlyphText,
  SketchIcon,
  sketchIconNames,
  type SketchIconName,
  type ContainerEdges,
  type ContainerEdgePreset,
  OrderedList,
  UnorderedList,
  ListItem,
  Tabs,
  colors as palette,
  fillPresets,
  strokePresets,
  type FillPreset,
  type StrokePreset,
  type Size,
  type Shape,
  type Elevation,
  type SketchOptions,
  type LabelPosition,
  type PieLabelPosition,
  type GlyphVariant,
  type TabStyleVariant,
  type ListOrientation,
  type OrderedMarkerVariant,
  type UnorderedMarkerVariant,
} from "scribble-elements";
import { DocsHeader } from "../../components/DocsHeader";
import { Icon } from "./Icon";
import {
  drawingStyles,
  SketchProvider,
  type DrawingStyle,
} from "scribble-elements";
import "./playground.css";
import type * as PreviewEditor from "./editedPreview";

import { componentGroups, componentNames, type Kind } from "../catalog";
const shapes: Record<Shape, string> = {
  rectangle: "Rectangle",
  rounded: "Rounded",
  pill: "Pill",
  ellipse: "Ellipse",
  chamfered: "Chamfered",
  circle: "Circle",
  square: "Square",
};

function isListKind(kind: Kind) {
  return (
    kind === "OrderedList" || kind === "UnorderedList" || kind === "ListItem"
  );
}
const listItems = ["Sketch the outline", "Add color", "Sign the drawing"];

const orderedMarkers = {
  period: "Decimal (1, 2)",
  I: "I",
  i: "i",
  k: "k",
} satisfies Record<OrderedMarkerVariant, string>;
const unorderedMarkers = {
  dot: "Dot",
  ring: "Ring",
  diamond: "Diamond",
  dash: "Dash",
  start: "Start (*)",
  plus: "Plus (+)",
  timeline: "Timeline",
} satisfies Record<UnorderedMarkerVariant, string>;
const sampleListTitle = "Drawing steps";
const tabStyles = {
  none: "None",
  underline: "Underline",
  frame: "Frame",
} satisfies Record<TabStyleVariant, string>;
const tabItems = [
  {
    value: "sketch",
    label: "Sketch",
    content: "Block out the main shapes with a light pencil.",
  },
  { value: "ink", label: "Ink", content: "Trace the lines you want to keep." },
  {
    value: "color",
    label: "Color",
    content: "Fill the larger shapes before adding details.",
  },
];
const chartKinds = new Set<Kind>([
  "PieChart",
  "PercentagePie",
  "BarChart",
  "LineChart",
]);
const glyphKinds = new Set<Kind>(["Glyph", "GlyphText"]);
const pieKinds = new Set<Kind>(["PieChart", "PercentagePie"]);
const controlLabels: Partial<Record<Kind, LabelPosition>> = {
  Checkbox: "right",
  Switch: "right",
  RadioGroup: "right",
  TextField: "top",
  TextArea: "top",
  Select: "top",
  DateInput: "top",
  TimeInput: "top",
};
const hasInteractiveStates = (kind: Kind) =>
  kind === "Tabs" ||
  kind === "Button" ||
  kind === "Container" ||
  Boolean(controlLabels[kind]);
const previewStates = {
  hover: { fill: palette.lilac },
  focus: { stroke: palette.sky },
  active: { fill: palette.peach },
  checked: { fill: palette.rose },
  disabled: { opacity: 0.45 },
} satisfies SketchOptions["states"];
const labelPositions = ["left", "right", "top", "bottom"] as const;
const containerSides = [
  "top",
  "right",
  "bottom",
  "left",
] as const satisfies readonly (keyof ContainerEdges)[];
const chartData = [
  { label: "Mon", value: 28 },
  { label: "Tue", value: 44 },
  { label: "Wed", value: 36 },
  { label: "Thu", value: 52 },
];
const chartDataProp = "data={" + JSON.stringify(chartData) + "}";
const sampleImage = {
  src: "/palette.svg",
  alt: "Scribble Elements paint palette and brush",
  width: 196,
};
const radioOptions = [
  { value: "pen", label: "Pen" },
  { value: "pencil", label: "Pencil" },
];
const content: Partial<Record<Kind, string>> = {
  Button: "Push me →",
  Checkbox: "Sketch something",
  Card: "Ideas start here.",
  Select:
    '<option value="pen">Pen</option>\n  <option value="pencil">Pencil</option>',
  Badge: "Draft",
  Alert: "Your sketch was saved.",
  Switch: "Show grid",
  Container: "Field notes",
};
const exampleProps: Partial<Record<Kind, string[]>> = {
  Checkbox: ["defaultChecked"],
  TextField: ['label="Sketch title"', 'placeholder="Untitled"'],
  TextArea: ['label="Notes"', 'placeholder="Write an idea…"'],
  Select: ['label="Tool"', 'defaultValue="pen"'],
  RadioGroup: [
    'legend="Tool"',
    'defaultValue="pen"',
    "options={" + JSON.stringify(radioOptions) + "}",
  ],
  DateInput: ['label="Date"'],
  TimeInput: ['label="Time"'],
  Switch: ["defaultChecked"],
  Progress: ['aria-label="Sketch progress"'],
  PieChart: [chartDataProp],
  BarChart: [chartDataProp],
  LineChart: [chartDataProp],
  Image: [
    `src="${new URL(sampleImage.src, website).href}"`,
    `alt="${sampleImage.alt}"`,
    `width={${sampleImage.width}}`,
  ],
};

function Specimen({
  kind,
  props,
  progress,
  labelPosition,
  glyphText,
  glyphSize,
  glyphVariant,
  glyphFillWidth,
  iconName,
  iconAnimated,
  iconNonScalingStroke,
  edges,
  timePicker,
  onPress,
}: {
  kind: Kind;
  props: SketchOptions;
  progress: number;
  labelPosition: PieLabelPosition;
  glyphText: string;
  glyphSize: number;
  glyphVariant: GlyphVariant;
  glyphFillWidth: number;
  iconName: SketchIconName;
  iconAnimated: boolean;
  iconNonScalingStroke: boolean;
  edges?: ContainerEdges;
  timePicker: Settings["timePicker"];
  onPress: () => void;
}) {
  const [activeIcon, setActiveIcon] = useState<SketchIconName | null>(null);
  const iconActive = activeIcon === iconName;
  const label = labelPosition === "inside" ? undefined : labelPosition;
  switch (kind) {
    case "Button":
      return (
        <Button {...props} onClick={onPress}>
          Push me <span aria-hidden="true">→</span>
        </Button>
      );
    case "Checkbox":
      return (
        <Checkbox {...props} labelPosition={label} defaultChecked>
          {content.Checkbox}
        </Checkbox>
      );
    case "Card":
      return <Card {...props}>{content.Card}</Card>;
    case "Container":
      return (
        <Container {...props} edges={edges}>
          {content.Container}
        </Container>
      );
    case "TextField":
      return (
        <TextField
          {...props}
          label="Sketch title"
          labelPosition={label}
          placeholder="Untitled"
        />
      );
    case "TextArea":
      return (
        <TextArea
          {...props}
          label="Notes"
          labelPosition={label}
          placeholder="Write an idea…"
        />
      );
    case "Select":
      return (
        <Select
          {...props}
          label="Tool"
          labelPosition={label}
          defaultValue="pen"
        >
          {radioOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      );
    case "RadioGroup":
      return (
        <RadioGroup
          {...props}
          legend="Tool"
          labelPosition={label}
          defaultValue="pen"
          options={radioOptions}
        />
      );
    case "Badge":
      return <Badge {...props}>{content.Badge}</Badge>;
    case "Alert":
      return <Alert {...props}>{content.Alert}</Alert>;
    case "Divider":
      return <Divider {...props} />;
    case "DateInput":
      return <DateInput {...props} label="Date" labelPosition={label} />;
    case "TimeInput":
      return (
        <TimeInput
          {...props}
          label="Time"
          labelPosition={label}
          picker={timePicker}
        />
      );
    case "Switch":
      return (
        <Switch {...props} labelPosition={label} defaultChecked>
          {content.Switch}
        </Switch>
      );
    case "Progress":
      return (
        <Progress {...props} aria-label="Sketch progress" value={progress} />
      );
    case "PieChart":
      return (
        <PieChart {...props} data={chartData} labelPosition={labelPosition} />
      );
    case "PercentagePie":
      return (
        <PercentagePie
          {...props}
          value={progress}
          labelPosition={labelPosition}
        />
      );
    case "BarChart":
      return <BarChart {...props} data={chartData} />;
    case "LineChart":
      return <LineChart {...props} data={chartData} />;
    case "Image":
      return <Image {...props} {...sampleImage} />;
    case "SketchIcon":
      return (
        <Button
          aria-label={
            iconName === "play"
              ? iconActive
                ? "Pause"
                : "Play"
              : iconName === "heart"
                ? "Favorite"
                : iconName === "menu"
                  ? iconActive
                    ? "Close menu"
                    : "Open menu"
                  : "Toggle " + iconName
          }
          aria-pressed={iconActive}
          fillStyle="outline"
          onClick={() => setActiveIcon(iconActive ? null : iconName)}
        >
          <SketchIcon
            {...props}
            name={iconName}
            size={glyphSize}
            active={iconActive}
            animated={iconAnimated}
            nonScalingStroke={iconNonScalingStroke}
            variant={glyphVariant}
            fillWidth={glyphFillWidth}
          />
        </Button>
      );
    case "Glyph":
      return (
        <Glyph
          {...props}
          character={glyphText}
          size={glyphSize}
          variant={glyphVariant}
          fillWidth={glyphFillWidth}
        />
      );
    case "GlyphText":
      return (
        <GlyphText
          {...props}
          text={glyphText}
          height={glyphSize}
          variant={glyphVariant}
          fillWidth={glyphFillWidth}
        />
      );
  }
}
const colors = [
  ["Citron", palette.citron],
  ["Lilac", palette.lilac],
  ["Peach", palette.peach],
  ["Sky", palette.sky],
  ["Rose", palette.rose],
  ["Butter yellow", "#f4df91"],
  ["Sage green", "#b8ce9f"],
  ["Sand brown", "#cdb097"],
  ["Clay brown", "#b98b75"],
] as const;
const strokeColors = [["Ink", palette.ink], ...colors] as const;
const fillColors = [["None", "none"], ...colors] as const;
const fillStyles = [
  "solid",
  "hachure",
  "cross-hatch",
  "dots",
  "zigzag",
  "dashed",
  "zigzag-line",
  "outline",
];
const sizes = [
  ["sm", "Small"],
  ["md", "Medium"],
  ["lg", "Large"],
] as const;
const elevations = [
  [1, "Low"],
  [2, "Medium"],
  [3, "High"],
] as const;
const initial = {
  listOrientation: "vertical" as ListOrientation,
  tabOrientation: "horizontal" as "horizontal" | "vertical",
  selectedTabStyle: "underline" as TabStyleVariant,
  unselectedTabStyle: "none" as TabStyleVariant,
  hideMarker: false,
  orderedMarker: "period" as OrderedMarkerVariant,
  unorderedMarker: "dot" as UnorderedMarkerVariant,
  roughness: 1.2,
  strokeWidth: 1.8,
  size: "md" as Size,
  fillStyle: "solid",
  fill: "none",
  textColor: undefined as string | undefined,
  textUsesStroke: false,
  ink: palette.ink as string,
  bowing: 1,
  hachureGap: 6,
  fillWeight: undefined as number | undefined,
  seed: 42,
  strokePreset: "" as StrokePreset | "" | "none",
  fillPreset: "" as FillPreset | "",
  shape: "rectangle" as Shape,
  borderRadius: 8,
  elevation: 0 as Elevation,
  progress: 65,
  labelPosition: "bottom" as PieLabelPosition,
  glyphText: "Scribble!",
  glyphSize: 72,
  glyphVariant: "stroke" as GlyphVariant,
  glyphFillWidth: 9,
  previewInteractiveStates: false,
  iconName: "menu" as SketchIconName,
  iconAnimated: true,
  iconNonScalingStroke: false,
  containerEdges: {
    top: "torn",
    right: "smooth",
    bottom: "torn",
    left: "smooth",
  } as Record<(typeof containerSides)[number], ContainerEdgePreset>,
  edgeAmplitude: 8,
  edgeSpacing: 9,
  timePicker: "select" as "select" | "clock",
};
type Settings = typeof initial;
const defaultShapes: Partial<Record<Kind, Shape>> = {
  RadioGroup: "ellipse",
  DateInput: "circle",
  Switch: "pill",
  Progress: "pill",
  Image: "rounded",
};

function getContainerEdges(settings: Settings): ContainerEdges {
  return Object.fromEntries(
    containerSides.map((side) => [
      side,
      settings.containerEdges[side] === "torn"
        ? { amplitude: settings.edgeAmplitude, spacing: settings.edgeSpacing }
        : "smooth",
    ]),
  );
}

function NumberControl({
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

function ColorControl({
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
        {swatches(choices.slice(0, 4))}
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
            {swatches(choices)}
          </div>
        </div>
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

function StylePicker({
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
        <Icon name="chevron" size={14} />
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

function textStyle(color: string) {
  return { color, "--scribble-text": color } as CSSProperties;
}

function getTextColor(settings: Settings) {
  return settings.textUsesStroke && settings.strokePreset !== "none"
    ? settings.ink
    : settings.textColor;
}

function TextColorControls({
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

function example(kind: Kind, s: Settings) {
  const textColor = getTextColor(s);
  const style = textColor
    ? " style={" + JSON.stringify(textStyle(textColor)) + "}"
    : "";
  const withTextColor = (jsx: string[]) =>
    style
      ? [`<div${style}>`, ...jsx.map((line) => "  " + line), "</div>"]
      : jsx;
  if (isListKind(kind)) {
    const tag = kind === "ListItem" ? "OrderedList" : kind;
    const variant =
      kind === "UnorderedList" ? s.unorderedMarker : s.orderedMarker;
    const marker = s.hideMarker ? " hideMarker" : "";
    const list = [
      `<${tag} markerVariant="${variant}" orientation="${s.listOrientation}"${kind === "OrderedList" || variant === "timeline" ? ` listTitle="${sampleListTitle}"` : ""}${kind === "ListItem" ? "" : marker}>`,
      ...listItems.map(
        (item, index) =>
          `  <ListItem${kind === "ListItem" && index === 1 ? marker : ""}>${item}</ListItem>`,
      ),
      `</${tag}>`,
    ];
    return [
      `import { ${tag}, ListItem } from "scribble-elements";`,
      "",
      ...withTextColor(list),
    ].join("\n");
  }
  if (kind === "SketchIcon")
    return [
      'import { useState } from "react";',
      'import { Button, SketchIcon } from "scribble-elements";',
      "",
      "function IconToggle() {",
      "  const [open, setOpen] = useState(false);",
      "  return <Button aria-label=" + JSON.stringify("Toggle " + s.iconName),
      '    aria-pressed={open} fillStyle="outline" onClick={() => setOpen(value => !value)}>',
      "    <SketchIcon name=" +
        JSON.stringify(s.iconName) +
        " size={" +
        s.glyphSize +
        "} active={open}" +
        (s.iconAnimated ? " animated" : "") +
        (s.iconNonScalingStroke ? " nonScalingStroke" : ""),
      "      variant=" + JSON.stringify(s.glyphVariant),
      ...(s.glyphVariant === "filled"
        ? [
            "      fill=" +
              JSON.stringify(s.fill) +
              " fillWidth={" +
              s.glyphFillWidth +
              "}",
            s.fillPreset
              ? "      fillPreset=" + JSON.stringify(s.fillPreset)
              : "      fillStyle=" +
                JSON.stringify(s.fillStyle) +
                " hachureGap={" +
                s.hachureGap +
                "}",
            ...(s.fillWeight === undefined
              ? []
              : ["      fillWeight={" + s.fillWeight + "}"]),
          ]
        : []),
      ...(s.elevation ? ["      elevation={" + s.elevation + "}"] : []),
      "      roughness={" +
        s.roughness +
        "} bowing={" +
        s.bowing +
        "} seed={" +
        s.seed +
        "} ",
      (s.strokePreset === "none"
        ? '      stroke="none"'
        : "      stroke=" +
          JSON.stringify(s.ink) +
          (s.strokePreset
            ? " strokePreset=" + JSON.stringify(s.strokePreset)
            : " strokeWidth={" + s.strokeWidth + "}")) + " />",
      "  </Button>;",
      "}",
    ].join("\n");
  const lines = [
    "<" + kind,
    "  " +
      (kind === "Image" || glyphKinds.has(kind)
        ? ""
        : "size=" + JSON.stringify(s.size) + " ") +
      "roughness={" +
      s.roughness +
      "}",
    s.strokePreset === "none"
      ? '  stroke="none"'
      : s.strokePreset
        ? "  strokePreset=" + JSON.stringify(s.strokePreset)
        : "  strokeWidth={" + s.strokeWidth + "}",
    "  ink=" + JSON.stringify(s.ink) + " seed={" + s.seed + "}",
  ];
  if (s.bowing !== 1) lines.push("  bowing={" + s.bowing + "}");
  if (
    s.fillWeight !== undefined &&
    kind !== "Divider" &&
    kind !== "Image" &&
    (!glyphKinds.has(kind) || s.glyphVariant === "filled")
  ) {
    lines.push("  fillWeight={" + s.fillWeight + "}");
  }
  if (kind !== "Divider" && kind !== "Image" && !glyphKinds.has(kind)) {
    lines.push(
      "  fill=" +
        JSON.stringify(s.fill) +
        (s.fillPreset
          ? " fillPreset=" + JSON.stringify(s.fillPreset)
          : " fillStyle=" + JSON.stringify(s.fillStyle)),
    );
    if (!s.fillPreset && s.hachureGap !== 6)
      lines.push("  hachureGap={" + s.hachureGap + "}");
  }
  if (
    kind !== "Divider" &&
    (kind === "Image" || s.shape !== (defaultShapes[kind] ?? "rectangle"))
  )
    lines.push("  shape=" + JSON.stringify(s.shape));
  if (s.shape === "rounded" || s.shape === "chamfered")
    lines.push("  borderRadius={" + s.borderRadius + "}");
  if (s.previewInteractiveStates)
    lines.push("  states={" + JSON.stringify(previewStates) + "}");
  if (s.elevation) lines.push("  elevation={" + s.elevation + "}");
  if (kind === "Tabs")
    lines.push(
      '  label="Drawing steps"',
      `  orientation="${s.tabOrientation}"`,
      `  selectedStyle={{ variant: "${s.selectedTabStyle}" }}`,
      `  unselectedStyle={{ variant: "${s.unselectedTabStyle}" }}`,
      "  items={[",
      ...tabItems.map(
        (item) =>
          `    { value: ${JSON.stringify(item.value)}, label: ${JSON.stringify(item.label)}, content: ${JSON.stringify(item.content)} },`,
      ),
      "  ]}",
    );
  if (kind === "Container")
    lines.push(
      "  edges={" +
        JSON.stringify(getContainerEdges(s), null, 2).replaceAll("\n", "\n  ") +
        "}",
    );
  if (kind === "TimeInput")
    lines.push("  picker=" + JSON.stringify(s.timePicker));
  if (kind === "Progress" || kind === "PercentagePie")
    lines.push("  value={" + s.progress + "}");
  if (glyphKinds.has(kind)) {
    if (s.strokePreset && s.strokePreset !== "none")
      lines.push("  strokeWidth={" + s.strokeWidth + "}");
    lines.push(
      "  " +
        (kind === "Glyph" ? "character" : "text") +
        "={" +
        JSON.stringify(s.glyphText) +
        "}",
      "  " +
        (kind === "GlyphText" ? "height" : "size") +
        "={" +
        s.glyphSize +
        "} variant=" +
        JSON.stringify(s.glyphVariant),
    );
    if (s.glyphVariant === "filled") {
      lines.push(
        "  fill=" +
          JSON.stringify(s.fill) +
          " fillWidth={" +
          s.glyphFillWidth +
          "}",
      );
      lines.push(
        s.fillPreset
          ? "  fillPreset=" + JSON.stringify(s.fillPreset)
          : "  fillStyle=" + JSON.stringify(s.fillStyle),
      );
      if (!s.fillPreset && s.hachureGap !== 6)
        lines.push("  hachureGap={" + s.hachureGap + "}");
    }
  }
  if (pieKinds.has(kind) || controlLabels[kind])
    lines.push("  labelPosition=" + JSON.stringify(s.labelPosition));
  lines.push(...(exampleProps[kind] ?? []).map((prop) => "  " + prop));
  if (content[kind]) lines.push(">", "  " + content[kind], "</" + kind + ">");
  else lines.push("/>");
  return [
    "import { " + kind + ' } from "scribble-elements";',
    "",
    ...withTextColor(lines),
  ].join("\n");
}

function Highlight({ code }: { code: string }) {
  return code
    .split(
      /("[^"]*"|\b(?:import|from)\b|\b(?:Button|Checkbox|Card)\b|\b\d+(?:\.\d+)?\b)/g,
    )
    .map((part, i) => (
      <span
        key={i}
        className={
          part.startsWith('"')
            ? "token-string"
            : /^(import|from)$/.test(part)
              ? "token-key"
              : /^(Button|Checkbox|Card)$/.test(part)
                ? "token-name"
                : /^\d/.test(part)
                  ? "token-number"
                  : undefined
        }
      >
        {part}
      </span>
    ));
}

export function Playground() {
  const [kind, setKind] = useState<Kind>(() => {
    const requested = new URLSearchParams(window.location.search).get(
      "component",
    );
    return componentNames.find((name) => name === requested) ?? "Button";
  });
  useEffect(() => {
    document.title = kind + " playground · Scribble Elements";
    const url = new URL(window.location.href);
    url.searchParams.set("component", kind);
    window.history.replaceState(window.history.state, "", url);
    document
      .querySelector(".component-nav [aria-current]")
      ?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [kind]);
  const [theme, setTheme] = useState<DrawingStyle>("none");
  const [settings, setSettings] = useState<Partial<Record<Kind, Settings>>>({});
  const [clicks, setClicks] = useState(0);
  const [copied, setCopied] = useState("");
  const [referenceOpen, setReferenceOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [view, setView] = useState<"preview" | "code">("preview");
  const [gridVisible, setGridVisible] = useState(true);
  const [appearance, setAppearance] = useState<"light" | "dark">("light");
  const [previewVersion, setPreviewVersion] = useState(0);
  const [draft, setDraft] = useState<string | null>(null);
  const [editError, setEditError] = useState("");
  const [applying, setApplying] = useState(false);
  const [edited, setEdited] = useState<{
    code: string;
    editor: typeof PreviewEditor;
    render: ReturnType<typeof PreviewEditor.compilePreview>;
  } | null>(null);
  const applyRequest = useRef(0);
  const workspaceHeading = useRef<HTMLHeadingElement>(null);
  const navigationToggle = useRef<HTMLButtonElement>(null);
  const librarySearch = useRef<HTMLInputElement>(null);
  const referenceTrigger = useRef<HTMLButtonElement>(null);
  const focusSelectedHeading = useRef(false);
  useLayoutEffect(() => {
    if (focusSelectedHeading.current) {
      focusSelectedHeading.current = false;
      workspaceHeading.current?.focus();
    } else if (
      navigationOpen &&
      navigationToggle.current?.getClientRects().length
    ) {
      librarySearch.current?.focus();
    }
  }, [kind, navigationOpen]);
  const query = search.trim().toLowerCase().replace(/\s+/g, "");
  const visibleGroups = componentGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.toLowerCase().includes(query)),
    }))
    .filter((group) => group.items.length);
  const { background, sample } = drawingPalette(theme);
  const preset = theme === "none" ? undefined : drawingStyles[theme];
  const rough: Options | undefined = preset?.roughOptions;
  const defaults: Settings = {
    ...initial,
    roughness: rough?.roughness ?? initial.roughness,
    strokeWidth: rough?.strokeWidth ?? initial.strokeWidth,
    bowing: rough?.bowing ?? initial.bowing,
    hachureGap: rough?.hachureGap ?? initial.hachureGap,
    fillStyle: rough?.fillStyle ?? initial.fillStyle,
    fill: sample.fill,
    ink: sample.stroke,
    shape: defaultShapes[kind] ?? initial.shape,
    labelPosition: controlLabels[kind] ?? "bottom",
    glyphText: kind === "Glyph" ? "*" : initial.glyphText,
    ...(kind === "SketchIcon" && { glyphSize: 40, glyphFillWidth: 3 }),
  };
  const s = settings[kind] ?? defaults;
  const update = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    setSettings((prev) => ({
      ...prev,
      [kind]: { ...(prev[kind] ?? defaults), [key]: value },
    }));
  const {
    listOrientation,
    tabOrientation,
    selectedTabStyle,
    unselectedTabStyle,
    hideMarker,
    orderedMarker,
    unorderedMarker,
    hachureGap,
    strokePreset,
    fillPreset,
    progress,
    labelPosition,
    glyphText,
    glyphSize,
    glyphVariant,
    glyphFillWidth,
    iconName,
    iconAnimated,
    iconNonScalingStroke,
    previewInteractiveStates,
    containerEdges,
    edgeAmplitude,
    edgeSpacing,
    timePicker,
    textColor: _textColor,
    textUsesStroke: _textUsesStroke,
    ...rest
  } = s;
  const textColor = getTextColor(s);
  const props = {
    states: previewInteractiveStates ? previewStates : undefined,
    ...rest,
    strokePreset:
      strokePreset && strokePreset !== "none" ? strokePreset : undefined,
    stroke: strokePreset === "none" ? "none" : undefined,
    fillPreset: fillPreset || undefined,
    strokeWidth:
      strokePreset && (!glyphKinds.has(kind) || strokePreset === "none")
        ? undefined
        : rest.strokeWidth,
    fillStyle: fillPreset ? undefined : rest.fillStyle,
    hachureGap: fillPreset ? undefined : hachureGap,
  };
  const activeFillPreset: Options | undefined = fillPreset
    ? fillPresets[fillPreset]
    : undefined;
  const activeStrokePreset: Options | undefined =
    strokePreset && strokePreset !== "none"
      ? strokePresets[strokePreset]
      : undefined;
  const defaultFillWeight =
    activeFillPreset?.fillWeight ??
    rough?.fillWeight ??
    (props.strokeWidth ?? activeStrokePreset?.strokeWidth ?? s.strokeWidth) / 2;
  const listDemo = isListKind(kind);
  const glyphControls = glyphKinds.has(kind) || kind === "SketchIcon";
  const textControls = kind !== "Divider" &&
    kind !== "Image" &&
    !glyphControls && (
      <TextColorControls
        settings={s}
        canMatchStroke={!listDemo && strokePreset !== "none"}
        onChange={(value) => update("textColor", value)}
        onMatchStroke={(value) => update("textUsesStroke", value)}
      />
    );
  const canFill =
    kind !== "Divider" &&
    kind !== "Image" &&
    (!glyphControls || glyphVariant === "filled");
  const hasComponentControls =
    listDemo ||
    Boolean(controlLabels[kind]) ||
    pieKinds.has(kind) ||
    glyphControls ||
    kind === "Tabs" ||
    kind === "Container" ||
    kind === "Progress";
  const sampleListItems = listItems.map((item, index) => (
    <ListItem
      key={item}
      hideMarker={kind === "ListItem" && index === 1 && hideMarker}
    >
      {item}
    </ListItem>
  ));
  const exampleCode = example(kind, s);
  const generatedCode =
    theme === "none" || listDemo
      ? exampleCode
      : kind === "SketchIcon"
        ? 'import { SketchProvider } from "scribble-elements";\n' +
          exampleCode
            .replace(
              "return <Button",
              'return <SketchProvider theme="' + theme + '"><Button',
            )
            .replace("</Button>;", "</Button></SketchProvider>;")
        : exampleCode
            .replace("import { ", "import { SketchProvider, ")
            .replace(
              /\n\n(<[\s\S]*)/,
              (_, jsx: string) =>
                '\n\n<SketchProvider theme="' +
                theme +
                '">\n' +
                jsx.replace(/^/gm, "  ") +
                "\n</SketchProvider>",
            );
  const code = edited?.code ?? generatedCode;
  const onPress = () => setClicks((value) => value + 1);
  function closeEditor() {
    applyRequest.current++;
    setDraft(null);
    setEditError("");
    setApplying(false);
  }
  async function applyCode() {
    if (draft === null) return;
    const request = ++applyRequest.current;
    setApplying(true);
    try {
      const editor = await import("./editedPreview");
      const render = editor.compilePreview(draft);
      if (request !== applyRequest.current) return;
      setEdited({ code: draft, editor, render });
      setView("preview");
      workspaceHeading.current?.focus();
      setPreviewVersion((version) => version + 1);
      closeEditor();
    } catch (error) {
      if (request !== applyRequest.current) return;
      setEditError(
        error instanceof Error
          ? error.message
          : "The example could not be applied.",
      );
      setApplying(false);
    }
  }
  function useProps() {
    closeEditor();
    setEdited(null);
    setCopied("");
  }
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(""), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);
  function reset() {
    useProps();
    setSettings((prev) => ({ ...prev, [kind]: { ...defaults } }));
    setClicks(0);
    setCopied("");
    setPreviewVersion((version) => version + 1);
  }
  function selectComponent(item: Kind) {
    if (item !== kind) useProps();
    setKind(item);
    setClicks(0);
    setCopied("");
    if (navigationOpen && navigationToggle.current?.getClientRects().length) {
      focusSelectedHeading.current = true;
    }
    setNavigationOpen(false);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied("Copied");
    } catch {
      const block = document.getElementById("example");
      if (block) {
        const range = document.createRange();
        range.selectNodeContents(block);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
      }
      setCopied("Code selected");
    }
  }
  const headerActions = (
    <div className="toolbar-actions">
      <button
        className="tool-button"
        aria-label={
          appearance === "light"
            ? "Use dark appearance"
            : "Use light appearance"
        }
        onClick={() => setAppearance(appearance === "light" ? "dark" : "light")}
      >
        <Icon name={appearance === "light" ? "moon" : "sun"} />
      </button>
      <button
        ref={navigationToggle}
        className="tool-button library-toggle"
        aria-label="Component library"
        aria-expanded={navigationOpen}
        aria-controls="component-sidebar"
        onClick={() => setNavigationOpen(!navigationOpen)}
      >
        <Icon name={navigationOpen ? "close" : "menu"} />
      </button>
    </div>
  );
  return (
    <div className="playground" data-appearance={appearance}>
      <DocsHeader active="/playground" actions={headerActions} />
      <aside
        className="sidebar"
        id="component-sidebar"
        data-open={navigationOpen}
        onKeyDown={(event) => {
          if (event.key === "Escape" && navigationOpen) {
            setNavigationOpen(false);
            navigationToggle.current?.focus();
          }
        }}
      >
        <p className="library-title">Component library</p>
        <div className="search-box">
          <Icon name="search" />
          <input
            ref={librarySearch}
            type="search"
            aria-label="Filter components"
            placeholder="Filter components…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <nav className="component-nav" aria-label="Components">
          {visibleGroups.map((group) => (
            <div className="nav-group" key={group.name}>
              <h2>{group.name}</h2>
              {group.items.map((item) => (
                <button
                  key={item}
                  aria-current={kind === item ? "true" : undefined}
                  onClick={() => selectComponent(item)}
                >
                  <Icon name={group.icon} />
                  {item}
                </button>
              ))}
            </div>
          ))}
          {!visibleGroups.length && <p role="status">No components match.</p>}
        </nav>
        <div className="sidebar-footer">
          <button
            ref={referenceTrigger}
            className="text-btn"
            onClick={() => setReferenceOpen(true)}
          >
            <Icon name="book" />
            API reference
          </button>
        </div>
      </aside>
      <main className="workspace" id="main" tabIndex={-1}>
        <div className="workbench">
          <div className="canvas-column panel">
            <h1
              className="workspace-heading"
              ref={workspaceHeading}
              tabIndex={-1}
            >
              {kind}
            </h1>
            <div className="preview-tools">
              <div
                className="view-switch"
                role="group"
                aria-label="Workspace view"
              >
                <button
                  aria-pressed={view === "preview"}
                  aria-controls="component-preview"
                  onClick={() => setView("preview")}
                >
                  <Icon name="grid" />
                  Preview
                </button>
                <button
                  aria-pressed={view === "code"}
                  aria-controls="component-code"
                  onClick={() => setView("code")}
                >
                  <Icon name="code" />
                  JSX
                </button>
                <a className="props-link" href="#component-props">
                  <Icon name="sliders" />
                  Props
                </a>
              </div>
              {view === "preview" && (
                <button
                  className="tool-button"
                  aria-pressed={gridVisible}
                  onClick={() => setGridVisible(!gridVisible)}
                >
                  <Icon name="grid" />
                  Grid
                </button>
              )}
            </div>
            <section
              className="preview"
              id="component-preview"
              aria-label="Component preview"
              hidden={view !== "preview"}
            >
              <div
                className="stage"
                data-theme={listDemo ? "none" : theme}
                data-grid={gridVisible}
                style={{ backgroundColor: listDemo ? undefined : background }}
              >
                <div
                  className="specimen"
                  key={`${kind}-${previewVersion}`}
                  data-component={kind}
                  data-chart={chartKinds.has(kind)}
                  style={
                    !edited && textColor ? textStyle(textColor) : undefined
                  }
                >
                  {edited ? (
                    <edited.editor.PreviewBoundary>
                      <edited.editor.EditedPreview
                        render={edited.render}
                        onPress={onPress}
                      />
                    </edited.editor.PreviewBoundary>
                  ) : (
                    <SketchProvider theme={theme}>
                      {kind === "Tabs" ? (
                        <Tabs
                          {...props}
                          label="Drawing steps"
                          items={tabItems}
                          orientation={tabOrientation}
                          selectedStyle={{ variant: selectedTabStyle }}
                          unselectedStyle={{ variant: unselectedTabStyle }}
                        />
                      ) : listDemo ? (
                        kind === "UnorderedList" ? (
                          <UnorderedList
                            orientation={listOrientation}
                            markerVariant={unorderedMarker}
                            hideMarker={hideMarker}
                            listTitle={
                              unorderedMarker === "timeline"
                                ? sampleListTitle
                                : undefined
                            }
                          >
                            {sampleListItems}
                          </UnorderedList>
                        ) : (
                          <OrderedList
                            orientation={listOrientation}
                            markerVariant={orderedMarker}
                            listTitle={
                              kind === "OrderedList"
                                ? sampleListTitle
                                : undefined
                            }
                            hideMarker={kind === "OrderedList" && hideMarker}
                          >
                            {sampleListItems}
                          </OrderedList>
                        )
                      ) : (
                        <Specimen
                          kind={kind}
                          props={props}
                          progress={progress}
                          labelPosition={labelPosition}
                          glyphText={glyphText}
                          glyphSize={glyphSize}
                          glyphVariant={glyphVariant}
                          glyphFillWidth={glyphFillWidth}
                          iconName={iconName}
                          iconAnimated={iconAnimated}
                          iconNonScalingStroke={iconNonScalingStroke}
                          edges={
                            kind === "Container"
                              ? getContainerEdges(s)
                              : undefined
                          }
                          timePicker={timePicker}
                          onPress={onPress}
                        />
                      )}
                    </SketchProvider>
                  )}
                </div>
              </div>
              {(kind === "Button" || (!listDemo && !edited)) && (
                <div className="preview-foot">
                  <div className="preview-meta">
                    {kind === "Button" && (
                      <span className="preview-status" role="status">
                        Clicks {clicks}
                      </span>
                    )}
                    {!listDemo && !edited && (
                      <span className="seed">
                        Seed <b>{s.seed}</b>
                      </span>
                    )}
                  </div>
                  {!listDemo && !edited && (
                    <button
                      className="text-btn"
                      onClick={() =>
                        update(
                          "seed",
                          ((s.seed + Math.floor(Math.random() * 9998)) % 9999) +
                            1,
                        )
                      }
                    >
                      <Icon name="dice" />
                      Shuffle sketch
                    </button>
                  )}
                </div>
              )}
            </section>
            <section
              className="code-panel"
              id="component-code"
              aria-labelledby="code-heading"
              hidden={view !== "code"}
            >
              <div className="section-head">
                <h2 id="code-heading">
                  <Icon name="code" size={18} />
                  {edited ? "Edited code" : "Generated code"} <span>JSX</span>
                </h2>
                <div className="code-actions">
                  {draft === null ? (
                    <>
                      <button
                        className="copy-button"
                        onClick={() => {
                          setDraft(code);
                          setCopied("");
                        }}
                      >
                        Edit code
                      </button>
                      <button className="copy-button" onClick={copy}>
                        <Icon
                          name={copied === "Copied" ? "check" : "copy"}
                          size={14}
                        />
                        <span aria-live="polite">{copied || "Copy code"}</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="copy-button" onClick={closeEditor}>
                        Cancel
                      </button>
                      <button
                        className="copy-button"
                        onClick={applyCode}
                        disabled={applying}
                      >
                        {applying ? "Applying…" : "Apply code"}
                      </button>
                    </>
                  )}
                </div>
              </div>
              {draft === null ? (
                <pre>
                  <code id="example">
                    <Highlight code={code} />
                  </code>
                </pre>
              ) : (
                <textarea
                  className="code-editor"
                  aria-label="Edit example JSX"
                  spellCheck={false}
                  autoFocus
                  value={draft}
                  disabled={applying}
                  onChange={(event) => {
                    setDraft(event.target.value);
                    setEditError("");
                  }}
                />
              )}
              {editError && (
                <p className="code-error" role="alert">
                  {editError}
                </p>
              )}
            </section>
          </div>
          <aside
            className="inspector"
            id="component-props"
            tabIndex={-1}
            aria-labelledby="props-heading"
          >
            <div className="section-head">
              <h2 id="props-heading">
                <Icon name="sliders" size={18} />
                Component props
              </h2>
              <button className="tool-button reset-button" onClick={reset}>
                <Icon name="reset" />
                Reset
              </button>
            </div>
            <a className="text-btn props-back" href="#main">
              Back to workspace
            </a>
            {edited && (
              <div className="code-mode">
                <p>The preview is using edited JSX.</p>
                <button className="text-btn" onClick={useProps}>
                  Use component props
                </button>
              </div>
            )}
            <div className="inspector-body" hidden={Boolean(edited)}>
              {hasComponentControls && (
                <section className="controls" aria-labelledby="specific-props">
                  <h3 id="specific-props">Component-specific props</h3>
                  {listDemo && (
                    <>
                      <label className="field-label">
                        Marker style
                        <span className="select-wrap">
                          {kind === "UnorderedList" ? (
                            <select
                              value={unorderedMarker}
                              onChange={(e) =>
                                update(
                                  "unorderedMarker",
                                  e.target.value as UnorderedMarkerVariant,
                                )
                              }
                            >
                              {Object.entries(unorderedMarkers).map(
                                ([value, label]) => (
                                  <option key={value} value={value}>
                                    {label}
                                  </option>
                                ),
                              )}
                            </select>
                          ) : (
                            <select
                              value={orderedMarker}
                              onChange={(e) =>
                                update(
                                  "orderedMarker",
                                  e.target.value as OrderedMarkerVariant,
                                )
                              }
                            >
                              {Object.entries(orderedMarkers).map(
                                ([value, label]) => (
                                  <option key={value} value={value}>
                                    {label}
                                  </option>
                                ),
                              )}
                            </select>
                          )}
                          <Icon name="chevron" size={14} />
                        </span>
                      </label>
                      <label className="ink-control">
                        {kind === "ListItem"
                          ? "Hide the second item’s number"
                          : kind === "OrderedList"
                            ? "Hide numbers"
                            : "Hide bullets"}
                        <input
                          type="checkbox"
                          checked={hideMarker}
                          onChange={(e) =>
                            update("hideMarker", e.target.checked)
                          }
                        />
                      </label>
                      <label className="field-label">
                        List orientation
                        <span className="select-wrap">
                          <select
                            value={listOrientation}
                            onChange={(e) =>
                              update(
                                "listOrientation",
                                e.target.value as ListOrientation,
                              )
                            }
                          >
                            <option value="vertical">Vertical</option>
                            <option value="horizontal">Horizontal</option>
                          </select>
                          <Icon name="chevron" size={14} />
                        </span>
                      </label>
                    </>
                  )}
                  {kind === "Tabs" &&
                    (["selectedTabStyle", "unselectedTabStyle"] as const).map(
                      (key) => (
                        <label className="field-label" key={key}>
                          {key === "selectedTabStyle"
                            ? "Selected tab style"
                            : "Unselected tab style"}
                          <span className="select-wrap">
                            <select
                              value={s[key]}
                              onChange={(e) =>
                                update(key, e.target.value as TabStyleVariant)
                              }
                            >
                              {Object.entries(tabStyles).map(
                                ([value, label]) => (
                                  <option key={value} value={value}>
                                    {label}
                                  </option>
                                ),
                              )}
                            </select>
                            <Icon name="chevron" size={14} />
                          </span>
                        </label>
                      ),
                    )}
                  {kind === "Tabs" && (
                    <label className="field-label">
                      Orientation
                      <span className="select-wrap">
                        <select
                          value={tabOrientation}
                          onChange={(e) =>
                            update(
                              "tabOrientation",
                              e.target.value as Settings["tabOrientation"],
                            )
                          }
                        >
                          <option value="horizontal">Horizontal</option>
                          <option value="vertical">Vertical</option>
                        </select>
                        <Icon name="chevron" size={14} />
                      </span>
                    </label>
                  )}
                  {kind === "TimeInput" && (
                    <label className="field-label">
                      Time picker
                      <span className="select-wrap">
                        <select
                          value={timePicker}
                          onChange={(e) =>
                            update(
                              "timePicker",
                              e.target.value as Settings["timePicker"],
                            )
                          }
                        >
                          <option value="select">Dropdowns</option>
                          <option value="clock">Clock</option>
                        </select>
                        <Icon name="chevron" size={14} />
                      </span>
                    </label>
                  )}
                  {(controlLabels[kind] || pieKinds.has(kind)) && (
                    <label className="field-label">
                      Label position
                      <span className="select-wrap">
                        <select
                          value={labelPosition}
                          onChange={(e) =>
                            update(
                              "labelPosition",
                              e.target.value as PieLabelPosition,
                            )
                          }
                        >
                          {labelPositions.map((position) => (
                            <option key={position} value={position}>
                              {position[0].toUpperCase() + position.slice(1)}
                            </option>
                          ))}
                          {pieKinds.has(kind) && (
                            <option value="inside">Inside slices</option>
                          )}
                        </select>
                        <Icon name="chevron" size={14} />
                      </span>
                    </label>
                  )}
                  {kind === "SketchIcon" && (
                    <>
                      <label className="field-label">
                        Icon
                        <span className="select-wrap">
                          <select
                            value={iconName}
                            onChange={(e) => {
                              const name = e.target.value as SketchIconName;
                              update("iconName", name);
                              if (name.startsWith("profile"))
                                update("glyphSize", 24);
                              if (name === "heart" || name === "play")
                                update("glyphVariant", "filled");
                            }}
                          >
                            {sketchIconNames.map((name) => (
                              <option key={name}>{name}</option>
                            ))}
                          </select>
                          <Icon name="chevron" size={14} />
                        </span>
                      </label>
                      <label className="ink-control">
                        Animate on toggle
                        <input
                          type="checkbox"
                          checked={iconAnimated}
                          onChange={(e) =>
                            update("iconAnimated", e.target.checked)
                          }
                        />
                      </label>
                      <label className="ink-control">
                        Fixed stroke width
                        <input
                          type="checkbox"
                          checked={iconNonScalingStroke}
                          onChange={(e) =>
                            update("iconNonScalingStroke", e.target.checked)
                          }
                        />
                      </label>
                    </>
                  )}
                  {glyphKinds.has(kind) && (
                    <label className="field-label">
                      {kind === "Glyph" ? "Character" : "Text"}
                      <textarea
                        rows={kind === "Glyph" ? 1 : 2}
                        value={glyphText}
                        onChange={(e) =>
                          update(
                            "glyphText",
                            kind === "Glyph"
                              ? Array.from(e.target.value).slice(-1).join("")
                              : e.target.value,
                          )
                        }
                      />
                    </label>
                  )}
                  {glyphControls && (
                    <>
                      <label className="field-label">
                        Variant
                        <span className="select-wrap">
                          <select
                            value={glyphVariant}
                            onChange={(e) =>
                              update(
                                "glyphVariant",
                                e.target.value as GlyphVariant,
                              )
                            }
                          >
                            <option value="stroke">Stroke only</option>
                            <option value="filled">Stroke and fill</option>
                          </select>
                          <Icon name="chevron" size={14} />
                        </span>
                      </label>
                      <NumberControl
                        title={
                          kind === "SketchIcon"
                            ? "Icon size"
                            : kind === "GlyphText"
                              ? "Glyph height"
                              : "Glyph size"
                        }
                        value={glyphSize}
                        min={16}
                        max={144}
                        step={1}
                        unit=" px"
                        onChange={(v) => update("glyphSize", v)}
                      />
                      {glyphVariant === "filled" &&
                        !(
                          kind === "SketchIcon" &&
                          (iconName === "heart" || iconName === "play")
                        ) && (
                          <NumberControl
                            title="Fill width"
                            value={glyphFillWidth}
                            min={1}
                            max={kind === "SketchIcon" ? 8 : 24}
                            step={1}
                            onChange={(v) => update("glyphFillWidth", v)}
                          />
                        )}
                    </>
                  )}
                  {(kind === "Progress" || kind === "PercentagePie") && (
                    <NumberControl
                      title="Progress"
                      value={progress}
                      max={100}
                      step={1}
                      unit="%"
                      onChange={(v) => update("progress", v)}
                    />
                  )}
                  {kind === "Container" && (
                    <>
                      <div className="container-edge-controls">
                        {containerSides.map((side) => (
                          <label className="field-label" key={side}>
                            {side[0].toUpperCase() + side.slice(1)} edge
                            <span className="select-wrap">
                              <select
                                value={containerEdges[side]}
                                onChange={(e) =>
                                  update("containerEdges", {
                                    ...containerEdges,
                                    [side]: e.target
                                      .value as ContainerEdgePreset,
                                  })
                                }
                              >
                                <option value="smooth">Smooth</option>
                                <option value="torn">Torn</option>
                              </select>
                              <Icon name="chevron" size={14} />
                            </span>
                          </label>
                        ))}
                      </div>
                      {containerSides.some(
                        (side) => containerEdges[side] === "torn",
                      ) && (
                        <>
                          <NumberControl
                            title="Tear depth"
                            value={edgeAmplitude}
                            max={24}
                            step={1}
                            unit=" px"
                            onChange={(v) => update("edgeAmplitude", v)}
                          />
                          <NumberControl
                            title="Tear spacing"
                            value={edgeSpacing}
                            min={3}
                            max={28}
                            step={1}
                            unit=" px"
                            onChange={(v) => update("edgeSpacing", v)}
                          />
                        </>
                      )}
                    </>
                  )}
                </section>
              )}
              {listDemo && (
                <section className="controls" aria-labelledby="text-appearance">
                  <h3 id="text-appearance">Text appearance</h3>
                  {textControls}
                </section>
              )}
              {!listDemo && (
                <section
                  className="controls shared-controls"
                  aria-labelledby="shared-props"
                >
                  <h3 id="shared-props">Shared props</h3>
                  <StylePicker
                    label="Drawing style"
                    value={theme}
                    choices={(Object.keys(drawingStyles) as DrawingStyle[]).map(
                      (value) => ({
                        value,
                        theme: value,
                        ...drawingPalette(value),
                      }),
                    )}
                    onChange={(value) => {
                      setTheme(value as DrawingStyle);
                      setSettings({});
                      setCopied("");
                    }}
                  />
                  <div
                    className="field-label"
                    role="group"
                    aria-label="Elevation"
                  >
                    <span>Elevation</span>
                    <div className="prop-buttons">
                      {elevations.map(([level, label]) => (
                        <button
                          type="button"
                          key={level}
                          aria-pressed={s.elevation === level}
                          title={
                            s.elevation === level
                              ? "Clear elevation"
                              : undefined
                          }
                          onClick={() =>
                            update(
                              "elevation",
                              s.elevation === level ? 0 : level,
                            )
                          }
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                  {kind !== "Image" && !glyphControls && (
                    <div className="field-label" role="group" aria-label="Size">
                      <span>Size</span>
                      <div className="prop-buttons">
                        {sizes.map(([value, label]) => (
                          <button
                            type="button"
                            key={value}
                            aria-pressed={s.size === value}
                            onClick={() => update("size", value)}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {kind !== "Divider" &&
                    kind !== "SketchIcon" &&
                    kind !== "TimeInput" &&
                    !chartKinds.has(kind) &&
                    !glyphKinds.has(kind) && (
                      <>
                        <label className="field-label">
                          Shape
                          <span className="select-wrap">
                            <select
                              value={s.shape}
                              onChange={(e) =>
                                update("shape", e.target.value as Shape)
                              }
                            >
                              {Object.entries(shapes)
                                .filter(
                                  ([value]) =>
                                    kind !== "DateInput" ||
                                    value === "circle" ||
                                    value === "square",
                                )
                                .map(([value, label]) => (
                                  <option key={value} value={value}>
                                    {label}
                                  </option>
                                ))}
                            </select>
                            <Icon name="chevron" size={14} />
                          </span>
                        </label>
                        {(s.shape === "rounded" || s.shape === "chamfered") && (
                          <NumberControl
                            title="Corner size"
                            value={s.borderRadius}
                            max={32}
                            step={1}
                            unit=" px"
                            onChange={(v) => update("borderRadius", v)}
                          />
                        )}
                      </>
                    )}
                  {hasInteractiveStates(kind) && (
                    <label className="ink-control">
                      Preview state styles
                      <input
                        type="checkbox"
                        checked={previewInteractiveStates}
                        onChange={(event) =>
                          update(
                            "previewInteractiveStates",
                            event.target.checked,
                          )
                        }
                      />
                    </label>
                  )}
                  <NumberControl
                    title="Roughness"
                    value={s.roughness}
                    max={4}
                    onChange={(v) => update("roughness", v)}
                  />
                  <NumberControl
                    title="Bowing"
                    value={s.bowing}
                    max={5}
                    onChange={(v) => update("bowing", v)}
                  />
                  <StylePicker
                    label="Stroke preset"
                    value={strokePreset}
                    choices={[
                      {
                        value: "",
                        label: "Custom",
                        sample: {
                          fillStyle: "outline",
                          strokeWidth: s.strokeWidth,
                        },
                      },
                      {
                        value: "none",
                        label: "None",
                        sample: { fillStyle: "outline", stroke: "none" },
                      },
                      ...Object.keys(strokePresets).map((value) => ({
                        value,
                        label: value,
                        sample: {
                          fillStyle: "outline",
                          strokePreset: value as StrokePreset,
                        },
                      })),
                    ]}
                    onChange={(value) =>
                      update("strokePreset", value as Settings["strokePreset"])
                    }
                  />
                  {s.strokePreset !== "none" && (
                    <ColorControl
                      label="Stroke color"
                      choices={strokeColors}
                      value={s.ink}
                      onChange={(value) => update("ink", value)}
                    />
                  )}
                  {(!s.strokePreset ||
                    (glyphKinds.has(kind) && s.strokePreset !== "none")) && (
                    <NumberControl
                      title="Stroke width"
                      value={s.strokeWidth}
                      min={0.5}
                      max={5}
                      unit=" px"
                      onChange={(v) => update("strokeWidth", v)}
                    />
                  )}
                  {textControls}
                  {canFill && (
                    <>
                      <ColorControl
                        label="Fill color"
                        choices={fillColors}
                        value={s.fill}
                        onChange={(value) => update("fill", value)}
                      />
                      <StylePicker
                        label="Fill preset"
                        value={fillPreset}
                        choices={[
                          {
                            value: "",
                            label: "Custom",
                            sample: {
                              stroke: "none",
                              fill: s.fill,
                              fillStyle: s.fillStyle,
                              fillWeight: s.fillWeight,
                              hachureGap,
                            },
                          },
                          ...Object.keys(fillPresets).map((value) => ({
                            value,
                            label: value,
                            sample: {
                              stroke: "none",
                              fill: s.fill,
                              fillPreset: value as FillPreset,
                              fillWeight: s.fillWeight,
                            },
                          })),
                        ]}
                        onChange={(value) =>
                          update("fillPreset", value as Settings["fillPreset"])
                        }
                      />
                      {!fillPreset && (
                        <StylePicker
                          label="Fill style"
                          value={s.fillStyle}
                          choices={fillStyles.map((value) => ({
                            value,
                            label: value[0].toUpperCase() + value.slice(1),
                            sample: {
                              fill: s.fill,
                              fillStyle: value,
                              fillWeight: s.fillWeight,
                              hachureGap,
                            },
                          }))}
                          onChange={(value) => update("fillStyle", value)}
                        />
                      )}
                      {!s.fillPreset && (
                        <NumberControl
                          title="Hatch spacing"
                          value={s.hachureGap}
                          min={1}
                          max={20}
                          step={1}
                          unit=" px"
                          onChange={(v) => update("hachureGap", v)}
                        />
                      )}
                      <NumberControl
                        title="Fill weight"
                        value={s.fillWeight ?? defaultFillWeight}
                        max={16}
                        step={0.05}
                        unit="px"
                        onChange={(value) => update("fillWeight", value)}
                      />
                      {s.fillWeight !== undefined && (
                        <button
                          className="text-btn prop-reset"
                          type="button"
                          onClick={() => update("fillWeight", undefined)}
                        >
                          Use automatic fill weight
                        </button>
                      )}
                    </>
                  )}
                </section>
              )}
            </div>
          </aside>
        </div>
      </main>
      <Dialog
        className="reference-dialog"
        open={referenceOpen}
        onOpenChange={setReferenceOpen}
        onClose={() =>
          (referenceTrigger.current?.getClientRects().length
            ? referenceTrigger.current
            : navigationToggle.current
          )?.focus()
        }
        title="API reference"
      >
        <div className="reference">
          <p>
            Sketch components share these drawing props. Each also accepts its
            native element’s attributes and a ref.
          </p>
          <dl>
            <dt>roughness · bowing · strokeWidth</dt>
            <dd>Control irregularity, curvature, and pen width.</dd>
            <dt>size</dt>
            <dd>
              Choose sm, md, or lg. Override spacing and typography with scoped
              CSS variables.
            </dd>
            <dt>ink · fill · fillStyle</dt>
            <dd>
              Set stroke color, fill color, and a Rough.js pattern or outline.
            </dd>
            <dt>strokePreset · fillPreset</dt>
            <dd>
              Choose named styles. Explicit drawing options can override preset
              values.
            </dd>
            <dt>shape · borderRadius</dt>
            <dd>
              Choose the outline and set the corner size in pixels for rounded
              or chamfered shapes.
            </dd>
            <dt>elevation · shadow · shadowColor</dt>
            <dd>
              Elevation starts at 0. Set it to 1, 2, or 3 for a shadow. Use
              shadow to enable a default shadow or turn it off, and use
              shadowColor to set its color.
            </dd>
            <dt>seed · roughOptions</dt>
            <dd>
              Repeat a drawing with a seed, or supply additional Rough.js
              options.
            </dd>
            <dt>SketchProvider</dt>
            <dd>
              Set theme.defaults for all components and theme.components for
              individual component types. Instance props take precedence.
            </dd>
            <dt>OrderedList ? UnorderedList ? ListItem</dt>
            <dd>
              Use markerVariant to choose a sketch marker. Set hideMarker on a
              list to hide its direct items? markers, or on one ListItem to hide
              just that marker.
            </dd>
            <dt>Checkbox</dt>
            <dd>
              Supports checked, defaultChecked, mixed, and markStrokeWidth.
              Target its frame, mark, and label with data-part selectors.
            </dd>
            <dt>Tabs</dt>
            <dd>
              Provide a label and items with a unique value, label, and content.
              Use defaultValue for the initial tab or value with onValueChange
              to control selection. Mark an item disabled to skip it during
              navigation. Set selectedStyle and unselectedStyle to override
              inherited drawing props and choose none, underline, or frame.
            </dd>
            <dt>Container</dt>
            <dd>
              Use as a wrapper or set dimensions for a standalone background.
              Set edges to "torn" for all sides or pass top, right, bottom, and
              left. Each side accepts "smooth", "torn", or an object with
              amplitude and spacing in pixels. The same seed, dimensions, and
              options reproduce the frame. On circular and elliptical shapes,
              each side covers a quarter of the outline.
            </dd>
            <dt>Dialog</dt>
            <dd>
              Pass open, onOpenChange, and a title. Place content and actions
              inside the dialog.
            </dd>
          </dl>
        </div>
      </Dialog>
    </div>
  );
}
