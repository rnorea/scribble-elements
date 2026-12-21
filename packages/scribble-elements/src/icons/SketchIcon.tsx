import {
  useId,
  useMemo,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from "react";
import rough from "roughjs";
import type { Options } from "roughjs/bin/core";
import { FilledStrokes } from "./FilledStrokes";
import type { GlyphVariant } from "./GlyphRun";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";
import { generalIcons } from "./general";
import { profileIcons } from "./profiles";

const definitions = { ...profileIcons, ...generalIcons };

const pen = rough.generator();
export type SketchIconName = keyof typeof definitions;
export const sketchIconNames = Object.freeze(
  Object.keys(definitions) as SketchIconName[],
);
export type SketchIconProps = Omit<
  ComponentPropsWithoutRef<"svg">,
  "name" | "children" | "width" | "height" | "viewBox"
> &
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
  name,
  size = 24,
  active,
  animated = false,
  nonScalingStroke = false,
  variant = name === "heart" || name === "play" ? "filled" : "stroke",
  fillWidth = 3,
  ...props
}: SketchIconProps) {
  const { sketch, html } = splitProps(props);
  const cutoutId = useId();
  const faceDetails = definitions[name].filter(
    (definition) => definition.faceDetail,
  );
  const togglesHeartFill = name === "heart" && active !== undefined;
  const { drawing } = useSketch("SketchIcon", sketch);
  const signature = JSON.stringify(drawing.options);
  const parts = useMemo(() => {
    const options: Options = JSON.parse(signature);
    return definitions[name]
      .filter(
        (definition) =>
          definition.faceDetail !== "mouth" || variant === "stroke",
      )
      .map((definition) => {
        const useFilledStroke =
          variant === "filled" && !definition.closed && !definition.solidBlack;
        const drawOptions = {
          ...options,
          disableMultiStroke:
            options.disableMultiStroke ??
            (definition.strokeScale !== undefined ? true : undefined),
          strokeWidth: definition.strokeScale
            ? (options.strokeWidth ?? 1) * definition.strokeScale
            : options.strokeWidth,
          fill:
            variant === "filled" || togglesHeartFill ? options.fill : undefined,
          ...(definition.faceDetail === "eye" && {
            roughness: 0,
            disableMultiStroke: true,
            strokeWidth: (options.strokeWidth ?? 1) * 0.48,
            strokeLineDash: undefined,
            strokeLineDashOffset: undefined,
            fill:
              variant === "stroke" && options.stroke !== "none"
                ? options.stroke
                : undefined,
            fillStyle: "solid",
          }),
          ...(definition.faceDetail === "mouth" && {
            roughness: 0,
            stroke: "none",
            fill: options.stroke,
            fillStyle: "hachure",
            hachureGap: 0.8,
            fillWeight: 0.38,
          }),
          ...(definition.solidBlack && {
            stroke: "#000",
            fill: definition.closed ? "#000" : undefined,
            fillStyle: "solid",
            strokeLineDash: undefined,
            strokeLineDashOffset: undefined,
          }),
        };
        const paths = useFilledStroke
          ? []
          : definition.paths.flatMap((d) => {
              const drawable = pen.path(d, drawOptions);
              return pen.toPaths(drawable).map((path, index) => {
                const set = drawable.sets[index];
                const usesStroke = set.type === "path";
                const dash = usesStroke
                  ? drawOptions.strokeLineDash
                  : drawOptions.fillLineDash;
                return {
                  ...path,
                  "data-icon-active-fill":
                    togglesHeartFill && !usesStroke ? true : undefined,
                  d: pen.opsToPath(set, options.fixedDecimalPlaceDigits),
                  strokeDasharray: dash?.join(" "),
                  strokeDashoffset: usesStroke
                    ? drawOptions.strokeLineDashOffset
                    : drawOptions.fillLineDashOffset,
                };
              });
            });
        return { definition, options, useFilledStroke, paths };
      });
  }, [name, signature, variant, togglesHeartFill]);

  const viewBoxSize = name.startsWith("profile-") ? 19 : 24;
  const hasLabel = Boolean(html["aria-label"] || html["aria-labelledby"]);
  const shadow = ["", "1px 2px 1px", "2px 4px 2px", "3px 6px 4px"][
    drawing.elevation
  ];
  return (
    <svg
      {...html}
      width={size}
      height={size}
      viewBox={name.startsWith("profile-") ? "2.5 -1 19 19" : "0 0 24 24"}
      focusable="false"
      className={["sc-icon", html.className].filter(Boolean).join(" ")}
      style={{
        filter: shadow
          ? "drop-shadow(" +
            shadow +
            " " +
            (drawing.shadowColor ?? "var(--scribble-shadow-color, #28292370)") +
            ")"
          : undefined,
        ...html.style,
      }}
      role={html.role ?? (hasLabel ? "img" : undefined)}
      aria-hidden={html["aria-hidden"] ?? (hasLabel ? undefined : true)}
      data-active={active ?? false}
      data-animated={animated}
    >
      {variant === "filled" && faceDetails.length > 0 && (
        <defs>
          <mask
            id={cutoutId}
            maskUnits="userSpaceOnUse"
            x={-2}
            y={-2}
            width={28}
            height={28}
          >
            <rect x={-2} y={-2} width={28} height={28} fill="white" />
            {faceDetails.flatMap((detail) =>
              detail.paths.map((d, index) => (
                <path key={detail.id + index} d={d} fill="black" />
              )),
            )}
          </mask>
        </defs>
      )}
      <PaintedArtwork bounds={[24, 24]}>
        {parts.map(({ definition, options, useFilledStroke, paths }) => (
          <g
            key={definition.id}
            data-icon-part={definition.id}
            mask={
              variant === "filled" &&
              definition.id === "head" &&
              faceDetails.length > 0
                ? "url(#" + cutoutId + ")"
                : undefined
            }
            style={
              {
                transformOrigin: definition.origin ?? "12px 12px",
                "--sc-icon-active-transform":
                  definition.activeTransform ?? "none",
                "--sc-icon-active-opacity": definition.activeOpacity ?? 1,
                "--sc-icon-rest-opacity": definition.restOpacity ?? 1,
              } as CSSProperties
            }
          >
            {useFilledStroke ? (
              <FilledStrokes
                definition={definition}
                options={options}
                fillWidth={Math.max(0.1, fillWidth)}
                height={24}
                nonScalingStroke={nonScalingStroke}
                viewportScale={size / viewBoxSize}
              />
            ) : (
              paths.map((path, index) => (
                <path
                  key={index}
                  {...path}
                  vectorEffect={
                    nonScalingStroke &&
                    path.stroke !== "none" &&
                    path.fill === "none"
                      ? "non-scaling-stroke"
                      : undefined
                  }
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))
            )}
          </g>
        ))}
      </PaintedArtwork>
    </svg>
  );
}
import { PaintedArtwork } from "../internal/PaintedArtwork";
