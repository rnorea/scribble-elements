import { GlyphRun, type BaseProps } from "./GlyphRun";

export type GlyphTextProps = BaseProps & { text?: string; letterSpacing?: number; lineHeight?: number };

export function GlyphText(props: GlyphTextProps) {
  return <GlyphRun {...props} component="GlyphText" />;
}
