import { presetNames } from "./presetNames";
import type { Options } from "roughjs/bin/core";

export type StrokePreset = keyof typeof strokePresets;
export const strokePresets = {
  line: { strokeWidth: 0.75 },
  spike: { strokeWidth: 5, strokeLineDash: [1, 5] },
  dash: { strokeWidth: 1.5, strokeLineDash: [8, 6], disableMultiStroke: true },
  dashShort: { strokeWidth: 1.5, strokeLineDash: [3, 3] },
  dashLong: { strokeWidth: 1.5, strokeLineDash: [20, 8] },
  dots: { strokeWidth: 2, strokeLineDash: [2, 5] },
  dotsLarge: { strokeWidth: 3.5, strokeLineDash: [3.5, 7] },
  dotsSmall: { strokeWidth: 1, strokeLineDash: [1, 2] },
  dashDot: { strokeWidth: 2.5, strokeLineDash: [12, 6, 2, 6] },
  dashDotDot: { strokeWidth: 2, strokeLineDash: [10, 5, 2, 5, 2, 5] },
  unEven: { strokeWidth: 2, strokeLineDash: [16, 4, 4, 4, 12, 4, 8, 4] },
} satisfies Record<string, Options>;

export const strokePatterns = presetNames(strokePresets);
