import { createContext, useContext, useId, type ReactNode } from "react";
import type { Options } from "roughjs/bin/core";
import { fillPresets, type FillPreset } from "./fillPresets";
import { strokePresets, type StrokePreset } from "./strokePresets";

export type Size = "sm" | "md" | "lg";
export type LabelPosition = "left" | "right" | "top" | "bottom";
export type Shape = "rectangle" | "rounded" | "pill" | "ellipse" | "chamfered" | "circle" | "square";
export type Elevation = 0 | 1 | 2 | 3;
export type SketchOptions = Options & {
  size?: Size;
  shape?: Shape;
  borderRadius?: number;
  elevation?: Elevation;
  shadow?: boolean;
  shadowColor?: string;
  strokePreset?: StrokePreset;
  fillPreset?: FillPreset;
  ink?: string;
  roughOptions?: Options;
};
const roughKeys = {
  maxRandomnessOffset: true, roughness: true, bowing: true, stroke: true, strokeWidth: true,
  curveFitting: true, curveTightness: true, curveStepCount: true, fill: true, fillStyle: true,
  fillWeight: true, hachureAngle: true, hachureGap: true, simplification: true, dashOffset: true,
  dashGap: true, zigzagOffset: true, seed: true, strokeLineDash: true, strokeLineDashOffset: true,
  fillLineDash: true, fillLineDashOffset: true, disableMultiStroke: true, disableMultiStrokeFill: true,
  preserveVertices: true, fixedDecimalPlaceDigits: true, fillShapeRoughnessGain: true
} satisfies Record<keyof Options, true>;
const roughOptionKeys = Object.keys(roughKeys) as (keyof Options)[];
type ComponentName = "Button" | "Checkbox" | "Card" | "TextField" | "TextArea" |
  "Select" | "RadioGroup" | "Badge" | "Alert" | "Divider" | "Calendar" | "Switch" | "Progress" |
  "PieChart" | "PercentagePie" | "BarChart" | "LineChart" | "Image" | "Glyph" | "GlyphText";
export type SketchTheme = {
  defaults?: SketchOptions;
  components?: Partial<Record<ComponentName, SketchOptions>>;
};
const Context = createContext<SketchTheme>({});

export function SketchProvider({ theme, children }: { theme: SketchTheme; children: ReactNode }) {
  return <Context.Provider value={theme}>{children}</Context.Provider>;
}

function drawingOptions(settings: SketchOptions): Options {
  const opts = {
    ...(settings.strokePreset && strokePresets[settings.strokePreset]),
    ...(settings.fillPreset && fillPresets[settings.fillPreset]),
    ...settings.roughOptions,
    ...(settings.ink !== undefined && { stroke: settings.ink })
  };
  for (const key of roughOptionKeys) {
    if (settings[key] !== undefined) Object.assign(opts, { [key]: settings[key] });
  }
  return opts;
}

export function useSketch(component: ComponentName, props: SketchOptions, defaultShape?: Shape) {
  const theme = useContext(Context);
  const id = useId();
  const seed = Array.from(id).reduce((value, char) => (Math.imul(31, value) + char.charCodeAt(0)) >>> 0, 17);
  const defaults = theme.defaults ?? {};
  const specific = theme.components?.[component] ?? {};
  const options: Options = {
    roughness: 1.2, bowing: 1, strokeWidth: 1.8, stroke: "var(--scribble-ink, #282923)",
    fill: "var(--scribble-fill, #d8ef89)", fillStyle: "solid", hachureGap: 6,
    ...drawingOptions(defaults), ...drawingOptions(specific), ...drawingOptions(props)
  };
  options.seed ??= (seed % 2147483646) || 1;
  if (options.fillStyle === "outline") delete options.fill;
  const borderRadius = props.borderRadius ?? specific.borderRadius ?? defaults.borderRadius;
  const shape = props.shape ?? specific.shape ?? defaults.shape ?? (borderRadius === undefined ? defaultShape ?? "rectangle" : "rounded");
  const shadow = props.shadow ?? specific.shadow ?? defaults.shadow;
  const elevation = shadow === false ? 0 : props.elevation ?? specific.elevation ?? defaults.elevation ?? (shadow ? 1 : 0);
  const shadowColor = props.shadowColor ?? specific.shadowColor ?? defaults.shadowColor;
  return {
    drawing: { options, shape, borderRadius, elevation, shadowColor },
    size: props.size ?? specific.size ?? defaults.size ?? "md"
  };
}

export function splitProps<P extends SketchOptions>(props: P) {
  const { size, shape, borderRadius, elevation, shadow, shadowColor, strokePreset, fillPreset, ink, roughOptions, ...html } = props;
  const sketch: SketchOptions = { size, shape, borderRadius, elevation, shadow, shadowColor, strokePreset, fillPreset, ink, roughOptions };
  for (const key of roughOptionKeys) {
    if (props[key] !== undefined) Object.assign(sketch, { [key]: props[key] });
    Reflect.deleteProperty(html, key);
  }
  return { sketch, html };
}
