import { type ComponentPropsWithoutRef } from "react";
import rough from "roughjs";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";
import { FilledStrokes } from "./FilledStrokes";
import { glyphs, type GlyphMap } from "./glyphs";

export type GlyphVariant = "stroke" | "filled";
type GlyphStyle = Omit<SketchOptions, "size" | "shape" | "borderRadius">;
export type BaseProps = Omit<
  ComponentPropsWithoutRef<"svg">,
  "children" | "width" | "height" | "viewBox" | "letterSpacing"
> &
  GlyphStyle & {
    glyphs?: GlyphMap;
    size?: number;
    variant?: GlyphVariant;
    fillWidth?: number;
  };

const pen = rough.generator();

export function GlyphRun({
  text = "",
  glyphs: custom,
  size = 48,
  letterSpacing = 0,
  lineHeight = 1.15,
  variant = "stroke",
  fillWidth = 9,
  component,
  ...props
}: BaseProps & {
  text?: string;
  letterSpacing?: number;
  lineHeight?: number;
} & { component: "Glyph" | "GlyphText" }) {
  const { sketch, html } = splitProps(props);
  const { drawing } = useSketch(component, sketch);
  if (!text) return null;
  const { options } = drawing;
  const lineStep = Math.max(1, lineHeight * 100);
  const lines = text.split(/\r\n?|\n/).map((line) => {
    let x = 0;
    return Array.from(line, (character) => {
      const definition = custom?.[character] ?? glyphs[character];
      const advance = definition?.advance ?? 60;
      const item = { character, definition, advance, x };
      x += Math.max(1, advance + letterSpacing);
      return item;
    });
  });
  const width = Math.max(
    1,
    ...lines.map((line) =>
      Math.max(0, ...line.map((item) => item.x + item.advance)),
    ),
  );
  const height = 100 + (lines.length - 1) * lineStep;
  const label = html["aria-label"] ?? text;
  const shadow = ["", "1px 2px 1px", "2px 4px 2px", "3px 6px 4px"][
    drawing.elevation
  ];
  return (
    <svg
      {...html}
      role={html.role ?? "img"}
      aria-label={html["aria-labelledby"] ? html["aria-label"] : label}
      viewBox={`0 0 ${width} ${height}`}
      width={(size * width) / 100}
      height={(size * height) / 100}
      style={{
        maxWidth: "100%",
        height: "auto",
        overflow: "visible",
        ...html.style,
      }}
    >
      <g
        style={{
          filter: shadow
            ? `drop-shadow(${shadow} ${drawing.shadowColor ?? "#28292370"})`
            : undefined,
        }}
        aria-hidden="true"
      >
        {lines.map((line, row) => (
          <g key={row} transform={`translate(0 ${row * lineStep})`}>
            {line.map(({ character, definition, advance, x }, index) => (
              <g key={index} transform={`translate(${x} 0)`}>
                {definition ? (
                  <PaintedArtwork bounds={[advance, 100]}>
                    {!definition.closed &&
                    definition.paths.length > 0 &&
                    variant === "filled" ? (
                      <FilledStrokes
                        definition={definition}
                        options={options}
                        fillWidth={Math.max(0.1, fillWidth)}
                      />
                    ) : (
                      definition.paths.map((d, pathIndex) => {
                        const seed =
                          options.seed === 0
                            ? 0
                            : ((options.seed ?? 1) + pathIndex) % 2147483646 ||
                              1;
                        const drawable = pen.path(d, {
                          ...options,
                          seed,
                          fill: definition.closed ? options.fill : undefined,
                        });
                        return (
                          <g key={pathIndex}>
                            {pen.toPaths(drawable).map((path, i) => {
                              const set = drawable.sets[i];
                              const dash =
                                set.type === "path"
                                  ? options.strokeLineDash
                                  : set.type === "fillSketch"
                                    ? options.fillLineDash
                                    : undefined;
                              return (
                                <path
                                  key={i}
                                  {...path}
                                  d={pen.opsToPath(
                                    set,
                                    options.fixedDecimalPlaceDigits,
                                  )}
                                  strokeDasharray={dash?.join(" ")}
                                  strokeDashoffset={
                                    set.type === "path"
                                      ? options.strokeLineDashOffset
                                      : options.fillLineDashOffset
                                  }
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              );
                            })}
                          </g>
                        );
                      })
                    )}
                  </PaintedArtwork>
                ) : (
                  <text
                    x={advance / 2}
                    y={80}
                    textAnchor="middle"
                    fontSize={72}
                    fill={options.stroke === "none" ? "none" : options.stroke}
                  >
                    {character}
                  </text>
                )}
              </g>
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}
import { PaintedArtwork } from "../internal/PaintedArtwork";
