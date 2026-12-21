import rough from "roughjs";
import { glyphs } from "../icons/glyphs";
import type { OrderedMarkerVariant } from "../components/List";

const pen = rough.generator();

function stroke(d: string, seed: number, strokeWidth = 5) {
  const drawing = pen.path(d, {
    seed,
    roughness: 2.6,
    bowing: 2,
    strokeWidth,
    fixedDecimalPlaceDigits: 1,
  });
  return pen
    .toPaths(drawing)
    .map(
      (path) =>
        `<path d="${path.d}" fill="none" stroke="black" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`,
    )
    .join("");
}

function icon(paths: string, width: number) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="100" viewBox="0 0 ${width} 100">${paths}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const dot = pen.ellipse(32, 52, 31, 29, {
  seed: 15,
  roughness: 2.6,
  strokeWidth: 5,
  fill: "black",
  fillStyle: "hachure",
  hachureGap: 7,
});

const dotIcon = icon(
  pen
    .toPaths(dot)
    .map(
      (path) =>
        `<path d="${path.d}" fill="${path.fill}" stroke="${path.stroke}" stroke-width="${path.strokeWidth}" stroke-linecap="round"/>`,
    )
    .join(""),
  64,
);

export const bulletIcons = {
  dot: dotIcon,
  timeline: dotIcon,
  start: icon(stroke("M32 29 L32 73 M12 39 L52 63 M12 63 L52 39", 35), 64),
  plus: icon(stroke("M32 29 L32 73 M10 51 L54 51", 36), 64),
  ring: icon(stroke("M33 29 C63 30 61 76 31 74 C3 71 5 29 33 29 Z", 31), 64),
  diamond: icon(stroke("M32 26 L57 51 L33 77 L7 52 Z", 42), 64),
  dash: icon(stroke("M9 55 L54 48", 56), 64),
};

const khmerDigits = "០១២៣៤៥៦៧៨៩";
const khmerPaths = [
  "M22 29 H42 Q53 29 53 41 V69 Q53 80 42 80 H22 Q11 80 11 69 V41 Q11 29 22 29 Z",
  "M11 72 Q16 80 26 80 H42 Q54 80 54 69 V41 Q54 29 42 29 H24 Q11 29 11 41 V55 Q11 62 17 60 Q25 57 22 49 Q18 43 17 51",
  "M8 14 Q14 14 14 23 V73 Q14 83 23 79 Q38 72 52 79 Q58 82 58 75 V32 L51 28 L39 34 L28 28 V55 Q28 64 34 59 Q39 55 35 51",
  "M10 72 Q8 82 16 79 Q24 76 20 68 Q16 63 15 68 M10 75 V41 Q10 29 23 29 H30 Q43 29 43 41 V80 M43 41 Q43 29 55 29 H61 Q72 29 72 41 V80",
  "M55 11 Q60 23 44 27 L23 33 Q11 36 11 49 V68 Q11 80 23 80 H58 Q38 71 39 57 Q40 43 51 46 Q59 49 57 59 Q52 66 50 58",
  "M14 35 Q10 22 18 20 Q25 17 28 27 L30 34 M55 10 Q59 24 49 27 L25 34 Q12 37 12 49 V68 Q12 80 24 80 H58 Q37 71 39 56 Q41 43 51 46 Q59 49 57 59 Q52 66 50 58",
  "M9 12 Q18 10 15 26 L12 37 Q18 29 30 29 H43 Q57 29 57 42 V68 Q57 80 44 80 H27 Q13 80 13 68 V56 Q13 47 20 50 Q28 53 24 62 Q19 66 18 58",
  "M10 74 Q12 84 18 76 Q23 70 19 64 Q15 59 15 65 M10 75 V34 L17 29 L29 34 L41 28 L48 32 V73 Q48 81 56 80 Q63 80 63 72 V22 Q63 12 57 12",
  "M59 12 Q52 11 52 21 V38 Q46 29 36 29 H24 Q11 29 11 42 V69 Q11 84 22 78 L36 72 L47 78 Q54 83 54 72 V61 Q54 49 47 51 Q40 54 43 61 Q48 66 49 59",
  "M60 11 Q54 11 54 23 V38 Q48 29 39 29 H26 Q12 29 12 39 Q12 48 24 48 H49 M24 48 Q12 48 12 60 V67 Q12 80 26 80 H44 Q55 80 55 70 Q55 59 48 59 Q41 59 43 68 Q46 74 49 67",
];

const romanNumerals = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
] as const;

export function formatOrdinal(ordinal: number, variant?: OrderedMarkerVariant) {
  if (variant === "k") {
    return String(ordinal).replace(
      /\d/g,
      (digit) => khmerDigits[Number(digit)],
    );
  }
  if ((variant === "I" || variant === "i") && ordinal > 0 && ordinal <= 3999) {
    let remaining = ordinal;
    const roman = romanNumerals
      .map(([value, glyph]) => {
        const count = Math.floor(remaining / value);
        remaining %= value;
        return glyph.repeat(count);
      })
      .join("");
    return variant === "i" ? roman.toLowerCase() : roman;
  }
  return String(ordinal);
}

const numberStrokes = Object.fromEntries(
  Array.from(`0123456789IVXLCDMivxlcdm.-${khmerDigits}`, (character) => {
    const khmerIndex = khmerDigits.indexOf(character);
    const width =
      character === "." ? 34 : khmerIndex < 0 ? 60 : khmerIndex === 3 ? 80 : 70;
    const path =
      character === "."
        ? "M12 78 L15 80"
        : (khmerPaths[khmerIndex] ?? glyphs[character]!.paths[0]);
    return [character, { width, paths: stroke(path, character.charCodeAt(0)) }];
  }),
);

export function numberIcon(label: string) {
  let width = 0;
  const paths = Array.from(label, (character) => {
    const glyph = numberStrokes[character];
    const segment = `<g transform="translate(${width} 0)">${glyph.paths}</g>`;
    width += glyph.width;
    return segment;
  }).join("");
  return icon(paths, width);
}
