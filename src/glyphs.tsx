import { memo, useId, type ComponentPropsWithoutRef } from "react";
import rough from "roughjs";
import type { Options } from "roughjs/bin/core";
import { splitProps, useSketch, type SketchOptions } from "./theme";

export type GlyphDefinition = { advance: number; paths: readonly string[]; closed?: boolean };
export type GlyphMap = Readonly<Partial<Record<string, GlyphDefinition>>>;

const strokes: Record<string, string> = {
  A: "M7 80 L30 20 L53 80 M16 57 H44",
  B: "M11 80 V20 H31 Q52 20 49 37 Q48 49 31 49 H11 M31 49 Q55 49 52 66 Q51 80 31 80 H11",
  C: "M52 31 Q44 20 31 20 Q8 20 8 50 Q8 80 31 80 Q45 80 52 69",
  D: "M11 80 V20 H27 Q52 20 52 50 Q52 80 27 80 Z",
  E: "M51 20 H11 V80 H51 M11 49 H44",
  F: "M11 80 V20 H51 M11 49 H43",
  G: "M51 31 Q44 20 31 20 Q8 20 8 51 Q8 80 31 80 Q44 80 52 70 V53 H34",
  H: "M11 20 V80 M49 20 V80 M11 50 H49",
  I: "M14 20 H46 M30 20 V80 M14 80 H46",
  J: "M18 20 H49 V61 Q49 80 29 80 Q14 80 10 67",
  K: "M11 20 V80 M50 20 L11 57 M26 44 L52 80",
  L: "M11 20 V80 H51",
  M: "M8 80 V20 L30 57 L52 20 V80",
  N: "M10 80 V20 L50 80 V20",
  O: "M30 20 C59 20 59 80 30 80 S1 20 30 20 Z",
  P: "M11 80 V20 H31 Q53 20 53 37 Q53 54 31 54 H11",
  Q: "M30 20 C59 20 59 80 30 80 S1 20 30 20 Z M36 64 L55 83",
  R: "M11 80 V20 H31 Q53 20 53 37 Q53 54 31 54 H11 M30 54 L53 80",
  S: "M50 30 Q44 20 30 20 Q10 20 10 35 Q10 44 31 50 Q51 56 51 65 Q51 80 30 80 Q14 80 8 70",
  T: "M7 20 H53 M30 20 V80",
  U: "M10 20 V59 Q10 80 30 80 Q50 80 50 59 V20",
  V: "M7 20 L30 80 L53 20",
  W: "M5 20 L15 80 L30 43 L45 80 L55 20",
  X: "M9 20 L51 80 M51 20 L9 80",
  Y: "M7 20 L30 51 L53 20 M30 51 V80",
  Z: "M10 20 H51 L9 80 H52",
  a: "M47 49 Q38 36 25 39 Q10 42 10 61 Q10 80 27 80 Q39 80 47 68 M47 39 V80",
  b: "M11 20 V80 M11 53 Q20 38 32 39 Q50 40 50 60 Q50 80 31 80 Q18 80 11 68",
  c: "M48 47 Q39 39 29 39 Q10 39 10 60 Q10 80 29 80 Q40 80 48 73",
  d: "M49 20 V80 M49 53 Q40 38 28 39 Q10 40 10 60 Q10 80 29 80 Q42 80 49 68",
  e: "M11 59 H50 Q50 39 30 39 Q10 39 10 60 Q10 80 30 80 Q43 80 51 73",
  f: "M22 80 V38 Q22 19 37 19 Q45 19 49 24 M12 42 H44",
  g: "M49 48 Q39 39 28 39 Q10 39 10 59 Q10 78 28 78 Q43 78 49 66 M49 39 V79 Q49 96 30 96 Q18 96 12 91",
  h: "M11 20 V80 M11 54 Q22 39 34 39 Q49 39 49 54 V80",
  i: "M30 25 v2 M30 40 V80",
  j: "M36 25 v2 M36 40 V81 Q36 96 24 96 Q17 96 12 91",
  k: "M11 20 V80 M48 39 L11 64 M29 52 L51 80",
  l: "M26 20 V67 Q26 80 37 80",
  m: "M8 39 V80 M8 52 Q16 39 23 39 Q30 39 30 52 V80 M30 52 Q38 39 45 39 Q52 39 52 52 V80",
  n: "M11 39 V80 M11 53 Q22 39 34 39 Q49 39 49 54 V80",
  o: "M30 39 C56 39 56 80 30 80 S4 39 30 39 Z",
  p: "M11 39 V96 M11 53 Q20 38 32 39 Q50 40 50 60 Q50 80 31 80 Q18 80 11 68",
  q: "M49 39 V96 M49 53 Q40 38 28 39 Q10 40 10 60 Q10 80 29 80 Q42 80 49 68",
  r: "M13 39 V80 M13 55 Q26 37 46 40",
  s: "M47 45 Q40 39 29 39 Q13 39 13 50 Q13 56 30 60 Q48 64 48 70 Q48 80 30 80 Q16 80 10 74",
  t: "M26 23 V66 Q26 80 38 80 Q46 80 50 76 M13 41 H45",
  u: "M11 39 V65 Q11 80 26 80 Q38 80 49 66 M49 39 V80",
  v: "M9 39 L30 80 L51 39",
  w: "M5 39 L16 80 L30 51 L44 80 L55 39",
  x: "M11 39 L49 80 M49 39 L11 80",
  y: "M9 39 L29 78 M51 39 L22 96",
  z: "M11 39 H49 L11 80 H50",
  "0": "M30 20 C57 20 57 80 30 80 S3 20 30 20 Z",
  "1": "M17 33 L31 20 V80 M16 80 H47",
  "2": "M10 34 Q13 20 31 20 Q51 20 51 35 Q51 47 34 59 L10 80 H53",
  "3": "M10 29 Q18 20 31 20 Q50 20 50 35 Q50 48 31 49 Q54 51 52 66 Q50 80 31 80 Q17 80 9 71",
  "4": "M42 80 V20 L8 60 H53",
  "5": "M50 20 H13 L10 48 Q21 43 32 44 Q54 45 52 64 Q50 80 30 80 Q16 80 9 71",
  "6": "M49 29 Q44 20 31 20 Q9 20 9 53 Q9 80 31 80 Q51 80 51 62 Q51 46 32 46 Q19 46 10 55",
  "7": "M8 20 H52 L24 80",
  "8": "M30 20 Q11 20 11 34 Q11 46 30 50 Q52 55 52 67 Q52 80 30 80 Q8 80 8 67 Q8 55 30 50 Q49 46 49 34 Q49 20 30 20 Z",
  "9": "M11 71 Q17 80 30 80 Q51 80 51 47 Q51 20 30 20 Q10 20 10 37 Q10 54 29 54 Q42 54 50 45",
  "!": "M30 20 V59 M30 77 v3",
  "?": "M12 34 Q13 20 31 20 Q49 20 49 34 Q49 42 38 48 Q30 53 30 61 M30 77 v3",
  ".": "M30 77 v3",
  "-": "M13 50 H47",
  "+": "M11 50 H49 M30 31 V69",
  "*": "M30 21 V61 M12 31 L48 51 M12 51 L48 31"
};

export const glyphs: GlyphMap = {
  ...Object.fromEntries(Object.entries(strokes).map(([character, path]) => [character, { advance: 60, paths: [path] }])),
  " ": { advance: 30, paths: [] }
};

export type GlyphVariant = "stroke" | "filled";
type GlyphStyle = Omit<SketchOptions, "size" | "shape" | "borderRadius">;
type BaseProps = Omit<ComponentPropsWithoutRef<"svg">, "children" | "width" | "height" | "viewBox" | "letterSpacing"> & GlyphStyle & {
  glyphs?: GlyphMap;
  size?: number;
  variant?: GlyphVariant;
  fillWidth?: number;
};
export type GlyphProps = BaseProps & { character?: string };
export type GlyphTextProps = BaseProps & { text?: string; letterSpacing?: number; lineHeight?: number };
const pen = rough.generator();

export const FilledStrokes = memo(function FilledStrokes({ definition, options, fillWidth, height = 100, nonScalingStroke = false, viewportScale = 1 }: {
  definition: GlyphDefinition; options: Options; fillWidth: number; height?: number; nonScalingStroke?: boolean; viewportScale?: number;
}) {
  const id = useId();
  const fillMask = id + "-fill";
  const paths = definition.paths.map(d => {
    const drawable = pen.path(d, { ...options, fill: undefined, stroke: "#000", disableMultiStroke: true });
    return drawable.sets.map(set => pen.opsToPath(set, options.fixedDecimalPlaceDigits)).join(" ");
  });
  const innerWidth = nonScalingStroke ? fillWidth * viewportScale : fillWidth;
  const vectorEffect = nonScalingStroke ? "non-scaling-stroke" : undefined;
  const outerWidth = innerWidth + 2 * Math.max(0, options.strokeWidth ?? 1);
  const centerline = paths.join(" ");
  const fill = options.fill === "none" ? undefined : options.fill;
  const patterned = Boolean(fill && options.fillStyle !== "solid");
  const padding = Math.max(fillWidth, options.hachureGap ?? 0, options.fillWeight ?? 0);
  const pattern = patterned
    ? pen.toPaths(pen.rectangle(-padding, -padding, definition.advance + padding * 2, height + padding * 2,
      { ...options, stroke: "none" }))
    : [];
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <mask id={id} maskUnits="userSpaceOnUse" x="-100%" y="-100%" width="300%" height="300%">
        <path d={centerline} stroke="white" strokeWidth={outerWidth} vectorEffect={vectorEffect} />
        <path d={centerline} stroke="black" strokeWidth={innerWidth} vectorEffect={vectorEffect} />
      </mask>
      {patterned && <mask id={fillMask} maskUnits="userSpaceOnUse" x="-100%" y="-100%" width="300%" height="300%">
        <path d={centerline} stroke="white" strokeWidth={innerWidth} vectorEffect={vectorEffect} />
      </mask>}
    </defs>
    <path d={centerline} mask={`url(#${id})`} stroke={options.stroke} strokeWidth={outerWidth} vectorEffect={vectorEffect}
      strokeDasharray={options.strokeLineDash?.join(" ")} strokeDashoffset={options.strokeLineDashOffset} />
    {patterned ? <g mask={`url(#${fillMask})`}>
      {pattern.map((path, index) => <path key={index} {...path}
        strokeDasharray={options.fillLineDash?.join(" ")} strokeDashoffset={options.fillLineDashOffset} />)}
    </g> : fill && <path d={centerline} stroke={fill} strokeWidth={innerWidth} vectorEffect={vectorEffect} />}
  </g>;
});

function GlyphRun({ text = "", glyphs: custom, size = 48, letterSpacing = 0, lineHeight = 1.15,
  variant = "stroke", fillWidth = 9, component, ...props }:
  GlyphTextProps & { component: "Glyph" | "GlyphText" }) {
  const { sketch, html } = splitProps(props);
  const { drawing } = useSketch(component, sketch);
  if (!text) return null;
  const { options } = drawing;
  const lineStep = Math.max(1, lineHeight * 100);
  const lines = text.split(/\r\n?|\n/).map(line => {
    let x = 0;
    return Array.from(line, character => {
      const definition = custom?.[character] ?? glyphs[character];
      const advance = definition?.advance ?? 60;
      const item = { character, definition, advance, x };
      x += Math.max(1, advance + letterSpacing);
      return item;
    });
  });
  const width = Math.max(1, ...lines.map(line => Math.max(0, ...line.map(item => item.x + item.advance))));
  const height = 100 + (lines.length - 1) * lineStep;
  const label = html["aria-label"] ?? text;
  const shadow = ["", "1px 2px 1px", "2px 4px 2px", "3px 6px 4px"][drawing.elevation];
  return <svg {...html} role={html.role ?? "img"} aria-label={html["aria-labelledby"] ? html["aria-label"] : label}
    viewBox={`0 0 ${width} ${height}`} width={size * width / 100} height={size * height / 100}
    style={{ maxWidth: "100%", height: "auto", overflow: "visible", ...html.style }}>
    <g style={{ filter: shadow ? `drop-shadow(${shadow} ${drawing.shadowColor ?? "#28292370"})` : undefined }} aria-hidden="true">
      {lines.map((line, row) => <g key={row} transform={`translate(0 ${row * lineStep})`}>
        {line.map(({ character, definition, advance, x }, index) => <g key={index} transform={`translate(${x} 0)`}>
          {definition && !definition.closed && definition.paths.length > 0 && variant === "filled" ?
            <FilledStrokes definition={definition} options={options} fillWidth={Math.max(.1, fillWidth)} /> :
          definition ? definition.paths.map((d, pathIndex) => {
            const seed = options.seed === 0 ? 0 : ((options.seed ?? 1) + pathIndex) % 2147483646 || 1;
            const drawable = pen.path(d, { ...options, seed, fill: definition.closed ? options.fill : undefined });
            return <g key={pathIndex}>{pen.toPaths(drawable).map((path, i) => {
              const set = drawable.sets[i];
              const dash = set.type === "path" ? options.strokeLineDash : set.type === "fillSketch" ? options.fillLineDash : undefined;
              return <path key={i} {...path} d={pen.opsToPath(set, options.fixedDecimalPlaceDigits)} strokeDasharray={dash?.join(" ")}
                strokeDashoffset={set.type === "path" ? options.strokeLineDashOffset : options.fillLineDashOffset}
                strokeLinecap="round" strokeLinejoin="round" />;
            })}</g>;
          }) : <text x={advance / 2} y={80} textAnchor="middle" fontSize={72}
            fill={options.stroke === "none" ? "none" : options.stroke}>{character}</text>}
        </g>)}
      </g>)}
    </g>
  </svg>;
}

export function Glyph({ character = "", ...props }: GlyphProps) {
  return <GlyphRun {...props} component="Glyph" text={Array.from(character)[0] ?? ""} />;
}

export function GlyphText(props: GlyphTextProps) {
  return <GlyphRun {...props} component="GlyphText" />;
}
