import type { DrawingStyle } from "scribble-elements";
import type { Kind } from "../catalog";
import {
  content,
  exampleProps,
  listItems,
  sampleListTitle,
  tabItems,
} from "./sampleData";
import {
  controlLabels,
  defaultShapes,
  getContainerEdges,
  getTextColor,
  glyphKinds,
  isListKind,
  pieKinds,
  previewStates,
  textStyle,
  type Settings,
} from "./settings";

function example(kind: Kind, s: Settings) {
  const textColor = getTextColor(s);
  const style = textColor
    ? " style={" + JSON.stringify(textStyle(textColor)) + "}"
    : "";
  const withTextColor = (jsx: string[]) =>
    style
      ? [`<div${style}>`, ...jsx.map((line) => "  " + line), "</div>"]
      : jsx;
  if (isListKind(kind)) {
    const tag = kind === "ListItem" ? "OrderedList" : kind;
    const variant =
      kind === "UnorderedList" ? s.unorderedMarker : s.orderedMarker;
    const marker = s.hideMarker ? " hideMarker" : "";
    const list = [
      `<${tag} markerVariant="${variant}" orientation="${s.listOrientation}"${kind === "OrderedList" || variant === "timeline" ? ` listTitle="${sampleListTitle}"` : ""}${kind === "ListItem" ? "" : marker}>`,
      ...listItems.map(
        (item, index) =>
          `  <ListItem${kind === "ListItem" && index === 1 ? marker : ""}>${item}</ListItem>`,
      ),
      `</${tag}>`,
    ];
    return [
      `import { ${tag}, ListItem } from "scribble-elements";`,
      "",
      ...withTextColor(list),
    ].join("\n");
  }
  if (kind === "SketchIcon")
    return [
      'import { useState } from "react";',
      'import { Button, SketchIcon } from "scribble-elements";',
      "",
      "function IconToggle() {",
      "  const [open, setOpen] = useState(false);",
      "  return <Button aria-label=" + JSON.stringify("Toggle " + s.iconName),
      '    aria-pressed={open} fillStyle="outline" onClick={() => setOpen(value => !value)}>',
      "    <SketchIcon name=" +
        JSON.stringify(s.iconName) +
        " size={" +
        s.glyphSize +
        "} active={open}" +
        (s.iconAnimated ? " animated" : "") +
        (s.iconNonScalingStroke ? " nonScalingStroke" : ""),
      "      variant=" + JSON.stringify(s.glyphVariant),
      ...(s.glyphVariant === "filled"
        ? [
            "      fill=" +
              JSON.stringify(s.fill) +
              " fillWidth={" +
              s.glyphFillWidth +
              "}",
            s.fillPreset
              ? "      fillPreset=" + JSON.stringify(s.fillPreset)
              : "      fillStyle=" +
                JSON.stringify(s.fillStyle) +
                " hachureGap={" +
                s.hachureGap +
                "}",
            ...(s.fillWeight === undefined
              ? []
              : ["      fillWeight={" + s.fillWeight + "}"]),
          ]
        : []),
      ...(s.elevation ? ["      elevation={" + s.elevation + "}"] : []),
      "      roughness={" +
        s.roughness +
        "} bowing={" +
        s.bowing +
        "} seed={" +
        s.seed +
        "} ",
      (s.strokePreset === "none"
        ? '      stroke="none"'
        : "      stroke=" +
          JSON.stringify(s.ink) +
          (s.strokePreset
            ? " strokePreset=" + JSON.stringify(s.strokePreset)
            : " strokeWidth={" + s.strokeWidth + "}")) + " />",
      "  </Button>;",
      "}",
    ].join("\n");
  const lines = [
    "<" + kind,
    "  " +
      (kind === "Image" || glyphKinds.has(kind)
        ? ""
        : "size=" + JSON.stringify(s.size) + " ") +
      "roughness={" +
      s.roughness +
      "}",
    s.strokePreset === "none"
      ? '  stroke="none"'
      : s.strokePreset
        ? "  strokePreset=" + JSON.stringify(s.strokePreset)
        : "  strokeWidth={" + s.strokeWidth + "}",
    "  ink=" + JSON.stringify(s.ink) + " seed={" + s.seed + "}",
  ];
  if (s.bowing !== 1) lines.push("  bowing={" + s.bowing + "}");
  if (
    s.fillWeight !== undefined &&
    kind !== "Divider" &&
    kind !== "Image" &&
    (!glyphKinds.has(kind) || s.glyphVariant === "filled")
  ) {
    lines.push("  fillWeight={" + s.fillWeight + "}");
  }
  if (kind !== "Divider" && kind !== "Image" && !glyphKinds.has(kind)) {
    lines.push(
      "  fill=" +
        JSON.stringify(s.fill) +
        (s.fillPreset
          ? " fillPreset=" + JSON.stringify(s.fillPreset)
          : " fillStyle=" + JSON.stringify(s.fillStyle)),
    );
    if (!s.fillPreset && s.hachureGap !== 6)
      lines.push("  hachureGap={" + s.hachureGap + "}");
  }
  if (
    kind !== "Divider" &&
    (kind === "Image" || s.shape !== (defaultShapes[kind] ?? "rectangle"))
  )
    lines.push("  shape=" + JSON.stringify(s.shape));
  if (s.shape === "rounded" || s.shape === "chamfered")
    lines.push("  borderRadius={" + s.borderRadius + "}");
  if (s.previewInteractiveStates)
    lines.push("  states={" + JSON.stringify(previewStates) + "}");
  if (s.elevation) lines.push("  elevation={" + s.elevation + "}");
  if (kind === "Tabs")
    lines.push(
      '  label="Drawing steps"',
      `  orientation="${s.tabOrientation}"`,
      `  selectedStyle={{ variant: "${s.selectedTabStyle}" }}`,
      `  unselectedStyle={{ variant: "${s.unselectedTabStyle}" }}`,
      "  items={[",
      ...tabItems.map(
        (item) =>
          `    { value: ${JSON.stringify(item.value)}, label: ${JSON.stringify(item.label)}, content: ${JSON.stringify(item.content)} },`,
      ),
      "  ]}",
    );
  if (kind === "Container")
    lines.push(
      "  edges={" +
        JSON.stringify(getContainerEdges(s), null, 2).replaceAll("\n", "\n  ") +
        "}",
    );
  if (kind === "TimeInput") {
    lines.push("  picker=" + JSON.stringify(s.timePicker));
    if (s.hour12 !== undefined) lines.push("  hour12={" + s.hour12 + "}");
  }
  if (kind === "Progress" || kind === "PercentagePie")
    lines.push("  value={" + s.progress + "}");
  if (glyphKinds.has(kind)) {
    if (s.strokePreset && s.strokePreset !== "none")
      lines.push("  strokeWidth={" + s.strokeWidth + "}");
    lines.push(
      "  " +
        (kind === "Glyph" ? "character" : "text") +
        "={" +
        JSON.stringify(s.glyphText) +
        "}",
      "  " +
        (kind === "GlyphText" ? "height" : "size") +
        "={" +
        s.glyphSize +
        "} variant=" +
        JSON.stringify(s.glyphVariant),
    );
    if (s.glyphVariant === "filled") {
      lines.push(
        "  fill=" +
          JSON.stringify(s.fill) +
          " fillWidth={" +
          s.glyphFillWidth +
          "}",
      );
      lines.push(
        s.fillPreset
          ? "  fillPreset=" + JSON.stringify(s.fillPreset)
          : "  fillStyle=" + JSON.stringify(s.fillStyle),
      );
      if (!s.fillPreset && s.hachureGap !== 6)
        lines.push("  hachureGap={" + s.hachureGap + "}");
    }
  }
  if (pieKinds.has(kind) || controlLabels[kind])
    lines.push("  labelPosition=" + JSON.stringify(s.labelPosition));
  lines.push(...(exampleProps[kind] ?? []).map((prop) => "  " + prop));
  if (content[kind]) lines.push(">", "  " + content[kind], "</" + kind + ">");
  else lines.push("/>");
  return [
    "import { " + kind + ' } from "scribble-elements";',
    "",
    ...withTextColor(lines),
  ].join("\n");
}

export function generateExample(kind: Kind, s: Settings, theme: DrawingStyle) {
  const exampleCode = example(kind, s);
  return theme === "none" || isListKind(kind)
    ? exampleCode
    : kind === "SketchIcon"
      ? 'import { SketchProvider } from "scribble-elements";\n' +
        exampleCode
          .replace(
            "return <Button",
            'return <SketchProvider theme="' + theme + '"><Button',
          )
          .replace("</Button>;", "</Button></SketchProvider>;")
      : exampleCode
          .replace("import { ", "import { SketchProvider, ")
          .replace(
            /\n\n(<[\s\S]*)/,
            (_, jsx: string) =>
              '\n\n<SketchProvider theme="' +
              theme +
              '">\n' +
              jsx.replace(/^/gm, "  ") +
              "\n</SketchProvider>",
          );
}
