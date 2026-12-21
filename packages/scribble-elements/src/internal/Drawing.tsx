import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import rough from "roughjs";
import type { Options } from "roughjs/bin/core";
import type { Elevation, Shape } from "../theme/theme";
import { PaintedArtwork, PaintedPath } from "./PaintedArtwork";
import {
  containerEdgePath,
  type ContainerEdgePreset,
  type ContainerEdges,
} from "./containerEdges";

const generator = rough.generator();
const shadows = ["", "1px 2px 1px", "2px 4px 2px", "3px 6px 4px"];
const useDrawingLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function frame(
  shape: Shape,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number | undefined,
  options: Options,
) {
  const right = x + width;
  const bottom = y + height;
  const limit = Math.min(width, height) / 2;
  if (shape === "circle")
    return generator.circle(x + width / 2, y + height / 2, limit * 2, options);
  if (shape === "square")
    return generator.rectangle(
      x + width / 2 - limit,
      y + height / 2 - limit,
      limit * 2,
      limit * 2,
      options,
    );
  if (shape === "ellipse")
    return generator.ellipse(
      x + width / 2,
      y + height / 2,
      width,
      height,
      options,
    );
  if (shape === "rectangle")
    return generator.rectangle(x, y, width, height, options);

  const corner =
    shape === "pill" ? limit : Math.min(limit, Math.max(0, radius ?? 8));
  if (!corner) return generator.rectangle(x, y, width, height, options);
  if (shape === "chamfered") {
    return generator.polygon(
      [
        [x + corner, y],
        [right - corner, y],
        [right, y + corner],
        [right, bottom - corner],
        [right - corner, bottom],
        [x + corner, bottom],
        [x, bottom - corner],
        [x, y + corner],
      ],
      options,
    );
  }
  const arc = "A " + corner + " " + corner + " 0 0 1 ";
  return generator.path(
    [
      `M ${x + corner} ${y} H ${right - corner}`,
      arc + right + " " + (y + corner),
      `V ${bottom - corner}`,
      arc + (right - corner) + " " + bottom,
      `H ${x + corner}`,
      arc + x + " " + (bottom - corner),
      `V ${y + corner}`,
      arc + (x + corner) + " " + y,
      "Z",
    ].join(" "),
    options,
  );
}

export function Drawing({
  options,
  mark,
  line,
  shape = "rectangle",
  borderRadius,
  elevation = 0,
  shadowColor,
  edges,
}: {
  options: Options;
  mark?: "check" | "mixed" | "previous" | "next";
  line?: "horizontal" | "vertical";
  shape?: Shape;
  borderRadius?: number;
  elevation?: Elevation;
  shadowColor?: string;
  edges?: ContainerEdgePreset | ContainerEdges;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const [[width, height], setSize] = useState([0, 0]);
  useDrawingLayoutEffect(() => {
    const element = svg.current!;
    const measure = () => {
      // SVG paths use layout dimensions before CSS transforms.
      const { clientWidth: w, clientHeight: h } = element;
      setSize((old) => (old[0] === w && old[1] === h ? old : [w, h]));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const signature = JSON.stringify(options);
  const edgeSignature = edges === undefined ? undefined : JSON.stringify(edges);
  const paths = useMemo(() => {
    if (!width || !height) return [];
    const opts: Options = JSON.parse(signature);
    const inset = Math.min(
      Math.max(2, (opts.strokeWidth ?? 1) / 2 + 1),
      width / 4,
      height / 4,
    );
    const frameWidth = width - inset * 2;
    const frameHeight = height - inset * 2;
    const edgePath =
      edgeSignature &&
      containerEdgePath(
        shape,
        inset,
        inset,
        frameWidth,
        frameHeight,
        borderRadius,
        JSON.parse(edgeSignature),
        opts.seed ?? 0,
      );
    const arrow = mark === "previous" || mark === "next";
    const arrowTip = mark === "previous" ? 0.36 : 0.64;
    const drawable = line
      ? line === "horizontal"
        ? generator.line(inset, height / 2, width - inset, height / 2, opts)
        : generator.line(width / 2, inset, width / 2, height - inset, opts)
      : arrow
        ? generator.linearPath(
            [
              [(1 - arrowTip) * width, 0.27 * height],
              [arrowTip * width, 0.5 * height],
              [(1 - arrowTip) * width, 0.73 * height],
            ],
            opts,
          )
        : mark
          ? generator.linearPath(
              mark === "mixed"
                ? [
                    [width * 0.22, height * 0.5],
                    [width * 0.78, height * 0.5],
                  ]
                : [
                    [width * 0.2, height * 0.53],
                    [width * 0.43, height * 0.72],
                    [width * 0.8, height * 0.26],
                  ],
              { ...opts, fill: undefined },
            )
          : edgePath
            ? generator.path(edgePath, { preserveVertices: true, ...opts })
            : frame(
                shape,
                inset,
                inset,
                frameWidth,
                frameHeight,
                borderRadius,
                opts,
              );
    return generator.toPaths(drawable).map((path, index) => {
      const set = drawable.sets[index];
      const type = set.type;
      return {
        ...path,
        "data-drawing-part": type,
        d:
          opts.fixedDecimalPlaceDigits === undefined
            ? path.d
            : generator.opsToPath(set, opts.fixedDecimalPlaceDigits),
        strokeDasharray:
          type === "path"
            ? opts.strokeLineDash?.join(" ")
            : type === "fillSketch"
              ? opts.fillLineDash?.join(" ")
              : undefined,
        strokeDashoffset:
          type === "path"
            ? opts.strokeLineDashOffset
            : type === "fillSketch"
              ? opts.fillLineDashOffset
              : undefined,
      };
    });
  }, [
    width,
    height,
    signature,
    mark,
    line,
    shape,
    borderRadius,
    edgeSignature,
  ]);
  const filter = elevation
    ? `drop-shadow(${shadows[elevation]} ${shadowColor ?? "var(--scribble-shadow-color, #28292370)"})`
    : undefined;
  return (
    <svg
      ref={svg}
      className="sc-drawing"
      data-ready={Boolean(paths.length)}
      aria-hidden="true"
      focusable="false"
      style={{ filter }}
    >
      <PaintedArtwork bounds={[width, height]}>
        {paths.map((path, i) => (
          <PaintedPath
            key={i}
            {...path}
            paintFill={path["data-drawing-part"] !== "path"}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
      </PaintedArtwork>
    </svg>
  );
}
