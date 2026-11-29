export const colors = {
  citron: "#d8ef89",
  lilac: "#c9b8ed",
  peach: "#ffba98",
  sky: "#a9cfe9",
  rose: "#f4acba",
  ink: "#282923",
  paper: "#fffef8"
} as const;

export type ColorName = keyof typeof colors;
export type SketchColor = ColorName | (string & Record<never, never>);

export function resolveColor(value: SketchColor | undefined): string | undefined {
  if (value !== undefined && Object.hasOwn(colors, value)) return colors[value as ColorName];
  return value;
}
