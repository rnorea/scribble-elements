import { useEffect, useState, type CSSProperties } from "react";
import type { Options } from "roughjs/bin/core";

import { Button, Checkbox, Card, Container, Dialog, TextField, TextArea, Select, RadioGroup, Badge, Alert, Divider, DateInput, TimeInput, Switch, Progress, PieChart, PercentagePie, BarChart, LineChart, Image, Glyph, GlyphText, SketchIcon, sketchIconNames, type SketchIconName, type ContainerEdges, type ContainerEdgePreset,
  OrderedList, UnorderedList, ListItem, Tabs, colors as palette, fillPresets, strokePresets, type FillPreset, type StrokePreset, type Size, type Shape, type Elevation, type SketchOptions, type LabelPosition, type PieLabelPosition, type GlyphVariant, type TabStyleVariant, type ListOrientation, type OrderedMarkerVariant, type UnorderedMarkerVariant } from "scribble-elements";
import { HintArrow, Logomark, PencilArt } from "./Artwork";
import { Icon } from "./Icon";
import { drawingStyles, SketchProvider, type DrawingStyle } from "scribble-elements";
import "./playground.css";

const components = ["Button", "Checkbox", "Card", "Container", "TextField", "TextArea", "Select", "RadioGroup", "Badge", "Alert", "Divider", "Tabs", "OrderedList", "UnorderedList", "ListItem", "DateInput", "TimeInput", "Switch", "Progress", "PieChart", "PercentagePie", "BarChart", "LineChart", "Image", "Glyph", "GlyphText", "SketchIcon"] as const;
const shapes: Record<Shape, string> = {
  rectangle: "Rectangle", rounded: "Rounded", pill: "Pill", ellipse: "Ellipse", chamfered: "Chamfered", circle: "Circle", square: "Square"
};
type Kind = typeof components[number];
function isListKind(kind: Kind) {
  return kind === "OrderedList" || kind === "UnorderedList" || kind === "ListItem";
}
const listItems = ["Sketch the outline", "Add color", "Sign the drawing"];

const orderedMarkers = { period: "Decimal (1, 2)", I: "I", i: "i", k: "k" } satisfies Record<OrderedMarkerVariant, string>;
const unorderedMarkers = { dot: "Dot", ring: "Ring", diamond: "Diamond", dash: "Dash", start: "Start (*)", plus: "Plus (+)", timeline: "Timeline" } satisfies Record<UnorderedMarkerVariant, string>;
const sampleListTitle = "Drawing steps";
const tabStyles = { none: "None", underline: "Underline", frame: "Frame" } satisfies Record<TabStyleVariant, string>;
const tabItems = [
  { value: "sketch", label: "Sketch", content: "Block out the main shapes with a light pencil." },
  { value: "ink", label: "Ink", content: "Trace the lines you want to keep." },
  { value: "color", label: "Color", content: "Fill the larger shapes before adding details." }
];
const chartKinds = new Set<Kind>(["PieChart", "PercentagePie", "BarChart", "LineChart"]);
const glyphKinds = new Set<Kind>(["Glyph", "GlyphText"]);
const pieKinds = new Set<Kind>(["PieChart", "PercentagePie"]);
const controlLabels: Partial<Record<Kind, LabelPosition>> = {
  Checkbox: "right", Switch: "right", RadioGroup: "right",
  TextField: "top", TextArea: "top", Select: "top", DateInput: "top", TimeInput: "top"
};
const hasInteractiveStates = (kind: Kind) => kind === "Tabs" || kind === "Button" || kind === "Container" || Boolean(controlLabels[kind]);
const previewStates = {
  hover: { fill: palette.lilac },
  focus: { stroke: palette.sky },
  active: { fill: palette.peach },
  checked: { fill: palette.rose },
  disabled: { opacity: .45 }
} satisfies SketchOptions["states"];
const labelPositions = ["left", "right", "top", "bottom"] as const;
const containerSides = ["top", "right", "bottom", "left"] as const satisfies readonly (keyof ContainerEdges)[];
const chartData = [{ label: "Mon", value: 28 }, { label: "Tue", value: 44 }, { label: "Wed", value: 36 }, { label: "Thu", value: 52 }];
const chartDataProp = "data={" + JSON.stringify(chartData) + "}";
const sampleImage = { src: "/image-sample.png", alt: "Two floating square tiles with a purple lower layer", width: 196 };
const icons = { Button: "button", Checkbox: "checkbox", Card: "card" } as const;
const radioOptions = [{ value: "pen", label: "Pen" }, { value: "pencil", label: "Pencil" }];
const content: Partial<Record<Kind, string>> = {
  Button: "Push me →", Checkbox: "Sketch something", Card: "Ideas start here.",
  Select: '<option value="pen">Pen</option>\n  <option value="pencil">Pencil</option>',
  Badge: "Draft", Alert: "Your sketch was saved.", Switch: "Show grid", Container: "Field notes"
};
const exampleProps: Partial<Record<Kind, string[]>> = {
  Checkbox: ["defaultChecked"],
  TextField: ['label="Sketch title"', 'placeholder="Untitled"'],
  TextArea: ['label="Notes"', 'placeholder="Write an idea…"'],
  Select: ['label="Tool"', 'defaultValue="pen"'],
  RadioGroup: ['legend="Tool"', 'defaultValue="pen"', "options={" + JSON.stringify(radioOptions) + "}"],
  DateInput: ['label="Date"'], TimeInput: ['label="Time"'], Switch: ["defaultChecked"],
  Progress: ['aria-label="Sketch progress"'],
  PieChart: [chartDataProp], BarChart: [chartDataProp], LineChart: [chartDataProp],
  Image: [`src="${sampleImage.src}"`, `alt="${sampleImage.alt}"`, `width={${sampleImage.width}}`]
};

function Specimen({ kind, props, progress, labelPosition, glyphText, glyphSize, glyphVariant, glyphFillWidth, iconName, iconAnimated, iconNonScalingStroke, edges, timePicker, onPress }: {
  kind: Kind; props: SketchOptions; progress: number; labelPosition: PieLabelPosition; glyphText: string; glyphSize: number;
  glyphVariant: GlyphVariant; glyphFillWidth: number; iconName: SketchIconName; iconAnimated: boolean; iconNonScalingStroke: boolean;
  edges?: ContainerEdges; timePicker: Settings["timePicker"]; onPress: () => void;
}) {
  const [activeIcon, setActiveIcon] = useState<SketchIconName | null>(null);
  const iconActive = activeIcon === iconName;
  const label = labelPosition === "inside" ? undefined : labelPosition;
  switch (kind) {
    case "Button": return <Button {...props} onClick={onPress}>Push me <span aria-hidden="true">→</span></Button>;
    case "Checkbox": return <Checkbox {...props} labelPosition={label} defaultChecked>{content.Checkbox}</Checkbox>;
    case "Card": return <Card {...props}>{content.Card}</Card>;
    case "Container": return <Container {...props} edges={edges}>{content.Container}</Container>;
    case "TextField": return <TextField {...props} label="Sketch title" labelPosition={label} placeholder="Untitled" />;
    case "TextArea": return <TextArea {...props} label="Notes" labelPosition={label} placeholder="Write an idea…" />;
    case "Select": return <Select {...props} label="Tool" labelPosition={label} defaultValue="pen">
      {radioOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
    </Select>;
    case "RadioGroup": return <RadioGroup {...props} legend="Tool" labelPosition={label} defaultValue="pen" options={radioOptions} />;
    case "Badge": return <Badge {...props}>{content.Badge}</Badge>;
    case "Alert": return <Alert {...props}>{content.Alert}</Alert>;
    case "Divider": return <Divider {...props} />;
    case "DateInput": return <DateInput {...props} label="Date" labelPosition={label} />;
    case "TimeInput": return <TimeInput {...props} label="Time" labelPosition={label} picker={timePicker} />;
    case "Switch": return <Switch {...props} labelPosition={label} defaultChecked>{content.Switch}</Switch>;
    case "Progress": return <Progress {...props} aria-label="Sketch progress" value={progress} />;
    case "PieChart": return <PieChart {...props} data={chartData} labelPosition={labelPosition} />;
    case "PercentagePie": return <PercentagePie {...props} value={progress} labelPosition={labelPosition} />;
    case "BarChart": return <BarChart {...props} data={chartData} />;
    case "LineChart": return <LineChart {...props} data={chartData} />;
    case "Image": return <Image {...props} {...sampleImage} />;
    case "SketchIcon": return <Button aria-label={iconName === "play" ? (iconActive ? "Pause" : "Play") : iconName === "heart" ? "Favorite" :
      iconName === "menu" ? (iconActive ? "Close menu" : "Open menu") : "Toggle " + iconName}
      aria-pressed={iconActive} fillStyle="outline" onClick={() => setActiveIcon(iconActive ? null : iconName)}>
      <SketchIcon {...props} name={iconName} size={glyphSize} active={iconActive} animated={iconAnimated} nonScalingStroke={iconNonScalingStroke} variant={glyphVariant} fillWidth={glyphFillWidth} />
    </Button>;
    case "Glyph": return <Glyph {...props} character={glyphText} size={glyphSize} variant={glyphVariant} fillWidth={glyphFillWidth} />;
    case "GlyphText": return <GlyphText {...props} text={glyphText} height={glyphSize} variant={glyphVariant} fillWidth={glyphFillWidth} />;
  }
}
const colors = [
  ["Citron", palette.citron], ["Lilac", palette.lilac], ["Peach", palette.peach],
  ["Sky", palette.sky], ["Rose", palette.rose]
] as const;
const initial = { listOrientation: "vertical" as ListOrientation, tabOrientation: "horizontal" as "horizontal" | "vertical", selectedTabStyle: "underline" as TabStyleVariant, unselectedTabStyle: "none" as TabStyleVariant, hideMarker: false, orderedMarker: "period" as OrderedMarkerVariant, unorderedMarker: "dot" as UnorderedMarkerVariant, roughness: 1.2, strokeWidth: 1.8, size: "md" as Size, fillStyle: "solid", fill: palette.citron as string,
  ink: palette.ink as string, bowing: 1, hachureGap: 6, seed: 42,
  strokePreset: "" as StrokePreset | "" | "none", fillPreset: "" as FillPreset | "",
  shape: "rectangle" as Shape, borderRadius: 8, elevation: 0 as Elevation, progress: 65, labelPosition: "bottom" as PieLabelPosition,
  glyphText: "Scribble!", glyphSize: 72, glyphVariant: "stroke" as GlyphVariant, glyphFillWidth: 9, previewInteractiveStates: false, iconName: "menu" as SketchIconName, iconAnimated: true, iconNonScalingStroke: false,
  containerEdges: { top: "torn", right: "smooth", bottom: "torn", left: "smooth" } as Record<typeof containerSides[number], ContainerEdgePreset>,
  edgeAmplitude: 8, edgeSpacing: 9, timePicker: "select" as "select" | "clock" };
type Settings = typeof initial;
const defaultShapes: Partial<Record<Kind, Shape>> = { RadioGroup: "ellipse", DateInput: "circle", Switch: "pill", Progress: "pill", Image: "rounded" };

function getContainerEdges(settings: Settings): ContainerEdges {
  return Object.fromEntries(containerSides.map(side => [
    side, settings.containerEdges[side] === "torn"
      ? { amplitude: settings.edgeAmplitude, spacing: settings.edgeSpacing }
      : "smooth"
  ]));
}

function Slider({ title, value, max, min = 0, step = .1, unit = "", onChange }: {
  title: string; value: number; max: number; min?: number; step?: number; unit?: string; onChange: (v: number) => void;
}) {
  return <label className="slider-control">
    <span className="control-line">{title}<output>{step < 1 ? value.toFixed(1) : value}{unit}</output></span>
    <input type="range" aria-label={title} min={min} max={max} step={step} value={value} onChange={e => onChange(+e.target.value)}
      style={{ "--progress": ((value-min)/(max-min)*100) + "%" } as CSSProperties}/>
  </label>;
}

function example(kind: Kind, s: Settings) {
  if (isListKind(kind)) {
    const tag = kind === "ListItem" ? "OrderedList" : kind;
    const variant = kind === "UnorderedList" ? s.unorderedMarker : s.orderedMarker;
    const marker = s.hideMarker ? " hideMarker" : "";
    return [
      `import { ${tag}, ListItem } from "scribble-elements";`,
      "",
      `<${tag} markerVariant="${variant}" orientation="${s.listOrientation}"${(kind === "OrderedList" || variant === "timeline") ? ` listTitle="${sampleListTitle}"` : ""}${kind === "ListItem" ? "" : marker}>`,
      ...listItems.map((item, index) => `  <ListItem${kind === "ListItem" && index === 1 ? marker : ""}>${item}</ListItem>`),
      `</${tag}>`
    ].join("\n");
  }
  if (kind === "SketchIcon") return [
    'import { useState } from "react";',
    'import { Button, SketchIcon } from "scribble-elements";',
    'import "scribble-elements/style.css";', "",
    "function IconToggle() {",
    "  const [open, setOpen] = useState(false);",
    '  return <Button aria-label=' + JSON.stringify("Toggle " + s.iconName),
    '    aria-pressed={open} fillStyle="outline" onClick={() => setOpen(value => !value)}>',
    '    <SketchIcon name=' + JSON.stringify(s.iconName) + ' size={' + s.glyphSize + '} active={open}' + (s.iconAnimated ? ' animated' : '') + (s.iconNonScalingStroke ? ' nonScalingStroke' : ''),
    '      variant=' + JSON.stringify(s.glyphVariant),
    ...(s.glyphVariant === "filled" ? [
      "      fill=" + JSON.stringify(s.fill) + " fillWidth={" + s.glyphFillWidth + "}",
      s.fillPreset ? "      fillPreset=" + JSON.stringify(s.fillPreset) : "      fillStyle=" + JSON.stringify(s.fillStyle) + " hachureGap={" + s.hachureGap + "}"
    ] : []),
    ...(s.elevation ? ["      elevation={" + s.elevation + "}"] : []),
    "      roughness={" + s.roughness + "} bowing={" + s.bowing + "} seed={" + s.seed + "} ",
    (s.strokePreset === "none" ? '      stroke="none"' : '      stroke=' + JSON.stringify(s.ink) +
      (s.strokePreset ? ' strokePreset=' + JSON.stringify(s.strokePreset) : " strokeWidth={" + s.strokeWidth + "}")) + " />",
    "  </Button>;", "}"
  ].join("\n");
  const lines = [
    "import { " + kind + ' } from "scribble-elements";', 'import "scribble-elements/style.css";', "",
    "<" + kind, "  " + (kind === "Image" || glyphKinds.has(kind) ? "" : "size=" + JSON.stringify(s.size) + " ") + "roughness={" + s.roughness + "}",
    s.strokePreset === "none" ? '  stroke="none"' :
      s.strokePreset ? "  strokePreset=" + JSON.stringify(s.strokePreset) : "  strokeWidth={" + s.strokeWidth + "}",
    "  ink=" + JSON.stringify(s.ink) + " seed={" + s.seed + "}"
  ];
  if (s.bowing !== 1) lines.push("  bowing={" + s.bowing + "}");
  if (kind !== "Divider" && kind !== "Image" && !glyphKinds.has(kind)) {
    lines.push("  fill=" + JSON.stringify(s.fill) + (s.fillPreset ? " fillPreset=" + JSON.stringify(s.fillPreset) : " fillStyle=" + JSON.stringify(s.fillStyle)));
    if (!s.fillPreset && s.hachureGap !== 6) lines.push("  hachureGap={" + s.hachureGap + "}");
  }
  if (kind !== "Divider" && (kind === "Image" || s.shape !== (defaultShapes[kind] ?? "rectangle"))) lines.push("  shape=" + JSON.stringify(s.shape));
  if (s.shape === "rounded" || s.shape === "chamfered") lines.push("  borderRadius={" + s.borderRadius + "}");
  if (s.previewInteractiveStates) lines.push("  states={" + JSON.stringify(previewStates) + "}");
  if (s.elevation) lines.push("  elevation={" + s.elevation + "}");
  if (kind === "Tabs") lines.push(
    '  label="Drawing steps"',
    `  orientation="${s.tabOrientation}"`,
    `  selectedStyle={{ variant: "${s.selectedTabStyle}" }}`,
    `  unselectedStyle={{ variant: "${s.unselectedTabStyle}" }}`,
    "  items={[",
    ...tabItems.map(item => `    { value: ${JSON.stringify(item.value)}, label: ${JSON.stringify(item.label)}, content: ${JSON.stringify(item.content)} },`),
    "  ]}"
  );
  if (kind === "Container") lines.push("  edges={" + JSON.stringify(getContainerEdges(s), null, 2).replaceAll("\n", "\n  ") + "}");
  if (kind === "TimeInput") lines.push("  picker=" + JSON.stringify(s.timePicker));
  if (kind === "Progress" || kind === "PercentagePie") lines.push("  value={" + s.progress + "}");
  if (glyphKinds.has(kind)) {
    if (s.strokePreset && s.strokePreset !== "none") lines.push("  strokeWidth={" + s.strokeWidth + "}");
    lines.push("  " + (kind === "Glyph" ? "character" : "text") + "={" + JSON.stringify(s.glyphText) + "}",
      "  " + (kind === "GlyphText" ? "height" : "size") + "={" + s.glyphSize + "} variant=" + JSON.stringify(s.glyphVariant));
    if (s.glyphVariant === "filled") {
      lines.push("  fill=" + JSON.stringify(s.fill) + " fillWidth={" + s.glyphFillWidth + "}");
      lines.push(s.fillPreset ? "  fillPreset=" + JSON.stringify(s.fillPreset) : "  fillStyle=" + JSON.stringify(s.fillStyle));
      if (!s.fillPreset && s.hachureGap !== 6) lines.push("  hachureGap={" + s.hachureGap + "}");
    }
  }
  if (pieKinds.has(kind) || controlLabels[kind]) lines.push("  labelPosition=" + JSON.stringify(s.labelPosition));
  lines.push(...(exampleProps[kind] ?? []).map(prop => "  " + prop));
  if (content[kind]) lines.push(">", "  " + content[kind], "</" + kind + ">");
  else lines.push("/>");
  return lines.join("\n");
}

function Highlight({ code }: { code: string }) {
  return code.split(/("[^"]*"|\b(?:import|from)\b|\b(?:Button|Checkbox|Card)\b|\b\d+(?:\.\d+)?\b)/g)
    .map((part,i) => <span key={i} className={part.startsWith('"') ? "token-string" : /^(import|from)$/.test(part) ? "token-key" : /^(Button|Checkbox|Card)$/.test(part) ? "token-name" : /^\d/.test(part) ? "token-number" : undefined}>{part}</span>);
}

export function WebsitePlayground() {
  const [kind, setKind] = useState<Kind>("Button");
  const [theme, setTheme] = useState<DrawingStyle>("none");
  const [settings, setSettings] = useState<Partial<Record<Kind,Settings>>>({});
  const [clicks, setClicks] = useState(0);
  const [copied, setCopied] = useState("");
  const [advanced, setAdvanced] = useState(false);
  const [referenceOpen, setReferenceOpen] = useState(false);
  const preset = theme === "none" ? undefined : drawingStyles[theme];
  const rough: Options | undefined = preset?.roughOptions;
  const defaults: Settings = { ...initial,
    roughness: rough?.roughness ?? initial.roughness,
    strokeWidth: rough?.strokeWidth ?? initial.strokeWidth,
    bowing: rough?.bowing ?? initial.bowing,
    hachureGap: rough?.hachureGap ?? initial.hachureGap,
    fillStyle: rough?.fillStyle ?? initial.fillStyle,
    ink: rough?.stroke ?? initial.ink,
    shape: defaultShapes[kind] ?? initial.shape, labelPosition: controlLabels[kind] ?? "bottom",
    glyphText: kind === "Glyph" ? "*" : initial.glyphText,
    ...(kind === "SketchIcon" && { glyphSize: 40, glyphFillWidth: 3 }) };
  const s = settings[kind] ?? defaults;
  const update = <K extends keyof Settings>(key: K, value: Settings[K]) => setSettings(prev => ({ ...prev, [kind]: { ...(prev[kind] ?? defaults), [key]: value } }));
  const { listOrientation, tabOrientation, selectedTabStyle, unselectedTabStyle, hideMarker, orderedMarker, unorderedMarker, hachureGap, strokePreset, fillPreset, progress, labelPosition, glyphText, glyphSize, glyphVariant, glyphFillWidth, iconName, iconAnimated, iconNonScalingStroke, previewInteractiveStates, containerEdges, edgeAmplitude, edgeSpacing, timePicker, ...rest } = s;
  const props = {
    states: previewInteractiveStates ? previewStates : undefined,
    ...rest,
    strokePreset: strokePreset && strokePreset !== "none" ? strokePreset : undefined,
    stroke: strokePreset === "none" ? "none" : undefined,
    fillPreset: fillPreset || undefined,
    strokeWidth: strokePreset && (!glyphKinds.has(kind) || strokePreset === "none") ? undefined : rest.strokeWidth,
    fillStyle: fillPreset ? undefined : rest.fillStyle,
    hachureGap: fillPreset ? undefined : hachureGap
  };
  const listDemo = isListKind(kind);
  const sampleListItems = listItems.map((item, index) =>
    <ListItem key={item} hideMarker={kind === "ListItem" && index === 1 && hideMarker}>{item}</ListItem>);
  const exampleCode = example(kind,s);
  const code = theme === "none" || listDemo ? exampleCode :
    kind === "SketchIcon" ? 'import { SketchProvider } from "scribble-elements";\n' +
      exampleCode.replace('return <Button', 'return <SketchProvider theme="' + theme + '"><Button')
        .replace('</Button>;', '</Button></SketchProvider>;') :
    exampleCode.replace("import { ", "import { SketchProvider, ")
      .replace(/\n\n(<[\s\S]*)/, (_, jsx: string) =>
        '\n\n<SketchProvider theme="' + theme + '">\n' + jsx.replace(/^/gm, "  ") + "\n</SketchProvider>");
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(""), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);
  function reset() {
    setSettings(prev => ({ ...prev, [kind]: { ...defaults } }));
    setClicks(0);
  }
  async function copy() {
    try { await navigator.clipboard.writeText(code); setCopied("Copied"); }
    catch {
      const block = document.getElementById("example");
      if (block) { const range = document.createRange(); range.selectNodeContents(block); window.getSelection()?.removeAllRanges(); window.getSelection()?.addRange(range); }
      setCopied("Code selected");
    }
  }
  return <>
    <button className="text-btn" onClick={() => setReferenceOpen(true)}>API reference</button>
    <main id="main">
      <div className="intro"><div><h1>Component <em>playground</em></h1><p>Pick a component, tune the ink, and make it your own.</p></div><PencilArt/></div>
      <div className="workbench">
        <section className="preview panel" aria-label="Component preview">
          <div className="preview-tools"><div className="switcher" aria-label="Preview component" role="group">
            {(Object.keys(icons) as (keyof typeof icons)[]).map(item => <button key={item} aria-pressed={kind===item} onClick={() => {setKind(item);setCopied("");}}><Icon name={icons[item]}/>{item}</button>)}
            <select aria-label="More components" value={kind in icons ? "" : kind} onChange={e => {setKind(e.target.value as Kind);setCopied("");}}>
              <option value="" disabled>More components</option>
              {components.filter(item => !(item in icons)).map(item => <option key={item}>{item}</option>)}
            </select>
          </div><label>Drawing style <select value={theme} onChange={event => {
            setTheme(event.target.value as DrawingStyle);
            setSettings({});
            setCopied("");
          }}>
            {Object.entries(drawingStyles).map(([id, config]) => <option key={id} value={id}>{config.label}</option>)}
          </select></label><span className="live"><i/>Live</span></div>
          <div className="stage" data-theme={theme} style={{ backgroundColor: preset?.background }}>
            <i className="cross tl"/><i className="cross tr"/><i className="cross bl"/><i className="cross br"/>
            <div className="specimen" key={kind} data-component={kind} data-chart={chartKinds.has(kind)}>
              <SketchProvider theme={theme}>
              {kind === "Tabs" ? <Tabs {...props} label="Drawing steps" items={tabItems} orientation={tabOrientation}
                selectedStyle={{ variant: selectedTabStyle }} unselectedStyle={{ variant: unselectedTabStyle }} />
              : listDemo ? (kind === "UnorderedList"
                ? <UnorderedList orientation={listOrientation} markerVariant={unorderedMarker} hideMarker={hideMarker} listTitle={unorderedMarker === "timeline" ? sampleListTitle : undefined}>{sampleListItems}</UnorderedList>
                : <OrderedList orientation={listOrientation} markerVariant={orderedMarker} listTitle={kind === "OrderedList" ? sampleListTitle : undefined} hideMarker={kind === "OrderedList" && hideMarker}>{sampleListItems}</OrderedList>
              ) : <Specimen kind={kind} props={props} progress={progress} labelPosition={labelPosition} glyphText={glyphText}
                glyphSize={glyphSize} glyphVariant={glyphVariant} glyphFillWidth={glyphFillWidth} iconName={iconName} iconAnimated={iconAnimated} iconNonScalingStroke={iconNonScalingStroke}
                edges={kind === "Container" ? getContainerEdges(s) : undefined} timePicker={timePicker} onPress={() => setClicks(v=>v+1)} />}
              </SketchProvider>
              {kind in icons && <div className="annotation"><HintArrow/><span aria-live="polite">{kind==="Button" ? clicks ? "clicked " + clicks + (clicks===1 ? " time!" : " times!") : "try me!" : kind==="Checkbox" ? "toggle me!" : "paper & ink"}</span></div>}
            </div>
          </div>
          {!listDemo && <div className="preview-foot"><span className="seed">Seed <b>{s.seed}</b></span>
            <button className="text-btn" onClick={()=>update("seed",s.seed % 9999 + 1 + Math.floor(Math.random()*8000))}><Icon name="dice"/>Shuffle sketch</button></div>}
        </section>
        <aside className="inspector panel"><div className="section-head"><h2><Icon name="sliders" size={19}/>Controls</h2><button className="text-btn" onClick={reset}><Icon name="reset" size={14}/>Reset</button></div>
          {listDemo ? <div className="controls">
            <label className="field-label">Marker style<span className="select-wrap">
              {kind === "UnorderedList"
                ? <select value={unorderedMarker} onChange={e => update("unorderedMarker", e.target.value as UnorderedMarkerVariant)}>
                    {Object.entries(unorderedMarkers).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                : <select value={orderedMarker} onChange={e => update("orderedMarker", e.target.value as OrderedMarkerVariant)}>
                    {Object.entries(orderedMarkers).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>}
              <Icon name="chevron" size={14}/>
            </span></label>
            <label className="ink-control">{kind === "ListItem" ? "Hide second item?s number" : kind === "OrderedList" ? "Hide numbers" : "Hide bullets"}
              <input type="checkbox" checked={hideMarker} onChange={e => update("hideMarker", e.target.checked)} />
            </label>
            <label className="field-label">List orientation<span className="select-wrap">
              <select value={listOrientation} onChange={e => update("listOrientation", e.target.value as ListOrientation)}>
                <option value="vertical">Vertical</option>
                <option value="horizontal">Horizontal</option>
              </select><Icon name="chevron" size={14}/>
            </span></label>
          </div> : <><div className="controls">
            {kind === "Tabs" && (["selectedTabStyle", "unselectedTabStyle"] as const).map(key =>
              <label className="field-label" key={key}>{key === "selectedTabStyle" ? "Selected tab style" : "Unselected tab style"}
                <span className="select-wrap">
                  <select value={s[key]} onChange={e => update(key, e.target.value as TabStyleVariant)}>
                    {Object.entries(tabStyles).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select><Icon name="chevron" size={14}/>
                </span>
              </label>)}
            {kind === "Tabs" && <label className="field-label">Orientation<span className="select-wrap">
              <select value={tabOrientation} onChange={e => update("tabOrientation", e.target.value as Settings["tabOrientation"])}>
                <option value="horizontal">Horizontal</option>
                <option value="vertical">Vertical</option>
              </select><Icon name="chevron" size={14}/>
            </span></label>}
            {kind === "TimeInput" && <label className="field-label">Time picker<span className="select-wrap">
              <select value={timePicker} onChange={e => update("timePicker", e.target.value as Settings["timePicker"])}>
                <option value="select">Dropdowns</option><option value="clock">Clock</option>
              </select><Icon name="chevron" size={14}/>
            </span></label>}
            {hasInteractiveStates(kind) && <label className="ink-control">
              Preview state styles
              <input type="checkbox" checked={previewInteractiveStates} onChange={event => update("previewInteractiveStates", event.target.checked)} />
            </label>}
            {(controlLabels[kind] || pieKinds.has(kind)) && <label className="field-label">Label position<span className="select-wrap">
              <select value={labelPosition} onChange={e=>update("labelPosition",e.target.value as PieLabelPosition)}>
                {labelPositions.map(position => <option key={position} value={position}>{position[0].toUpperCase() + position.slice(1)}</option>)}
                {pieKinds.has(kind) && <option value="inside">Inside slices</option>}
              </select><Icon name="chevron" size={14}/></span></label>}
            <Slider title="Roughness" value={s.roughness} max={4} onChange={v=>update("roughness",v)}/>
            {(!s.strokePreset || (glyphKinds.has(kind) && s.strokePreset !== "none")) &&
              <Slider title="Stroke width" value={s.strokeWidth} min={.5} max={5} unit=" px" onChange={v=>update("strokeWidth",v)}/>}
            <label className="field-label">Stroke preset<span className="select-wrap"><select value={s.strokePreset} onChange={e=>update("strokePreset",e.target.value as Settings["strokePreset"])}>
              <option value="">Custom</option><option value="none">None</option>{Object.keys(strokePresets).map(name=><option key={name}>{name}</option>)}
            </select><Icon name="chevron" size={14}/></span></label>
            {kind === "SketchIcon" && <>
              <label className="field-label">Icon<span className="select-wrap">
                <select value={iconName} onChange={e => {
                  const name = e.target.value as SketchIconName;
                  update("iconName", name);
                  if (name.startsWith("profile")) update("glyphSize", 24);
                  if (name === "heart" || name === "play") update("glyphVariant", "filled");
                }}>
                  {sketchIconNames.map(name => <option key={name}>{name}</option>)}
                </select><Icon name="chevron" size={14}/>
              </span></label>
              <label className="ink-control">Animate on toggle
                <input type="checkbox" checked={iconAnimated} onChange={e => update("iconAnimated", e.target.checked)} />
              </label>
              <label className="ink-control">Fixed stroke width
                <input type="checkbox" checked={iconNonScalingStroke} onChange={e => update("iconNonScalingStroke", e.target.checked)} />
              </label>
            </>}
            {glyphKinds.has(kind) && <label className="field-label">{kind === "Glyph" ? "Character" : "Text"}
                <textarea rows={kind === "Glyph" ? 1 : 2} value={glyphText}
                  onChange={e => update("glyphText", kind === "Glyph" ? Array.from(e.target.value).slice(-1).join("") : e.target.value)} />
              </label>}
            {(glyphKinds.has(kind) || kind === "SketchIcon") && <>
              <label className="field-label">Variant<span className="select-wrap">
                <select value={glyphVariant} onChange={e=>update("glyphVariant",e.target.value as GlyphVariant)}>
                  <option value="stroke">Stroke only</option><option value="filled">Stroke and fill</option>
                </select><Icon name="chevron" size={14}/>
              </span></label>
              <Slider title={kind === "SketchIcon" ? "Icon size" : kind === "GlyphText" ? "Glyph height" : "Glyph size"} value={glyphSize} min={16} max={144} step={1} unit=" px" onChange={v=>update("glyphSize",v)}/>
              {glyphVariant === "filled" && !(kind === "SketchIcon" && (iconName === "heart" || iconName === "play")) && <Slider title="Fill width" value={glyphFillWidth} min={1} max={kind === "SketchIcon" ? 8 : 24} step={1} onChange={v=>update("glyphFillWidth",v)}/>}
              {s.strokePreset !== "none" && <label className="ink-control">Stroke color <input type="color" value={s.ink} onChange={e=>update("ink",e.target.value)}/></label>}
            </>}
            {kind !== "Image" && kind !== "SketchIcon" && !glyphKinds.has(kind) && <fieldset><legend>Size</legend><div className="sizes">{(["sm","md","lg"] as const).map((v,i)=><button key={v} aria-pressed={s.size===v} onClick={()=>update("size",v)}>{["Small","Medium","Large"][i]}</button>)}</div></fieldset>}
            {kind !== "Divider" && kind !== "SketchIcon" && kind !== "TimeInput" && !chartKinds.has(kind) && !glyphKinds.has(kind) && <><label className="field-label">Shape<span className="select-wrap"><select value={s.shape} onChange={e=>update("shape",e.target.value as Shape)}>
              {Object.entries(shapes).filter(([value]) => kind !== "DateInput" || value === "circle" || value === "square")
                .map(([value,label])=><option key={value} value={value}>{label}</option>)}
            </select><Icon name="chevron" size={14}/></span></label>
            {(kind === "Progress" || kind === "PercentagePie") && <Slider title="Progress" value={progress} max={100} step={1} unit="%" onChange={v=>update("progress",v)}/>}
            {(s.shape === "rounded" || s.shape === "chamfered") &&
              <Slider title="Corner size" value={s.borderRadius} max={32} step={1} unit=" px" onChange={v=>update("borderRadius",v)}/>}</>}
            {kind === "Container" && <>
              <div className="container-edge-controls">
                {containerSides.map(side => <label className="field-label" key={side}>
                  {side[0].toUpperCase() + side.slice(1)} edge
                  <span className="select-wrap">
                    <select value={containerEdges[side]} onChange={e => update("containerEdges", { ...containerEdges, [side]: e.target.value as ContainerEdgePreset })}>
                      <option value="smooth">Smooth</option><option value="torn">Torn</option>
                    </select><Icon name="chevron" size={14}/>
                  </span>
                </label>)}
              </div>
              {containerSides.some(side => containerEdges[side] === "torn") && <>
                <Slider title="Tear depth" value={edgeAmplitude} max={24} step={1} unit=" px" onChange={v => update("edgeAmplitude", v)}/>
                <Slider title="Tear spacing" value={edgeSpacing} min={3} max={28} step={1} unit=" px" onChange={v => update("edgeSpacing", v)}/>
              </>}
            </>}
            <label className="field-label">Elevation<span className="select-wrap"><select value={s.elevation} onChange={e=>update("elevation",Number(e.target.value) as Elevation)}>
              {["None","Low","Medium","High"].map((label,value)=><option key={label} value={value}>{label}</option>)}
            </select><Icon name="chevron" size={14}/></span></label>
            {kind !== "Divider" && kind !== "Image" && ((!glyphKinds.has(kind) && kind !== "SketchIcon") || glyphVariant === "filled") && <><label className="field-label">Fill preset<span className="select-wrap"><select value={s.fillPreset} onChange={e=>update("fillPreset",e.target.value as Settings["fillPreset"])}>
              <option value="">Custom</option>{Object.keys(fillPresets).map(name=><option key={name}>{name}</option>)}
            </select><Icon name="chevron" size={14}/></span></label>
            {!s.fillPreset && <label className="field-label">Fill style<span className="select-wrap"><select value={s.fillStyle} onChange={e=>update("fillStyle",e.target.value)}>
              {["solid","hachure","cross-hatch","dots","zigzag","outline"].map(v=><option key={v} value={v}>{v[0].toUpperCase()+v.slice(1)}</option>)}</select><Icon name="chevron" size={14}/></span></label>}
            </>}
            {kind !== "Divider" && kind !== "Image" && ((!glyphKinds.has(kind) && kind !== "SketchIcon") || glyphVariant === "filled") && <fieldset><legend>Fill color</legend><div className="swatches">{colors.map(([name,hex])=><button key={hex} title={name} aria-label={name+" fill"} aria-pressed={s.fill===hex} style={{background:hex}} onClick={()=>update("fill",hex)}>{s.fill===hex && <Icon name="check" size={14}/>}</button>)}
              <label className="custom-color" title="Custom fill color">+<input type="color" aria-label="Custom fill color" value={s.fill} onChange={e=>update("fill",e.target.value)}/></label></div></fieldset>}
          </div>
          <button className="advanced" aria-expanded={advanced} aria-controls="advanced" onClick={()=>setAdvanced(!advanced)}>Advanced options<Icon name="chevron" size={15}/></button>
          {advanced && <div className="controls more" id="advanced"><Slider title="Bowing" value={s.bowing} max={5} onChange={v=>update("bowing",v)}/>
            {kind !== "Divider" && kind !== "Image" && ((!glyphKinds.has(kind) && kind !== "SketchIcon") || glyphVariant === "filled") && !s.fillPreset && <Slider title="Hatch spacing" value={s.hachureGap} min={1} max={20} step={1} unit=" px" onChange={v=>update("hachureGap",v)}/>}
            {!glyphKinds.has(kind) && kind !== "SketchIcon" && s.strokePreset !== "none" && <label className="ink-control">Stroke color <input type="color" value={s.ink} onChange={e=>update("ink",e.target.value)}/></label>}</div>}
          </>}
        </aside>
        <section className="code-panel panel"><div className="section-head"><h2><Icon name="code" size={18}/>Usage</h2><button className="text-btn" onClick={copy}><Icon name={copied==="Copied"?"check":"copy"} size={14}/>{copied || "Copy code"}</button></div>
          <pre><code id="example"><Highlight code={code}/></code></pre></section>
      </div>
    </main>
    <Dialog open={referenceOpen} onOpenChange={setReferenceOpen} title="API reference" fill="var(--paper)">
      <div className="reference"><p>Sketch components share these drawing props. Each also accepts its native element’s attributes and a ref.</p><dl>
        <dt>roughness · bowing · strokeWidth</dt><dd>Control irregularity, curvature, and pen width.</dd>
        <dt>size</dt><dd>Choose sm, md, or lg. Override spacing and typography with scoped CSS variables.</dd>
        <dt>ink · fill · fillStyle</dt><dd>Set stroke color, fill color, and a Rough.js pattern or outline.</dd>
        <dt>strokePreset · fillPreset</dt><dd>Choose named styles. Explicit drawing options can override preset values.</dd>
        <dt>shape · borderRadius</dt><dd>Choose the outline and set the corner size in pixels for rounded or chamfered shapes.</dd>
        <dt>elevation · shadow · shadowColor</dt><dd>Elevation starts at 0. Set it to 1, 2, or 3 for a shadow. Use shadow to enable a default shadow or turn it off, and use shadowColor to set its color.</dd>
        <dt>seed · roughOptions</dt><dd>Repeat a drawing with a seed, or supply additional Rough.js options.</dd>
        <dt>SketchProvider</dt><dd>Set theme.defaults for all components and theme.components for individual component types. Instance props take precedence.</dd>
        <dt>OrderedList ? UnorderedList ? ListItem</dt><dd>Use markerVariant to choose a sketch marker. Set hideMarker on a list to hide its direct items? markers, or on one ListItem to hide just that marker.</dd>
        <dt>Checkbox</dt><dd>Supports checked, defaultChecked, mixed, and markStrokeWidth. Target its frame, mark, and label with data-part selectors.</dd>
        <dt>Tabs</dt><dd>Provide a label and items with a unique value, label, and content. Use defaultValue for the initial tab or value with onValueChange to control selection. Mark an item disabled to skip it during navigation. Set selectedStyle and unselectedStyle to override inherited drawing props and choose none, underline, or frame.</dd>
        <dt>Container</dt><dd>Use as a wrapper or set dimensions for a standalone background. Set edges to "torn" for all sides or pass top, right, bottom, and left. Each side accepts "smooth", "torn", or an object with amplitude and spacing in pixels. The same seed, dimensions, and options reproduce the frame. On circular and elliptical shapes, each side covers a quarter of the outline.</dd>
      <dt>Dialog</dt><dd>Pass open, onOpenChange, and a title. Place content and actions inside the dialog.</dd>
      </dl></div></Dialog>
  </>;
}
