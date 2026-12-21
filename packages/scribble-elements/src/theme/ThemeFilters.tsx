import type { ReactElement } from "react";
import type { DrawingStyle } from "./drawingStyles";

export const themeFilters: Partial<
  Record<DrawingStyle, (id: string) => ReactElement>
> = {
  chalk: (id) => (
    <filter id={id} x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.55"
        numOctaves="4"
        seed="29"
        result="chalkNoise"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="chalkNoise"
        scale="1.8"
        xChannelSelector="R"
        yChannelSelector="G"
        result="chalkStroke"
      />
      <feColorMatrix
        in="chalkNoise"
        type="matrix"
        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.95 0.41"
        result="chalkMask"
      />
      <feComposite in="chalkStroke" in2="chalkMask" operator="in" />
    </filter>
  ),
  crayon: (id) => (
    <filter id={id} x="-12%" y="-12%" width="124%" height="124%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.72"
        numOctaves="3"
        seed="11"
        result="noise"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="noise"
        scale="1.4"
        xChannelSelector="R"
        yChannelSelector="G"
        result="displaced"
      />
      <feColorMatrix
        in="noise"
        type="matrix"
        values="0 0 0 0 0.22  0 0 0 0 0.24  0 0 0 0 0.28  0 0 0 0.08 0"
        result="grainTint"
      />
      <feComposite
        in="grainTint"
        in2="displaced"
        operator="atop"
        result="grainedCrayon"
      />
      <feColorMatrix
        in="noise"
        type="matrix"
        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.8 0.49"
        result="waxGrainMask"
      />
      <feComposite in="grainedCrayon" in2="waxGrainMask" operator="in" />
    </filter>
  ),
  oilpaint: (id) => (
    <filter
      id={id}
      x="-12%"
      y="-12%"
      width="124%"
      height="124%"
      colorInterpolationFilters="sRGB"
    >
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.06 0.28"
        numOctaves="3"
        seed="19"
        result="bristleStreaks"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="bristleStreaks"
        scale="1.8"
        xChannelSelector="R"
        yChannelSelector="G"
        result="featheredPaint"
      />
      <feDiffuseLighting
        in="bristleStreaks"
        surfaceScale="0.55"
        diffuseConstant="0.92"
        lightingColor="#f3e8d2"
        result="rawDiffuse"
      >
        <feDistantLight azimuth="220" elevation="54" />
      </feDiffuseLighting>
      <feComposite
        in="rawDiffuse"
        in2="featheredPaint"
        operator="in"
        result="maskedDiffuse"
      />
      <feBlend
        in="featheredPaint"
        in2="maskedDiffuse"
        mode="multiply"
        result="sculptedPaint"
      />
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.65"
        numOctaves="2"
        seed="9"
        result="canvasTooth"
      />
      <feColorMatrix
        in="canvasTooth"
        type="matrix"
        values="0.08 0 0 0 0.80  0 0.08 0 0 0.79  0 0 0.08 0 0.81  0 0 0 0 1"
        result="rawCanvasWeave"
      />
      <feComposite
        in="rawCanvasWeave"
        in2="featheredPaint"
        operator="in"
        result="maskedCanvasWeave"
      />
      <feBlend
        in="sculptedPaint"
        in2="maskedCanvasWeave"
        mode="multiply"
        result="texturedOil"
      />
      <feComposite in="texturedOil" in2="featheredPaint" operator="in" />
    </filter>
  ),
  watercolor: (id) => (
    <filter id={id} x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.028"
        numOctaves="2"
        seed="8"
        result="waterWarp"
      />
      <feDisplacementMap
        in="SourceGraphic"
        in2="waterWarp"
        scale="6"
        xChannelSelector="R"
        yChannelSelector="G"
        result="displacedWash"
      />
      {/* Warp only the pooled pigment. Keep the original path sharp for the wash and fine strokes. */}
      <feGaussianBlur in="displacedWash" stdDeviation="0.7" result="rimShape" />
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.45"
        numOctaves="3"
        seed="21"
        result="granulationNoise"
      />
      <feColorMatrix
        in="granulationNoise"
        type="matrix"
        values="0.3 0 0 0 0.72  0 0.3 0 0 0.72  0 0 0.3 0 0.72  0 0 0 0 1"
        result="granulationLight"
      />
      <feBlend
        in="SourceGraphic"
        in2="granulationLight"
        mode="multiply"
        result="granulatedBase"
      />
      <feComposite
        in="granulatedBase"
        in2="SourceGraphic"
        operator="in"
        result="granulatedWash"
      />
      <feGaussianBlur in="rimShape" stdDeviation="1.6" result="softInterior" />
      <feComponentTransfer in="softInterior" result="erodedInterior">
        <feFuncA type="linear" slope="3" intercept="-2" />
      </feComponentTransfer>
      <feComposite
        in="rimShape"
        in2="erodedInterior"
        operator="out"
        result="edgeBand"
      />
      <feColorMatrix
        in="edgeBand"
        type="matrix"
        values="0.62 0 0 0 0  0 0.62 0 0 0  0 0 0.62 0 0  0 0 0 0.85 0"
        result="darkPigmentRim"
      />
      <feComposite in="darkPigmentRim" in2="granulatedWash" operator="atop" />
    </filter>
  ),
};
