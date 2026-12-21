import { presetNames } from "./presetNames";
import { type Options } from "roughjs/bin/core";

export type FillPreset = keyof typeof fillPresets;
export const fillPresets = {
  none: { fillStyle: "outline" },
  hachure: { fillStyle: "hachure", hachureAngle: 40, hachureGap: 5 },
  hachureDense: { fillStyle: "hachure", hachureAngle: 40, hachureGap: 1.5 },
  hachureBold: {
    fillStyle: "hachure",
    hachureGap: 5,
    fillWeight: 3,
    hachureAngle: 40,
  },
  hachureHeavy: {
    fillStyle: "hachure",
    hachureGap: 11,
    hachureAngle: 40,
    fillWeight: 8,
  },
  bamboo: {
    fillStyle: "hachure",
    hachureAngle: 0,
    hachureGap: 4,
    fillWeight: 1,
  },
  bambooDense: {
    fillStyle: "hachure",
    hachureAngle: 0,
    hachureGap: 2.5,
    fillWeight: 2,
  },
  bambooHeavy: {
    fillStyle: "hachure",
    hachureAngle: 0,
    hachureGap: 14,
    fillWeight: 12,
  },
  lineDash: {
    fillStyle: "dashed",
    hachureGap: 8,
    dashGap: 2,
    hachureAngle: 90,
    dashOffset: 8,
    fillWeight: 1,
  },
  lineDot: {
    fillStyle: "dashed",
    hachureGap: 8,
    dashGap: 1,
    hachureAngle: 90,
    dashOffset: 1,
    fillWeight: 1,
  },
  crossHatch: { fillStyle: "cross-hatch", hachureAngle: -45, hachureGap: 6 },
  crossHatchDense: {
    fillStyle: "cross-hatch",
    hachureAngle: -45,
    hachureGap: 2.5,
  },
  grid: { fillStyle: "cross-hatch", hachureAngle: 0, hachureGap: 6 },
  gridDense: { fillStyle: "cross-hatch", hachureAngle: 0, hachureGap: 2.5 },
  zigzag: { fillStyle: "zigzag", hachureGap: 6 },
  zigzagDense: { fillStyle: "zigzag", hachureGap: 2.5 },
  zigzagHeavy: { fillStyle: "zigzag", hachureGap: 18, fillWeight: 10 },
  zigzagM: {
    fillWeight: 10,
    hachureAngle: 5,
    fillStyle: "zigzag",
    hachureGap: 18,
  },
  zigzagW: {
    fillWeight: 10,
    hachureAngle: 185,
    fillStyle: "zigzag",
    hachureGap: 18,
  },
  dots: { fillStyle: "dots", hachureGap: 7, fillWeight: 2.25 },
  dotsDense: { fillStyle: "dots", hachureGap: 3, fillWeight: 0.75 },
  dashed: {
    fillStyle: "dashed",
    hachureAngle: -45,
    hachureGap: 5,
    fillWeight: 1.5,
  },
  dashedLong: {
    fillStyle: "dashed",
    hachureAngle: -45,
    hachureGap: 4,
    dashOffset: 12,
    fillWeight: 1.5,
  },
  dashedY: {
    fillStyle: "dashed",
    hachureGap: 3,
    hachureAngle: 0,
    dashOffset: 6,
    fillWeight: 1.5,
  },
  dashedX: {
    fillStyle: "dashed",
    hachureGap: 4,
    hachureAngle: 90,
    dashOffset: 8,
    fillWeight: 1.5,
  },
  solid: { fillStyle: "solid" },
  scale: {
    fillStyle: "zigzag-line",
    fillWeight: 1.5,
    hachureGap: 3,
    hachureAngle: 25,
  },
  scaleHeavy: {
    fillStyle: "zigzag-line",
    fillWeight: 3,
    hachureGap: 4,
    hachureAngle: 25,
  },

  // fillStarburst: { fillStyle: 'star-burst', hachureGap: 5 }
} satisfies Record<string, Options>;

export const fillPatterns = presetNames(fillPresets);
