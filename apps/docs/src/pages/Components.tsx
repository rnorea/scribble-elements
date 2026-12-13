import { useState, type CSSProperties } from "react";
import { Button, Card, Checkbox, Switch, SketchProvider, drawingStyles, colors, type DrawingStyle } from "scribble-elements";
const componentGroups = [
  ["Layout", "Card, Container, Dialog, Divider, Tabs"],
  ["Forms", "Button, Checkbox, RadioGroup, Switch, Select, TextField, TextArea, DateInput, TimeInput, Calendar"],
  ["Data and feedback", "Badge, Alert, Progress, BarChart, LineChart, PieChart, PercentagePie"],
  ["Content", "Image, OrderedList, UnorderedList, ListItem, Glyph, GlyphText, SketchIcon"]
];
const drawingStyleNames = Object.keys(drawingStyles) as DrawingStyle[];
export function Components() {
  const [theme, setTheme] = useState<DrawingStyle>("none");
  return <main id="main"><h1>Components</h1>
    <dl className="docs-catalog">{componentGroups.map(([group, names]) => <div key={group}><dt>{group}</dt><dd>{names}</dd></div>)}</dl>
    <section className="landing-detail"><div><h2>Controls and surfaces</h2><p>Try the card, checkbox, and switch below. Explore inputs, charts, icons, and lists in the <a href="/playground">playground</a>.</p></div><Card><Button>Example button</Button></Card></section>
      <section className="landing-detail" id="themes">
        <div><h2>Try a drawing style</h2>
          <div className="landing-inks" aria-label="Drawing style" role="group">
            {drawingStyleNames.map(name => {
              const preset = drawingStyles[name];
              const swatch = "roughOptions" in preset ? preset.roughOptions.stroke : "#342c25";
              return <button type="button" key={name} aria-pressed={theme === name}
                style={{ "--sample-ink": swatch } as CSSProperties} onClick={() => setTheme(name)}>{preset.label}</button>;
            })}
          </div>
        </div>
        <div className="landing-theme-paper" data-theme={theme} style={{ backgroundColor: drawingStyles[theme].background }}>
          <SketchProvider theme={theme}>
            <Card className="theme-sample" shape="rounded" seed={73}>
              <Checkbox defaultChecked seed={14}>Show guidelines</Checkbox>
              <Switch defaultChecked seed={16}>Snap to grid</Switch>
            </Card>
          </SketchProvider>
        </div>
      </section>
    <section className="landing-detail"><h2>Colors</h2><ul className="docs-colors">{Object.entries(colors).map(([name,value]) => <li key={name}><i style={{background:value}} aria-hidden="true"/>{name} <code>{value}</code></li>)}</ul></section>
  </main>;
}
