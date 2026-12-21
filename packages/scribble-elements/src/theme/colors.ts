export const colors = {
  blush: "#ffd6e2",
  rose: "#f4acba",
  raspberry: "#ce4268",
  coral: "#ff927e",
  clay: "#bc7257",
  peach: "#ffba98",
  apricot: "#ffd5ae",
  sand: "#ecdcc4",
  butter: "#fff1a8",
  sunflower: "#ffda59",
  citron: "#d8ef89",
  sage: "#abc5a0",
  mint: "#a6ecc6",
  pine: "#31634c",
  teal: "#158078",
  lagoon: "#67d5dc",
  sky: "#a9cfe9",
  denim: "#42678f",
  cobalt: "#3455d9",
  violet: "#8357cf",
  lilac: "#c9b8ed",
  lavender: "#e6dfff",
  paper: "#fffef8",
  mist: "#ededed",
  graphite: "#545454",
  ink: "#282923",
} as const;

export type ColorName = keyof typeof colors;
export type SketchColor = ColorName | (string & Record<never, never>);

export function resolveColor(
  value: SketchColor | undefined,
): string | undefined {
  if (value !== undefined && Object.hasOwn(colors, value))
    return colors[value as ColorName];
  return value;
}
