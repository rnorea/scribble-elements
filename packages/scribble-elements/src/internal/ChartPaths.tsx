import type { Drawable } from "roughjs/bin/core";
import { pen } from "./chart";
import { PaintedPath } from "./PaintedArtwork";

export function ChartPaths({ drawable }: { drawable: Drawable }) {
  return pen.toPaths(drawable).map((path, index) => {
    const set = drawable.sets[index];
    const opts = drawable.options;
    return (
      <PaintedPath
        key={index}
        {...path}
        paintFill={set.type !== "path"}
        d={pen.opsToPath(set, opts.fixedDecimalPlaceDigits)}
        strokeDasharray={(set.type === "path"
          ? opts.strokeLineDash
          : set.type === "fillSketch"
            ? opts.fillLineDash
            : undefined
        )?.join(" ")}
        strokeDashoffset={
          set.type === "path"
            ? opts.strokeLineDashOffset
            : set.type === "fillSketch"
              ? opts.fillLineDashOffset
              : undefined
        }
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  });
}
