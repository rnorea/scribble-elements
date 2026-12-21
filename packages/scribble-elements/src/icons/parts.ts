import type { GlyphDefinition } from "./glyphs";

type IconPart = GlyphDefinition & {
  id: string;
  origin?: string;
  activeTransform?: string;
  activeOpacity?: number;
  restOpacity?: number;
  solidBlack?: boolean;
  faceDetail?: "eye" | "mouth";
  strokeScale?: number;
};

export function part(
  id: string,
  d: string,
  settings: Partial<
    Pick<
      IconPart,
      | "closed"
      | "origin"
      | "activeTransform"
      | "activeOpacity"
      | "restOpacity"
      | "solidBlack"
      | "faceDetail"
      | "strokeScale"
    >
  > = {},
): IconPart {
  return { id, advance: 24, paths: [d], ...settings };
}

export const dot = (x: number, y: number) =>
  "M " +
  (x - 1.25) +
  " " +
  y +
  " a 1.25 1.25 0 1 0 2.5 0 a 1.25 1.25 0 1 0 -2.5 0 Z";
