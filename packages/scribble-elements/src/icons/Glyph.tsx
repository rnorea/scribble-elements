import { GlyphRun, type BaseProps } from "./GlyphRun";

export type GlyphProps = BaseProps & { character?: string };

export function Glyph({ character = "", ...props }: GlyphProps) {
  return (
    <GlyphRun
      {...props}
      component="Glyph"
      text={Array.from(character)[0] ?? ""}
    />
  );
}
