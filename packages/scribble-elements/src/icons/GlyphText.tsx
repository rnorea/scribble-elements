import { GlyphRun, type BaseProps } from "./GlyphRun";

export type GlyphTextProps = Omit<BaseProps, "size"> & {
  text?: string;
  height?: number;
  letterSpacing?: number;
  lineHeight?: number;
};

export function GlyphText({ height, ...props }: GlyphTextProps) {
  return <GlyphRun {...props} size={height} component="GlyphText" />;
}
