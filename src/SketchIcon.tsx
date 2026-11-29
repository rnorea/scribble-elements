import { useId, useMemo, type ComponentPropsWithoutRef, type CSSProperties } from "react";
import rough from "roughjs";
import type { Options } from "roughjs/bin/core";
import { FilledStrokes, type GlyphDefinition, type GlyphVariant } from "./glyphs";
import { splitProps, useSketch, type SketchOptions } from "./theme";

type IconPart = GlyphDefinition & { id: string; origin?: string; activeTransform?: string; activeOpacity?: number; restOpacity?: number; solidBlack?: boolean; faceDetail?: "eye" | "mouth"; strokeScale?: number };

function part(id: string, d: string, settings: Partial<Pick<IconPart, "closed" | "origin" | "activeTransform" | "activeOpacity" | "restOpacity" | "solidBlack" | "faceDetail" | "strokeScale">> = {}): IconPart {
  return { id, advance: 24, paths: [d], ...settings };
}

const dot = (x: number, y: number) => "M " + (x - 1.25) + " " + y +
  " a 1.25 1.25 0 1 0 2.5 0 a 1.25 1.25 0 1 0 -2.5 0 Z";
const profileHead = part("head", "M12 5 A3.2 3.2 0 1 1 12 11.4 A3.2 3.2 0 1 1 12 5 Z", { closed: true });
const profileBody = part("shoulders", "M5.5 18.5 C5.5 15 8.2 13.4 12 13.4 S18.5 15 18.5 18.5 Z", { closed: true });
const profile = [profileHead, profileBody];

function profileWith(...accessories: readonly [id: string, d: string, closed?: boolean][]) {
  return [profileHead, ...accessories.map(([id, d, closed]) =>
    part(id, d, { closed, solidBlack: true, strokeScale: .8 }))];
}

function silhouette(d: string) {
  return part("head", d, { closed: true });
}

function eye(id: string, d: string) {
  return part(id, d, { closed: true, faceDetail: "eye" });
}

const roundEyes = [
  eye("left-eye", dot(9, 8)),
  eye("right-eye", dot(15, 8))
];

const definitions = {
  profile,
  "profile-glasses": profileWith(
    ["glasses", "M8.8 7.6 H11.5 V9.5 H8.8 Z M12.5 7.6 H15.2 V9.5 H12.5 Z M11.5 8.2 H12.5"]
  ),
  "profile-cap": profileWith(
    ["baseball-cap", "M8 6.8 Q8 2.3 12 2.3 Q16 2.3 16 6.3 L19 7.3 Q18 8 15.8 7.1 H8 Z", true]
  ),
  "profile-beanie": profileWith(
    ["beanie", "M7.9 6.9 V5.8 Q7.9 2 12 2 Q16.1 2 16.1 5.8 V6.9 Z", true]
  ),
  "profile-headphones": profileWith(
    ["headband", "M6.7 8.8 V7.4 A5.3 5.3 0 0 1 17.3 7.4 V8.8"],
    ["ear-cups", "M6.2 8.7 H8.5 V12.2 H6.2 Q5.2 10.4 6.2 8.7 Z M17.8 8.7 H15.5 V12.2 H17.8 Q18.8 10.4 17.8 8.7 Z", true]
  ),
  "profile-aviator-sunglasses": profileWith(
    ["aviator-lenses", "M7.8 7.3 H11.5 Q11.5 10.5 9.5 10.5 Q8 10.5 7.8 7.3 Z M16.2 7.3 H12.5 Q12.5 10.5 14.5 10.5 Q16 10.5 16.2 7.3 Z M11.5 7.8 H12.5", true]
  ),
  "profile-cowboy-hat": profileWith(
    ["crown", "M8.4 6 L9.5 2.8 Q11 2.3 12 3.7 Q13 2.3 14.5 2.8 L15.6 6 Z", true],
    ["brim", "M4 4 Q5.4 7.5 12 5.7 Q18.6 7.5 20 4 Q19.9 8.1 15 7.8 H9 Q4.1 8.1 4 4 Z", true]
  ),
  "profile-bow-tie-top-hat": profileWith(
    ["tiny-top-hat", "M8 5 H9.4 V1.8 H14.6 V5 H16 V6.2 H8 Z", true],
    ["bow-tie", "M8.8 12 L12 13.3 L15.2 12 V15.2 L12 13.9 L8.8 15.2 Z", true]
  ),
  "profile-flower-headband": profileWith(
    ["headband", "M8.7 7.2 Q11 5.5 14.1 6.4"],
    ["flower", "M15.7 4.1 Q17.2 3.5 17.2 5 Q19 5.1 18.1 6.6 Q17.6 7.4 16.6 7.1 Q15.8 8.5 14.8 7.5 Q14 6.8 14.7 6 Q13.6 5.3 14.4 4.5 Q14.9 3.9 15.7 4.1 Z", true]
  ),
  "profile-graduation-cap": profileWith(
    ["mortarboard", "M5.5 4.7 L12 1.6 L18.5 4.7 L12 7.8 Z", true],
    ["tassel", "M18.5 4.7 V9.6"]
  ),
  "profile-scarf-earmuffs": profileWith(
    ["earmuff-band", "M6.8 8.2 V7.2 A5.2 5.2 0 0 1 17.2 7.2 V8.2"],
    ["earmuff-pads", "M8.1 10 A1.6 2 0 1 1 4.9 10 A1.6 2 0 1 1 8.1 10 Z M19.1 10 A1.6 2 0 1 1 15.9 10 A1.6 2 0 1 1 19.1 10 Z", true],
    ["scarf", "M8.6 11.2 Q12 12.9 15.4 11.2 L15.7 13 L17 15.8 L15.2 16.5 L13.5 13.5 Q11 14 8.6 13 Z", true]
  ),
  "profile-cat": [
    silhouette("M5.8 7 L5 1.8 L9.6 4.1 Q12 3.2 14.4 4.1 L19 1.8 L18.2 7 C21 13.5 16.9 16.2 12 16.2 S3 13.5 5.8 7 Z")
  ],
  "profile-bear": [
    silhouette("M6.2 7.4 C3 6.9 3.6 1.7 6.6 1.7 Q9.1 1.7 9.6 4 Q12 3.2 14.4 4 Q14.9 1.7 17.4 1.7 C20.4 1.7 21 6.9 17.8 7.4 C20 12.6 16.6 16.2 12 16.2 S4 12.6 6.2 7.4 Z")
  ],
  "profile-bunny": [
    silhouette("M7.8 7.1 L6.5 2.3 C5.9 -.3 9.7 -.9 10.2 1.8 L11 6.2 H13 L13.8 1.8 C14.3 -.9 18.1 -.3 17.5 2.3 L16.2 7.1 C22 12 17.4 16.6 12 16.6 S2 12 7.8 7.1 Z")
  ],
  "profile-crown": profileWith(
    ["crown", "M6 6.9 L4.5 2.5 L8.8 4.9 L12 1.5 L15.2 4.9 L19.5 2.5 L18 6.9 Z", true]
  ),
  "profile-robot": [
    silhouette("M7 3.8 H17 Q19.4 3.8 19.4 6.2 V13 Q19.4 15.4 17 15.4 H7 Q4.6 15.4 4.6 13 V6.2 Q4.6 3.8 7 3.8 Z"),
    part("antenna", "M12 3.8 V1.2 M12 1.2 H12.1", { solidBlack: true }),
    ...roundEyes,
    part("mouth", "M9.5 11.8 H14.5 Q15.2 11.8 15.2 12.4 Q15.2 13 14.5 13 H9.5 Q8.8 13 8.8 12.4 Q8.8 11.8 9.5 11.8 Z", { closed: true, faceDetail: "mouth" })
  ],
  "profile-alien": [
    silhouette("M12 1.8 C19.7 1.8 21 9.5 16.4 13.3 L12 17 L7.6 13.3 C3 9.5 4.3 1.8 12 1.8 Z"),
    eye("left-eye", "M7.9 7 C9.1 6.5 11.2 8.5 11 10.1 C10.5 11.6 8.7 10.7 7.8 9.5 Q6.8 7.8 7.9 7 Z"),
    eye("right-eye", "M16.1 7 C14.9 6.5 12.8 8.5 13 10.1 C13.5 11.6 15.3 10.7 16.2 9.5 Q17.2 7.8 16.1 7 Z")
  ],
  "profile-ghost": [
    silhouette("M4.8 16 V8.7 A7.2 7.2 0 1 1 19.2 8.7 V16 L15.6 13.7 L12 16 L8.4 13.7 Z"),
    ...roundEyes
  ],
  "profile-astronaut": [
    silhouette("M12 1.6 A7.7 7.7 0 1 1 12 17 A7.7 7.7 0 1 1 12 1.6 Z"),
    part("visor", "M9.6 5.6 H14.4 A4 4 0 0 1 14.4 13.6 H9.6 A4 4 0 0 1 9.6 5.6 Z", { closed: true, solidBlack: true })
  ],
  menu: [
    part("top", "M4 6 H20", { origin: "12px 6px", activeTransform: "translateY(6px) rotate(45deg)" }),
    part("middle", "M4 12 H20", { activeOpacity: 0 }),
    part("bottom", "M4 18 H20", { origin: "12px 18px", activeTransform: "translateY(-6px) rotate(-45deg)" })
  ],
  "more-horizontal": [4, 12, 20].map(x => part("dot-" + x, dot(x, 12), { closed: true })),
  "more-vertical": [4, 12, 20].map(y => part("dot-" + y, dot(12, y), { closed: true })),
  close: [part("cross", "M6 6 L18 18 M18 6 L6 18", { activeTransform: "rotate(90deg)" })],
  "chevron-down": [part("chevron", "M5 9 L12 16 L19 9", { activeTransform: "rotate(180deg)" })],
  "chevron-right": [part("chevron", "M9 5 L16 12 L9 19", { activeTransform: "rotate(90deg)" })],
  plus: [part("horizontal", "M5 12 H19"), part("vertical", "M12 5 V19", { activeTransform: "scaleY(0)", activeOpacity: 0 })],
  minus: [part("horizontal", "M5 12 H19")],
  check: [part("check", "M4 12 L9 17 L20 6")],
  "arrow-right": [part("arrow", "M4 12 H20 M14 6 L20 12 L14 18", { activeTransform: "rotate(180deg)" })],
  search: [part("outline", "M17 10 A7 7 0 1 1 3 10 A7 7 0 1 1 17 10 Z M15 15 L21 21")],
  heart: [part("heart", "M12 20 C9 17 3 13 3 8 Q3 4 7 4 Q10 4 12 7 Q14 4 17 4 Q21 4 21 8 C21 13 15 17 12 20 Z", { closed: true })],
  play: [
    part("triangle", "M7 4 L20 12 L7 20 Z", { closed: true, activeOpacity: 0, activeTransform: "scale(.8)" }),
    part("pause-left", "M6 5 H9 V19 H6 Z", { closed: true, restOpacity: 0 }),
    part("pause-right", "M15 5 H18 V19 H15 Z", { closed: true, restOpacity: 0 })
  ]
} as const;

const pen = rough.generator();
export type SketchIconName = keyof typeof definitions;
export const sketchIconNames = Object.freeze(Object.keys(definitions) as SketchIconName[]);
export type SketchIconProps = Omit<ComponentPropsWithoutRef<"svg">, "name" | "children" | "width" | "height" | "viewBox"> &
  Omit<SketchOptions, "size" | "shape" | "borderRadius"> & {
    name: SketchIconName;
    size?: number;
    active?: boolean;
    animated?: boolean;
    nonScalingStroke?: boolean;
    variant?: GlyphVariant;
    fillWidth?: number;
  };

export function SketchIcon({
  name, size = 24, active, animated = false, nonScalingStroke = false, variant = name === "heart" || name === "play" ? "filled" : "stroke", fillWidth = 3, ...props
}: SketchIconProps) {
  const { sketch, html } = splitProps(props);
  const cutoutId = useId();
  const faceDetails = definitions[name].filter(definition => definition.faceDetail);
  const togglesHeartFill = name === "heart" && active !== undefined;
  const { drawing } = useSketch("SketchIcon", sketch);
  const signature = JSON.stringify(drawing.options);
  const parts = useMemo(() => {
    const options: Options = JSON.parse(signature);
    return definitions[name].filter(definition => definition.faceDetail !== "mouth" || variant === "stroke").map(definition => {
      const useFilledStroke = variant === "filled" && !definition.closed && !definition.solidBlack;
      const drawOptions = {
        ...options,
        disableMultiStroke: options.disableMultiStroke ?? (definition.strokeScale !== undefined ? true : undefined),
        strokeWidth: definition.strokeScale ? (options.strokeWidth ?? 1) * definition.strokeScale : options.strokeWidth,
        fill: variant === "filled" || togglesHeartFill ? options.fill : undefined,
        ...(definition.faceDetail === "eye" && {
          roughness: 0,
          disableMultiStroke: true,
          strokeWidth: (options.strokeWidth ?? 1) * .48,
          strokeLineDash: undefined,
          strokeLineDashOffset: undefined,
          fill: variant === "stroke" && options.stroke !== "none" ? options.stroke : undefined,
          fillStyle: "solid"
        }),
        ...(definition.faceDetail === "mouth" && {
          roughness: 0,
          stroke: "none",
          fill: options.stroke,
          fillStyle: "hachure",
          hachureGap: .8,
          fillWeight: .38
        }),
        ...(definition.solidBlack && {
          stroke: "#000",
          fill: definition.closed ? "#000" : undefined,
          fillStyle: "solid",
          strokeLineDash: undefined,
          strokeLineDashOffset: undefined
        })
      };
      const paths = useFilledStroke ? [] : definition.paths.flatMap(d => {
        const drawable = pen.path(d, drawOptions);
        return pen.toPaths(drawable).map((path, index) => {
          const set = drawable.sets[index];
          const usesStroke = set.type === "path";
          const dash = usesStroke ? drawOptions.strokeLineDash : drawOptions.fillLineDash;
          return {
            ...path,
            "data-icon-active-fill": togglesHeartFill && !usesStroke ? true : undefined,
            d: pen.opsToPath(set, options.fixedDecimalPlaceDigits),
            strokeDasharray: dash?.join(" "),
            strokeDashoffset: usesStroke ? drawOptions.strokeLineDashOffset : drawOptions.fillLineDashOffset
          };
        });
      });
      return { definition, options, useFilledStroke, paths };
    });
  }, [name, signature, variant, togglesHeartFill]);

  const viewBoxSize = name.startsWith("profile-") ? 19 : 24;
  const hasLabel = Boolean(html["aria-label"] || html["aria-labelledby"]);
  const shadow = ["", "1px 2px 1px", "2px 4px 2px", "3px 6px 4px"][drawing.elevation];
  return <svg {...html} width={size} height={size} viewBox={name.startsWith("profile-") ? "2.5 -1 19 19" : "0 0 24 24"} focusable="false"
    className={["sc-icon", html.className].filter(Boolean).join(" ")}
    style={{ filter: shadow ? "drop-shadow(" + shadow + " " + (drawing.shadowColor ?? "var(--scribble-shadow-color, #28292370)") + ")" : undefined, ...html.style }}
    role={html.role ?? (hasLabel ? "img" : undefined)}
    aria-hidden={html["aria-hidden"] ?? (hasLabel ? undefined : true)}
    data-active={active ?? false} data-animated={animated}>
    {variant === "filled" && faceDetails.length > 0 && <defs>
      <mask id={cutoutId} maskUnits="userSpaceOnUse" x={-2} y={-2} width={28} height={28}>
        <rect x={-2} y={-2} width={28} height={28} fill="white" />
        {faceDetails.flatMap(detail => detail.paths.map((d, index) =>
          <path key={detail.id + index} d={d} fill="black" />
        ))}
      </mask>
    </defs>}
    {parts.map(({ definition, options, useFilledStroke, paths }) =>
      <g key={definition.id} data-icon-part={definition.id}
        mask={variant === "filled" && definition.id === "head" && faceDetails.length > 0 ? "url(#" + cutoutId + ")" : undefined}
        style={{
        transformOrigin: definition.origin ?? "12px 12px",
        "--sc-icon-active-transform": definition.activeTransform ?? "none",
        "--sc-icon-active-opacity": definition.activeOpacity ?? 1,
        "--sc-icon-rest-opacity": definition.restOpacity ?? 1
      } as CSSProperties}>
        {useFilledStroke ? <FilledStrokes definition={definition} options={options} fillWidth={Math.max(.1, fillWidth)} height={24} nonScalingStroke={nonScalingStroke} viewportScale={size / viewBoxSize} /> :
          paths.map((path, index) => <path key={index} {...path}
            vectorEffect={nonScalingStroke && path.stroke !== "none" && path.fill === "none" ? "non-scaling-stroke" : undefined}
            strokeLinecap="round" strokeLinejoin="round" />)}
      </g>)}
  </svg>;
}
