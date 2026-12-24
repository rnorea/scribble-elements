import { drawingStyles, type DrawingStyle } from "scribble-elements";

// Website examples use explicit colors so copied JSX reproduces the preview.
const palettes = {
  none: { background: "#fffdf6", stroke: "#22283c", fill: "#ffda64" },
  pencil: { background: "#faf8f2", stroke: "#42454b", fill: "#91969d" },
  chalk: { background: "#162832", stroke: "#fffdf1", fill: "#307474" },
  marker: {
    background: "#f2f7ff",
    stroke: drawingStyles.marker.roughOptions.stroke,
    fill: drawingStyles.marker.roughOptions.fill,
  },
  crayon: { background: "#fff7e9", stroke: "#252044", fill: "#ffa642" },
  pen: { background: "#f5f9ff", stroke: "#173880", fill: "#5488dc" },
  vector: { background: "#f6f5ff", stroke: "#42229c", fill: "#c7baff" },
  oilpaint: { background: "#fff7ef", stroke: "#69253b", fill: "#ffdfb8" },
  watercolor: { background: "#f7fcff", stroke: "#246287", fill: "#99d9f3" },
} satisfies Record<
  DrawingStyle,
  { background: string; stroke: string; fill: string }
>;

export function drawingPalette(name: DrawingStyle) {
  const { background, stroke, fill } = palettes[name];
  return {
    label: name === "none" ? "Custom" : drawingStyles[name].label,
    background,
    sample: { stroke, fill },
  };
}
