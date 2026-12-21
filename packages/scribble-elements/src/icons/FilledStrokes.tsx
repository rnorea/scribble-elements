import { memo, useId } from "react";
import rough from "roughjs";
import type { Options } from "roughjs/bin/core";
import type { GlyphDefinition } from "./glyphs";

const pen = rough.generator();

export const FilledStrokes = memo(function FilledStrokes({
  definition,
  options,
  fillWidth,
  height = 100,
  nonScalingStroke = false,
  viewportScale = 1,
}: {
  definition: GlyphDefinition;
  options: Options;
  fillWidth: number;
  height?: number;
  nonScalingStroke?: boolean;
  viewportScale?: number;
}) {
  const id = useId();
  const fillMask = id + "-fill";
  const paths = definition.paths.map((d) => {
    const drawable = pen.path(d, {
      ...options,
      fill: undefined,
      stroke: "#000",
      disableMultiStroke: true,
    });
    return drawable.sets
      .map((set) => pen.opsToPath(set, options.fixedDecimalPlaceDigits))
      .join(" ");
  });
  const innerWidth = nonScalingStroke ? fillWidth * viewportScale : fillWidth;
  const vectorEffect = nonScalingStroke ? "non-scaling-stroke" : undefined;
  const outerWidth = innerWidth + 2 * Math.max(0, options.strokeWidth ?? 1);
  const centerline = paths.join(" ");
  const fill = options.fill === "none" ? undefined : options.fill;
  const patterned = Boolean(fill && options.fillStyle !== "solid");
  const padding = Math.max(
    fillWidth,
    options.hachureGap ?? 0,
    options.fillWeight ?? 0,
  );
  const pattern = patterned
    ? pen.toPaths(
        pen.rectangle(
          -padding,
          -padding,
          definition.advance + padding * 2,
          height + padding * 2,
          { ...options, stroke: "none" },
        ),
      )
    : [];
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <mask
          id={id}
          maskUnits="userSpaceOnUse"
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <path
            d={centerline}
            stroke="white"
            strokeWidth={outerWidth}
            vectorEffect={vectorEffect}
          />
          <path
            d={centerline}
            stroke="black"
            strokeWidth={innerWidth}
            vectorEffect={vectorEffect}
          />
        </mask>
        {patterned && (
          <mask
            id={fillMask}
            maskUnits="userSpaceOnUse"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <path
              d={centerline}
              stroke="white"
              strokeWidth={innerWidth}
              vectorEffect={vectorEffect}
            />
          </mask>
        )}
      </defs>
      <path
        d={centerline}
        mask={`url(#${id})`}
        stroke={options.stroke}
        strokeWidth={outerWidth}
        vectorEffect={vectorEffect}
        strokeDasharray={options.strokeLineDash?.join(" ")}
        strokeDashoffset={options.strokeLineDashOffset}
      />
      {patterned ? (
        <g mask={`url(#${fillMask})`}>
          {pattern.map((path, index) => (
            <path
              key={index}
              {...path}
              strokeDasharray={options.fillLineDash?.join(" ")}
              strokeDashoffset={options.fillLineDashOffset}
            />
          ))}
        </g>
      ) : (
        fill && (
          <path
            d={centerline}
            stroke={fill}
            strokeWidth={innerWidth}
            vectorEffect={vectorEffect}
          />
        )
      )}
    </g>
  );
});
