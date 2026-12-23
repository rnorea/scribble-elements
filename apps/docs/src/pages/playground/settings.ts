import type { CSSProperties } from "react";
import type { Options } from "roughjs/bin/core";
import {
  drawingStyles,
  fillPresets,
  colors as palette,
  strokePresets,
  type ContainerEdgePreset,
  type ContainerEdges,
  type DrawingStyle,
  type Elevation,
  type FillPreset,
  type GlyphVariant,
  type LabelPosition,
  type ListOrientation,
  type OrderedMarkerVariant,
  type PieLabelPosition,
  type Shape,
  type Size,
  type SketchIconName,
  type SketchOptions,
  type StrokePreset,
  type TabStyleVariant,
  type UnorderedMarkerVariant,
} from "scribble-elements";
import { drawingPalette } from "../drawingPalette";
import type { Kind } from "../catalog";

export function isListKind(kind: Kind) {
  return (
    kind === "OrderedList" || kind === "UnorderedList" || kind === "ListItem"
  );
}
export const chartKinds = new Set<Kind>([
  "PieChart",
  "PercentagePie",
  "BarChart",
  "LineChart",
]);
export const glyphKinds = new Set<Kind>(["Glyph", "GlyphText"]);
export const pieKinds = new Set<Kind>(["PieChart", "PercentagePie"]);
export const controlLabels: Partial<Record<Kind, LabelPosition>> = {
  Checkbox: "right",
  Switch: "right",
  RadioGroup: "right",
  TextField: "top",
  TextArea: "top",
  Select: "top",
  DateInput: "top",
  TimeInput: "top",
};
export const hasInteractiveStates = (kind: Kind) =>
  kind === "Tabs" ||
  kind === "Button" ||
  kind === "Container" ||
  Boolean(controlLabels[kind]);
export const previewStates = {
  hover: { fill: palette.lilac },
  focus: { stroke: palette.sky },
  active: { fill: palette.peach },
  checked: { fill: palette.rose },
  disabled: { opacity: 0.45 },
} satisfies SketchOptions["states"];
export const containerSides = [
  "top",
  "right",
  "bottom",
  "left",
] as const satisfies readonly (keyof ContainerEdges)[];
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
  hour12: undefined as boolean | undefined,
};
export type Settings = typeof initial;
export const defaultShapes: Partial<Record<Kind, Shape>> = {
  RadioGroup: "ellipse",
  DateInput: "circle",
  Switch: "pill",
  Progress: "pill",
  Image: "rounded",
};

export function getContainerEdges(settings: Settings): ContainerEdges {
  return Object.fromEntries(
    containerSides.map((side) => [
      side,
      settings.containerEdges[side] === "torn"
        ? { amplitude: settings.edgeAmplitude, spacing: settings.edgeSpacing }
        : "smooth",
    ]),
  );
}

export function textStyle(color: string) {
  return { color, "--scribble-text": color } as CSSProperties;
}

export function getTextColor(settings: Settings) {
  return settings.textUsesStroke && settings.strokePreset !== "none"
    ? settings.ink
    : settings.textColor;
}

export type UpdateSetting = <K extends keyof Settings>(
  key: K,
  value: Settings[K],
) => void;

export function defaultSettings(kind: Kind, theme: DrawingStyle): Settings {
  const { sample } = drawingPalette(theme);
  const preset = theme === "none" ? undefined : drawingStyles[theme];
  const rough: Options | undefined = preset?.roughOptions;
  return {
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
}

export function sketchProps(kind: Kind, s: Settings) {
  const { strokePreset, fillPreset } = s;
  // Pass only drawing options through to the rendered control.
  return {
    states: s.previewInteractiveStates ? previewStates : undefined,
    size: s.size,
    fill: s.fill,
    ink: s.ink,
    shape: s.shape,
    borderRadius: s.borderRadius,
    elevation: s.elevation,
    seed: s.seed,
    roughness: s.roughness,
    bowing: s.bowing,
    fillWeight: s.fillWeight,
    strokePreset:
      strokePreset && strokePreset !== "none" ? strokePreset : undefined,
    stroke: strokePreset === "none" ? "none" : undefined,
    fillPreset: fillPreset || undefined,
    strokeWidth:
      strokePreset && (!glyphKinds.has(kind) || strokePreset === "none")
        ? undefined
        : s.strokeWidth,
    fillStyle: fillPreset ? undefined : s.fillStyle,
    hachureGap: fillPreset ? undefined : s.hachureGap,
  };
}

export function getDefaultFillWeight(
  kind: Kind,
  s: Settings,
  theme: DrawingStyle,
) {
  const { fillPreset, strokePreset } = s;
  const rough: Options | undefined =
    theme === "none" ? undefined : drawingStyles[theme].roughOptions;
  const props = sketchProps(kind, s);
  const activeFillPreset: Options | undefined = fillPreset
    ? fillPresets[fillPreset]
    : undefined;
  const activeStrokePreset: Options | undefined =
    strokePreset && strokePreset !== "none"
      ? strokePresets[strokePreset]
      : undefined;
  return (
    activeFillPreset?.fillWeight ??
    rough?.fillWeight ??
    (props.strokeWidth ?? activeStrokePreset?.strokeWidth ?? s.strokeWidth) / 2
  );
}
