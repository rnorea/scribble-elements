import { useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import {
  drawingStyles,
  fillPresets,
  strokePresets,
  type DrawingStyle,
  type FillPreset,
  type Shape,
  type StrokePreset,
} from "scribble-elements";
import { drawingPalette } from "../drawingPalette";
import { Icon } from "../../components/Icon";
import type { Kind } from "../catalog";
import {
  ColorControl,
  fillColors,
  strokeColors,
  TextColorControls,
} from "./ColorControl";
import { ComponentControls } from "./ComponentControls";
import { NumberControl, StylePicker } from "./controls";
import {
  chartKinds,
  getDefaultFillWeight,
  glyphKinds,
  hasInteractiveStates,
  isListKind,
  type Settings,
  type UpdateSetting,
} from "./settings";

const shapes: Record<Shape, string> = {
  rectangle: "Rectangle",
  rounded: "Rounded",
  pill: "Pill",
  ellipse: "Ellipse",
  chamfered: "Chamfered",
  circle: "Circle",
  square: "Square",
};
const fillStyles = [
  "solid",
  "hachure",
  "cross-hatch",
  "dots",
  "zigzag",
  "dashed",
  "zigzag-line",
  "outline",
];
const sizes = [
  ["sm", "Small"],
  ["md", "Medium"],
  ["lg", "Large"],
] as const;
const elevations = [
  [1, "Low"],
  [2, "Medium"],
  [3, "High"],
] as const;

export function Inspector({
  kind,
  settings: s,
  update,
  theme,
  onThemeChange,
  reset,
  edited,
  restoreProps,
}: {
  kind: Kind;
  settings: Settings;
  update: UpdateSetting;
  theme: DrawingStyle;
  onThemeChange: (theme: DrawingStyle) => void;
  reset: () => void;
  edited: boolean;
  restoreProps: () => void;
}) {
  const { search } = useLocation();
  const panel = useRef<HTMLDivElement>(null);
  const [missing, setMissing] = useState(false);
  function findSetting(value: string) {
    const term = value.trim().toLowerCase().replaceAll(" ", "");
    const rows = panel.current?.querySelectorAll<HTMLElement>(
      ".controls > :not(h3)",
    );
    let first: HTMLElement | undefined;
    rows?.forEach((row) => {
      const label =
        row.querySelector("label,span")?.textContent || row.textContent || "";
      const match = label.toLowerCase().replace(/\s/g, "").includes(term);
      row.hidden = !match;
      if (match && !first) first = row;
    });
    panel.current
      ?.querySelectorAll<HTMLElement>(".controls")
      .forEach((section) => {
        section.hidden =
          !!term && !section.querySelector(":scope > :not(h3,[hidden])");
        if (term && !section.hidden)
          section.closest("details")?.setAttribute("open", "");
      });
    setMissing(!!term && !first);
  }
  const {
    hachureGap,
    strokePreset,
    fillPreset,
    previewInteractiveStates,
    glyphVariant,
  } = s;
  const defaultFillWeight = getDefaultFillWeight(kind, s, theme);
  const listDemo = isListKind(kind);
  const glyphControls = glyphKinds.has(kind) || kind === "SketchIcon";
  const textControls = kind !== "Divider" &&
    kind !== "Image" &&
    !glyphControls && (
      <TextColorControls
        settings={s}
        canMatchStroke={!listDemo && strokePreset !== "none"}
        onChange={(value) => update("textColor", value)}
        onMatchStroke={(value) => update("textUsesStroke", value)}
      />
    );
  const canFill =
    kind !== "Divider" &&
    kind !== "Image" &&
    (!glyphControls || glyphVariant === "filled");
  return (
    <aside
      className="inspector"
      id="component-props"
      tabIndex={-1}
      aria-labelledby="props-heading"
    >
      <div className="section-head">
        <h2 id="props-heading">
          <Icon name="sliders" size={18} />
          Component props
        </h2>
        <button className="tool-button reset-button" onClick={reset}>
          <Icon name="reset" />
          Reset
        </button>
      </div>
      <Link className="text-btn props-back" to={{ search, hash: "#main" }}>
        Back to workspace
      </Link>
      {edited && (
        <div className="code-mode">
          <p>The preview is using edited JSX.</p>
          <button className="text-btn" onClick={restoreProps}>
            Use component props
          </button>
        </div>
      )}
      {!edited && (
        <input
          className="prop-filter"
          type="search"
          placeholder="Filter properties"
          aria-label="Filter properties"
          onChange={(e) => findSetting(e.target.value)}
        />
      )}
      {missing && !edited && <p role="status">No matching properties.</p>}
      <div className="inspector-body" ref={panel} hidden={Boolean(edited)}>
        <ComponentControls kind={kind} settings={s} update={update} />
        {listDemo && (
          <section className="controls" aria-labelledby="text-appearance">
            <h3 id="text-appearance">Text appearance</h3>
            {textControls}
          </section>
        )}
        {!listDemo && (
          <>
            <details open>
              <summary>Appearance</summary>
              <section className="controls shared-controls">
                <StylePicker
                  label="Drawing style"
                  value={theme}
                  choices={(Object.keys(drawingStyles) as DrawingStyle[]).map(
                    (value) => ({
                      value,
                      theme: value,
                      ...drawingPalette(value),
                    }),
                  )}
                  onChange={(value) => onThemeChange(value as DrawingStyle)}
                />
                <div
                  className="field-label"
                  role="group"
                  aria-label="Elevation"
                >
                  <span>Elevation</span>
                  <div className="prop-buttons">
                    {elevations.map(([level, label]) => (
                      <button
                        type="button"
                        key={level}
                        aria-pressed={s.elevation === level}
                        title={
                          s.elevation === level ? "Clear elevation" : undefined
                        }
                        onClick={() =>
                          update("elevation", s.elevation === level ? 0 : level)
                        }
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                {kind !== "Image" && !glyphControls && (
                  <div className="field-label" role="group" aria-label="Size">
                    <span>Size</span>
                    <div className="prop-buttons">
                      {sizes.map(([value, label]) => (
                        <button
                          type="button"
                          key={value}
                          aria-pressed={s.size === value}
                          onClick={() => update("size", value)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {kind !== "Divider" &&
                  kind !== "SketchIcon" &&
                  kind !== "TimeInput" &&
                  !chartKinds.has(kind) &&
                  !glyphKinds.has(kind) && (
                    <>
                      <label className="field-label">
                        Shape
                        <span className="select-wrap">
                          <select
                            value={s.shape}
                            onChange={(e) =>
                              update("shape", e.target.value as Shape)
                            }
                          >
                            {Object.entries(shapes)
                              .filter(
                                ([value]) =>
                                  kind !== "DateInput" ||
                                  value === "circle" ||
                                  value === "square",
                              )
                              .map(([value, label]) => (
                                <option key={value} value={value}>
                                  {label}
                                </option>
                              ))}
                          </select>
                          <Icon name="chevron-down" size={14} />
                        </span>
                      </label>
                      {(s.shape === "rounded" || s.shape === "chamfered") && (
                        <NumberControl
                          title="Corner size"
                          value={s.borderRadius}
                          max={32}
                          step={1}
                          unit=" px"
                          onChange={(v) => update("borderRadius", v)}
                        />
                      )}
                    </>
                  )}
                {hasInteractiveStates(kind) && (
                  <label className="ink-control">
                    Preview state styles
                    <input
                      type="checkbox"
                      checked={previewInteractiveStates}
                      onChange={(event) =>
                        update("previewInteractiveStates", event.target.checked)
                      }
                    />
                  </label>
                )}
              </section>
            </details>
            <details open>
              <summary>Strokes and color</summary>
              <section className="controls shared-controls">
                <NumberControl
                  title="Roughness"
                  value={s.roughness}
                  max={4}
                  onChange={(v) => update("roughness", v)}
                />
                <NumberControl
                  title="Bowing"
                  value={s.bowing}
                  max={5}
                  onChange={(v) => update("bowing", v)}
                />
                <StylePicker
                  label="Stroke preset"
                  value={strokePreset}
                  choices={[
                    {
                      value: "",
                      label: "Custom",
                      sample: {
                        fillStyle: "outline",
                        strokeWidth: s.strokeWidth,
                      },
                    },
                    {
                      value: "none",
                      label: "None",
                      sample: { fillStyle: "outline", stroke: "none" },
                    },
                    ...Object.keys(strokePresets).map((value) => ({
                      value,
                      label: value,
                      sample: {
                        fillStyle: "outline",
                        strokePreset: value as StrokePreset,
                      },
                    })),
                  ]}
                  onChange={(value) =>
                    update("strokePreset", value as Settings["strokePreset"])
                  }
                />
                {s.strokePreset !== "none" && (
                  <ColorControl
                    label="Stroke color"
                    choices={strokeColors}
                    value={s.ink}
                    onChange={(value) => update("ink", value)}
                  />
                )}
                {(!s.strokePreset ||
                  (glyphKinds.has(kind) && s.strokePreset !== "none")) && (
                  <NumberControl
                    title="Stroke width"
                    value={s.strokeWidth}
                    min={0.5}
                    max={5}
                    unit=" px"
                    onChange={(v) => update("strokeWidth", v)}
                  />
                )}
                {textControls}
                {canFill && (
                  <>
                    <ColorControl
                      label="Fill color"
                      choices={fillColors}
                      value={s.fill}
                      onChange={(value) => update("fill", value)}
                    />
                    <StylePicker
                      label="Fill preset"
                      value={fillPreset}
                      choices={[
                        {
                          value: "",
                          label: "Custom",
                          sample: {
                            stroke: "none",
                            fill: s.fill,
                            fillStyle: s.fillStyle,
                            fillWeight: s.fillWeight,
                            hachureGap,
                          },
                        },
                        ...Object.keys(fillPresets).map((value) => ({
                          value,
                          label: value,
                          sample: {
                            stroke: "none",
                            fill: s.fill,
                            fillPreset: value as FillPreset,
                            fillWeight: s.fillWeight,
                          },
                        })),
                      ]}
                      onChange={(value) =>
                        update("fillPreset", value as Settings["fillPreset"])
                      }
                    />
                    {!fillPreset && (
                      <StylePicker
                        label="Fill style"
                        value={s.fillStyle}
                        choices={fillStyles.map((value) => ({
                          value,
                          label: value[0].toUpperCase() + value.slice(1),
                          sample: {
                            fill: s.fill,
                            fillStyle: value,
                            fillWeight: s.fillWeight,
                            hachureGap,
                          },
                        }))}
                        onChange={(value) => update("fillStyle", value)}
                      />
                    )}
                    {!s.fillPreset && (
                      <NumberControl
                        title="Hatch spacing"
                        value={s.hachureGap}
                        min={1}
                        max={20}
                        step={1}
                        unit=" px"
                        onChange={(v) => update("hachureGap", v)}
                      />
                    )}
                    <NumberControl
                      title="Fill weight"
                      value={s.fillWeight ?? defaultFillWeight}
                      max={16}
                      step={0.05}
                      unit="px"
                      onChange={(value) => update("fillWeight", value)}
                    />
                    {s.fillWeight !== undefined && (
                      <button
                        className="text-btn prop-reset"
                        type="button"
                        onClick={() => update("fillWeight", undefined)}
                      >
                        Use automatic fill weight
                      </button>
                    )}
                  </>
                )}
              </section>
            </details>
          </>
        )}
      </div>
    </aside>
  );
}
