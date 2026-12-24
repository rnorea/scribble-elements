import {
  sketchIconNames,
  type ContainerEdgePreset,
  type GlyphVariant,
  type ListOrientation,
  type OrderedMarkerVariant,
  type PieLabelPosition,
  type SketchIconName,
  type TabStyleVariant,
  type UnorderedMarkerVariant,
} from "scribble-elements";
import { Icon } from "../../components/Icon";
import type { Kind } from "../catalog";
import { NumberControl } from "./controls";
import {
  containerSides,
  controlLabels,
  glyphKinds,
  isListKind,
  pieKinds,
  type Settings,
  type UpdateSetting,
} from "./settings";

const orderedMarkers = {
  period: "Decimal (1, 2)",
  I: "I",
  i: "i",
  k: "k",
} satisfies Record<OrderedMarkerVariant, string>;
const unorderedMarkers = {
  dot: "Dot",
  ring: "Ring",
  diamond: "Diamond",
  dash: "Dash",
  start: "Start (*)",
  plus: "Plus (+)",
  timeline: "Timeline",
} satisfies Record<UnorderedMarkerVariant, string>;
const tabStyles = {
  none: "None",
  underline: "Underline",
  frame: "Frame",
} satisfies Record<TabStyleVariant, string>;
const labelPositions = ["left", "right", "top", "bottom"] as const;

export function ComponentControls({
  kind,
  settings: s,
  update,
}: {
  kind: Kind;
  settings: Settings;
  update: UpdateSetting;
}) {
  const {
    listOrientation,
    tabOrientation,
    hideMarker,
    orderedMarker,
    unorderedMarker,
    progress,
    labelPosition,
    glyphText,
    glyphSize,
    glyphVariant,
    glyphFillWidth,
    iconName,
    iconAnimated,
    iconNonScalingStroke,
    containerEdges,
    edgeAmplitude,
    edgeSpacing,
    timePicker,
    hour12,
  } = s;
  const listDemo = isListKind(kind);
  const glyphControls = glyphKinds.has(kind) || kind === "SketchIcon";
  const hasComponentControls =
    listDemo ||
    Boolean(controlLabels[kind]) ||
    pieKinds.has(kind) ||
    glyphControls ||
    kind === "Tabs" ||
    kind === "Container" ||
    kind === "Progress";
  if (!hasComponentControls) return null;
  return (
    <section className="controls" aria-labelledby="specific-props">
      <h3 id="specific-props">Component-specific props</h3>
      {listDemo && (
        <>
          <label className="field-label">
            Marker style
            <span className="select-wrap">
              {kind === "UnorderedList" ? (
                <select
                  value={unorderedMarker}
                  onChange={(e) =>
                    update(
                      "unorderedMarker",
                      e.target.value as UnorderedMarkerVariant,
                    )
                  }
                >
                  {Object.entries(unorderedMarkers).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              ) : (
                <select
                  value={orderedMarker}
                  onChange={(e) =>
                    update(
                      "orderedMarker",
                      e.target.value as OrderedMarkerVariant,
                    )
                  }
                >
                  {Object.entries(orderedMarkers).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              )}
              <Icon name="chevron-down" size={14} />
            </span>
          </label>
          <label className="ink-control">
            {kind === "ListItem"
              ? "Hide the second item’s number"
              : kind === "OrderedList"
                ? "Hide numbers"
                : "Hide bullets"}
            <input
              type="checkbox"
              checked={hideMarker}
              onChange={(e) => update("hideMarker", e.target.checked)}
            />
          </label>
          <label className="field-label">
            List orientation
            <span className="select-wrap">
              <select
                value={listOrientation}
                onChange={(e) =>
                  update("listOrientation", e.target.value as ListOrientation)
                }
              >
                <option value="vertical">Vertical</option>
                <option value="horizontal">Horizontal</option>
              </select>
              <Icon name="chevron-down" size={14} />
            </span>
          </label>
        </>
      )}
      {kind === "Tabs" &&
        (["selectedTabStyle", "unselectedTabStyle"] as const).map((key) => (
          <label className="field-label" key={key}>
            {key === "selectedTabStyle"
              ? "Selected tab style"
              : "Unselected tab style"}
            <span className="select-wrap">
              <select
                value={s[key]}
                onChange={(e) => update(key, e.target.value as TabStyleVariant)}
              >
                {Object.entries(tabStyles).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <Icon name="chevron-down" size={14} />
            </span>
          </label>
        ))}
      {kind === "Tabs" && (
        <label className="field-label">
          Orientation
          <span className="select-wrap">
            <select
              value={tabOrientation}
              onChange={(e) =>
                update(
                  "tabOrientation",
                  e.target.value as Settings["tabOrientation"],
                )
              }
            >
              <option value="horizontal">Horizontal</option>
              <option value="vertical">Vertical</option>
            </select>
            <Icon name="chevron-down" size={14} />
          </span>
        </label>
      )}
      {kind === "TimeInput" && (
        <label className="field-label">
          Time picker
          <span className="select-wrap">
            <select
              value={timePicker}
              onChange={(e) =>
                update("timePicker", e.target.value as Settings["timePicker"])
              }
            >
              <option value="select">Dropdowns</option>
              <option value="clock">Clock</option>
            </select>
            <Icon name="chevron-down" size={14} />
          </span>
        </label>
      )}
      {kind === "TimeInput" && (
        <label className="field-label">
          Time format
          <span className="select-wrap">
            <select
              value={hour12 === undefined ? "default" : hour12 ? "12" : "24"}
              onChange={(event) => {
                const format = event.target.value;
                update("hour12", format === "default" ? undefined : format === "12");
              }}
            >
              <option value="default">Picker default</option>
              <option value="24">24-hour</option>
              <option value="12">AM/PM</option>
            </select>
            <Icon name="chevron-down" size={14} />
          </span>
        </label>
      )}
      {(controlLabels[kind] || pieKinds.has(kind)) && (
        <label className="field-label">
          Label position
          <span className="select-wrap">
            <select
              value={labelPosition}
              onChange={(e) =>
                update("labelPosition", e.target.value as PieLabelPosition)
              }
            >
              {labelPositions.map((position) => (
                <option key={position} value={position}>
                  {position[0].toUpperCase() + position.slice(1)}
                </option>
              ))}
              {pieKinds.has(kind) && (
                <option value="inside">Inside slices</option>
              )}
            </select>
            <Icon name="chevron-down" size={14} />
          </span>
        </label>
      )}
      {kind === "SketchIcon" && (
        <>
          <label className="field-label">
            Icon
            <span className="select-wrap">
              <select
                value={iconName}
                onChange={(e) => {
                  const name = e.target.value as SketchIconName;
                  update("iconName", name);
                  if (name.startsWith("profile")) update("glyphSize", 24);
                  if (name === "heart" || name === "play")
                    update("glyphVariant", "filled");
                }}
              >
                {sketchIconNames.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
              <Icon name="chevron-down" size={14} />
            </span>
          </label>
          <label className="ink-control">
            Animate on toggle
            <input
              type="checkbox"
              checked={iconAnimated}
              onChange={(e) => update("iconAnimated", e.target.checked)}
            />
          </label>
          <label className="ink-control">
            Fixed stroke width
            <input
              type="checkbox"
              checked={iconNonScalingStroke}
              onChange={(e) => update("iconNonScalingStroke", e.target.checked)}
            />
          </label>
        </>
      )}
      {glyphKinds.has(kind) && (
        <label className="field-label">
          {kind === "Glyph" ? "Character" : "Text"}
          <textarea
            rows={kind === "Glyph" ? 1 : 2}
            value={glyphText}
            onChange={(e) =>
              update(
                "glyphText",
                kind === "Glyph"
                  ? Array.from(e.target.value).slice(-1).join("")
                  : e.target.value,
              )
            }
          />
        </label>
      )}
      {glyphControls && (
        <>
          <label className="field-label">
            Variant
            <span className="select-wrap">
              <select
                value={glyphVariant}
                onChange={(e) =>
                  update("glyphVariant", e.target.value as GlyphVariant)
                }
              >
                <option value="stroke">Stroke only</option>
                <option value="filled">Stroke and fill</option>
              </select>
              <Icon name="chevron-down" size={14} />
            </span>
          </label>
          <NumberControl
            title={
              kind === "SketchIcon"
                ? "Icon size"
                : kind === "GlyphText"
                  ? "Glyph height"
                  : "Glyph size"
            }
            value={glyphSize}
            min={16}
            max={144}
            step={1}
            unit=" px"
            onChange={(v) => update("glyphSize", v)}
          />
          {glyphVariant === "filled" &&
            !(
              kind === "SketchIcon" &&
              (iconName === "heart" || iconName === "play")
            ) && (
              <NumberControl
                title="Fill width"
                value={glyphFillWidth}
                min={1}
                max={kind === "SketchIcon" ? 8 : 24}
                step={1}
                onChange={(v) => update("glyphFillWidth", v)}
              />
            )}
        </>
      )}
      {(kind === "Progress" || kind === "PercentagePie") && (
        <NumberControl
          title="Progress"
          value={progress}
          max={100}
          step={1}
          unit="%"
          onChange={(v) => update("progress", v)}
        />
      )}
      {kind === "Container" && (
        <>
          <div className="container-edge-controls">
            {containerSides.map((side) => (
              <label className="field-label" key={side}>
                {side[0].toUpperCase() + side.slice(1)} edge
                <span className="select-wrap">
                  <select
                    value={containerEdges[side]}
                    onChange={(e) =>
                      update("containerEdges", {
                        ...containerEdges,
                        [side]: e.target.value as ContainerEdgePreset,
                      })
                    }
                  >
                    <option value="smooth">Smooth</option>
                    <option value="torn">Torn</option>
                  </select>
                  <Icon name="chevron-down" size={14} />
                </span>
              </label>
            ))}
          </div>
          {containerSides.some((side) => containerEdges[side] === "torn") && (
            <>
              <NumberControl
                title="Tear depth"
                value={edgeAmplitude}
                max={24}
                step={1}
                unit=" px"
                onChange={(v) => update("edgeAmplitude", v)}
              />
              <NumberControl
                title="Tear spacing"
                value={edgeSpacing}
                min={3}
                max={28}
                step={1}
                unit=" px"
                onChange={(v) => update("edgeSpacing", v)}
              />
            </>
          )}
        </>
      )}
    </section>
  );
}
