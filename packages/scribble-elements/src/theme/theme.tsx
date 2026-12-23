import { colors, resolveColor, type SketchColor } from "./colors";
import {
  createContext,
  useContext,
  useId,
  type CSSProperties,
  type ReactNode,
} from "react";
import type { Options } from "roughjs/bin/core";
import { fillPresets, type FillPreset } from "../presets/fillPresets";
import { strokePresets, type StrokePreset } from "../presets/strokePresets";
import {
  drawingStyles,
  type DrawingStyleConfig,
  type DrawingStyle,
} from "./drawingStyles";
import { themeFilters } from "./ThemeFilters";

export type Size = "sm" | "md" | "lg";
export type LabelPosition = "left" | "right" | "top" | "bottom";
export type Shape =
  | "rectangle"
  | "rounded"
  | "pill"
  | "ellipse"
  | "chamfered"
  | "circle"
  | "square";
export type Elevation = 0 | 1 | 2 | 3;
const stateNames = ["hover", "focus", "active", "checked", "disabled"] as const;
export type SketchState = (typeof stateNames)[number];
export type SketchStateStyle = {
  fill?: SketchColor;
  stroke?: SketchColor;
  opacity?: number;
};
export type SketchStates = Partial<Record<SketchState, SketchStateStyle>>;

export type SketchOptions = Omit<Options, "fill" | "stroke"> & {
  fill?: SketchColor;
  stroke?: SketchColor;
  size?: Size;
  shape?: Shape;
  borderRadius?: number;
  elevation?: Elevation;
  shadow?: boolean;
  shadowColor?: SketchColor;
  strokePreset?: StrokePreset;
  fillPreset?: FillPreset;
  ink?: SketchColor;
  focusColor?: SketchColor;
  states?: SketchStates;
  roughOptions?: Options;
};
const roughKeys = {
  maxRandomnessOffset: true,
  roughness: true,
  bowing: true,
  stroke: true,
  strokeWidth: true,
  curveFitting: true,
  curveTightness: true,
  curveStepCount: true,
  fill: true,
  fillStyle: true,
  fillWeight: true,
  hachureAngle: true,
  hachureGap: true,
  simplification: true,
  dashOffset: true,
  dashGap: true,
  zigzagOffset: true,
  seed: true,
  strokeLineDash: true,
  strokeLineDashOffset: true,
  fillLineDash: true,
  fillLineDashOffset: true,
  disableMultiStroke: true,
  disableMultiStrokeFill: true,
  preserveVertices: true,
  fixedDecimalPlaceDigits: true,
  fillShapeRoughnessGain: true,
} satisfies Record<keyof Options, true>;
const roughOptionKeys = Object.keys(roughKeys) as (keyof Options)[];
type ComponentName =
  | "Button"
  | "Checkbox"
  | "Card"
  | "Container"
  | "Dialog"
  | "TextField"
  | "TextArea"
  | "Select"
  | "RadioGroup"
  | "Badge"
  | "Alert"
  | "Divider"
  | "Tabs"
  | "Calendar"
  | "Switch"
  | "Progress"
  | "PieChart"
  | "PercentagePie"
  | "BarChart"
  | "LineChart"
  | "Image"
  | "Glyph"
  | "GlyphText"
  | "SketchIcon";
export type SketchTheme = {
  defaults?: SketchOptions;
  components?: Partial<Record<ComponentName, SketchOptions>>;
};
const noTheme: SketchTheme = {};
const Context = createContext<SketchTheme>(noTheme);
const Effects = createContext<{
  config: DrawingStyleConfig;
  filter: string;
} | null>(null);

export function usePaintEffect() {
  return useContext(Effects);
}

export function SketchProvider({
  theme = "none",
  children,
}: {
  theme?: SketchTheme | DrawingStyle;
  children: ReactNode;
}) {
  const id = "sc-theme-" + useId();
  const preset =
    typeof theme === "string" && theme !== "none"
      ? drawingStyles[theme]
      : undefined;
  const filter = typeof theme === "string" ? themeFilters[theme] : undefined;
  const settings = preset
    ? { defaults: { roughOptions: preset.roughOptions } }
    : typeof theme === "string"
      ? noTheme
      : theme;
  return (
    <Context.Provider value={settings}>
      <Effects.Provider
        value={
          preset
            ? { config: preset, filter: filter ? `url(#${id})` : "" }
            : null
        }
      >
        {filter && (
          <svg
            width="0"
            height="0"
            aria-hidden="true"
            focusable="false"
            style={{ position: "absolute" }}
          >
            <defs>{filter(id)}</defs>
          </svg>
        )}
        {children}
      </Effects.Provider>
    </Context.Provider>
  );
}

function drawingOptions(settings: SketchOptions): Options {
  const opts = {
    ...(settings.strokePreset && strokePresets[settings.strokePreset]),
    ...(settings.fillPreset && fillPresets[settings.fillPreset]),
    ...settings.roughOptions,
    ...(settings.ink !== undefined && { stroke: settings.ink }),
  };
  for (const key of roughOptionKeys) {
    if (settings[key] !== undefined)
      Object.assign(opts, { [key]: settings[key] });
  }
  return opts;
}

export function useSketch(
  component: ComponentName,
  props: SketchOptions,
  defaultShape?: Shape,
  overrides: SketchOptions = {},
) {
  const theme = useContext(Context);
  const id = useId();
  const seed = Array.from(id).reduce(
    (value, char) => (Math.imul(31, value) + char.charCodeAt(0)) >>> 0,
    17,
  );
  const defaults = theme.defaults ?? {};
  const specific = theme.components?.[component] ?? {};
  const options: Options = {
    roughness: 1.2,
    bowing: 1,
    strokeWidth: 1.8,
    stroke: "var(--scribble-ink, " + colors.ink + ")",
    fill: "var(--scribble-fill, none)",
    fillStyle: "solid",
    hachureGap: 6,
    ...(component === "Divider" && { disableMultiStroke: false }),
    ...drawingOptions(defaults),
    ...drawingOptions(specific),
    ...drawingOptions(props),
    ...drawingOptions(overrides),
  };
  options.seed ??= seed % 2147483646 || 1;
  options.stroke = resolveColor(options.stroke);
  if (options.fillStyle === "outline") delete options.fill;
  else options.fill = resolveColor(options.fill);
  const borderRadius =
    overrides.borderRadius ??
    props.borderRadius ??
    specific.borderRadius ??
    defaults.borderRadius;
  const shape =
    overrides.shape ??
    props.shape ??
    specific.shape ??
    defaults.shape ??
    (borderRadius === undefined ? (defaultShape ?? "rectangle") : "rounded");
  const shadow =
    overrides.shadow ?? props.shadow ?? specific.shadow ?? defaults.shadow;
  const elevation =
    shadow === false
      ? 0
      : (overrides.elevation ??
        props.elevation ??
        specific.elevation ??
        defaults.elevation ??
        (shadow ? 1 : 0));
  const shadowColor = resolveColor(
    overrides.shadowColor ??
      props.shadowColor ??
      specific.shadowColor ??
      defaults.shadowColor,
  );
  const focusColor = resolveColor(
    overrides.focusColor ??
      props.focusColor ??
      specific.focusColor ??
      defaults.focusColor,
  );
  const stateStyle: Record<string, string | number> = {};
  if (focusColor !== undefined) stateStyle["--scribble-focus"] = focusColor;
  const hasStates = Boolean(
    defaults.states || specific.states || props.states || overrides.states,
  );
  if (hasStates) {
    for (const state of stateNames) {
      const style = {
        ...defaults.states?.[state],
        ...specific.states?.[state],
        ...props.states?.[state],
        ...overrides.states?.[state],
      };
      const fill = resolveColor(style.fill);
      const stroke = resolveColor(style.stroke);
      if (fill !== undefined) stateStyle["--sc-" + state + "-fill"] = fill;
      if (stroke !== undefined)
        stateStyle["--sc-" + state + "-stroke"] = stroke;
      if (style.opacity !== undefined)
        stateStyle["--sc-" + state + "-opacity"] = style.opacity;
    }
  }
  return {
    stateAttributes: {
      "data-sc-states": hasStates || undefined,
      style: stateStyle as CSSProperties,
    },
    drawing: { options, shape, borderRadius, elevation, shadowColor },
    size:
      overrides.size ?? props.size ?? specific.size ?? defaults.size ?? "md",
  };
}

export function splitProps<P extends SketchOptions>(props: P) {
  const {
    size,
    shape,
    borderRadius,
    elevation,
    shadow,
    shadowColor,
    strokePreset,
    fillPreset,
    ink,
    focusColor,
    states,
    roughOptions,
    ...html
  } = props;
  const sketch: SketchOptions = {
    size,
    shape,
    borderRadius,
    elevation,
    shadow,
    shadowColor,
    strokePreset,
    fillPreset,
    ink,
    focusColor,
    states,
    roughOptions,
  };
  for (const key of roughOptionKeys) {
    if (props[key] !== undefined) Object.assign(sketch, { [key]: props[key] });
    Reflect.deleteProperty(html, key);
  }
  return { sketch, html };
}
