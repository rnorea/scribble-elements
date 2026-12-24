import { useState } from "react";
import { SketchProvider, type DrawingStyle } from "scribble-elements";
import { Icon } from "../components/Icon";
import { drawingPalette } from "./drawingPalette";

const demos = import.meta.glob<React.ComponentType>(
  "../../../../packages/scribble-elements/guides/*.md",
  { query: "?demo", import: "Example", eager: true },
);
export function LiveExample({
  name,
  source,
}: {
  name: string;
  source: string;
}) {
  const Example =
    demos["../../../../packages/scribble-elements/guides/" + name + ".md"];
  const [theme, change] = useState<DrawingStyle>("none");
  const [revision, reset] = useState(0);
  const [status, setStatus] = useState("Copy JSX");
  const { background, sample } = drawingPalette(theme);
  async function copy() {
    try {
      await navigator.clipboard.writeText(source);
      setStatus("Copied");
    } catch {
      setStatus("Copy unavailable");
    }
    setTimeout(() => setStatus("Copy JSX"), 1800);
  }
  return (
    <section className="live-example" id="preview" aria-label="Live example">
      <div className="demo-bar">
        <strong>
          <span />
          Live preview
        </strong>
        <select
          value={theme}
          aria-label="Preview theme"
          onChange={(e) => change(e.target.value as DrawingStyle)}
        >
          {(["none", "pencil", "marker", "crayon", "watercolor"] as const).map(
            (t) => (
              <option key={t} value={t}>
                {t === "none" ? "Default" : drawingPalette(t).label}
              </option>
            ),
          )}
        </select>
        <button
          title="Reset preview"
          aria-label="Reset preview"
          onClick={() => {
            reset(revision + 1);
            change("none");
          }}
        >
          <Icon name="reset" />
        </button>
      </div>
      <div
        className="demo-surface"
        data-theme={theme}
        style={
          {
            "--paper": theme === "none" ? "#f6f1ff" : background,
            "--scribble-ink": sample.stroke,
          } as React.CSSProperties
        }
      >
        <div key={revision} className="demo-content" data-kind={name}>
          <SketchProvider theme={theme}>
            <Example />
          </SketchProvider>
        </div>
      </div>
      <div className="demo-bar">
        <span>Example.tsx</span>
        <button onClick={copy}>
          <Icon name="copy" size={15} />
          {status}
        </button>
      </div>
    </section>
  );
}
