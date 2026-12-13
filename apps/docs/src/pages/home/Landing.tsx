import { useState } from "react";
import rough from "roughjs";
import { Button, Card, Checkbox, Container, Progress, SketchIcon, Switch } from "scribble-elements";
const pen = rough.generator();
const ink = { seed: 31, stroke: "#342c25", strokeWidth: 1.4, roughness: 1.2 };
const hatch = pen.ellipse(263, 211, 486, 319, {
  ...ink, stroke: "none", fill: "#a781cc", fillStyle: "hachure", hachureAngle: -25, hachureGap: 8, fillWeight: 2.1
});
const crown = pen.polygon([[389, 60], [374, 26], [402, 36], [412, 7], [432, 35], [456, 13], [447, 53]], {
  ...ink, fill: "#f8d471", fillStyle: "hachure", hachureGap: 4
});
const accent = pen.path("M22 94l-12-5m18-8L20 66m454 242 13 3m-18 7 6 14M110 44l11-4m-7-5 4 14", ink);

function SketchPaths({ shapes }: { shapes: ReturnType<typeof pen.path>[] }) {
  return shapes.flatMap(shape => pen.toPaths(shape)).map((path, index) =>
    <path key={index} {...path} strokeLinecap="round" strokeLinejoin="round" />);
}

function SketchCollage() {
  const [marked, setMarked] = useState(true);
  const [grid, setGrid] = useState(true);
  return <div className="sketch-collage">
    <svg className="collage-ink" viewBox="0 0 520 405" aria-hidden="true"><SketchPaths shapes={[hatch, crown, accent]} /></svg>
    <Card className="collage-window collage-back" shape="rounded" fill="#fff9ec" seed={46} roughness={2}>
      <div className="window-toolbar" aria-hidden="true"><i /><i /><i /></div>
      <svg className="mountain-sketch" viewBox="0 0 240 125" aria-hidden="true">
        <SketchPaths shapes={[
          pen.path("M6 112 73 37l56 62 34-42 71 54Z", { ...ink, fill: "#f4c26c", fillStyle: "hachure", hachureGap: 6 }),
          pen.ellipse(182, 30, 26, 24, ink)
        ]} />
      </svg>
    </Card>
    <Card className="collage-window collage-front" shape="rounded" fill="#fff9ec" seed={16} roughness={1.9}>
      <div className="window-toolbar" aria-hidden="true"><i /><i /><i /></div>
      <Checkbox checked={marked} onChange={event => setMarked(event.target.checked)} fill="#f8d471" seed={13}>Sketch complete</Checkbox>
      <Progress value={marked ? 78 : 35} aria-label="Sketch progress" fill="#b99ad9" seed={8} />
    </Card>
    <Button className="collage-button" shape="rounded" fill="#f9d777" fillPreset="hachureDense" fillWeight={1.2} seed={19} onClick={() => setMarked(value => !value)}>Sketch it</Button>
    <Card className="collage-switch" shape="rounded" fill="#fff9ec" seed={54}>
      <Switch checked={grid} onChange={event => setGrid(event.target.checked)} fill="#e5b8b4" seed={4}>Grid</Switch>
    </Card>
    <span className="collage-paper" data-grid={grid} aria-hidden="true" />
  </div>;
}

const notes = [
  {
    title: "Components", text: "Buttons, inputs, charts, and more with hand-drawn outlines.", icon: "cube",
    color: "#efd0cc", href: "/components", seed: 83, fillPreset: "hachureDense", edges: { top: { amplitude: 3 }, bottom: { amplitude: 4 } }
  },
  {
    title: "Make it yours", text: "Set the ink, shapes, fills, and strokes from a shared theme.", icon: "palette",
    color: "#e6d8f2", href: "/components#themes", seed: 347, fillPreset: "crossHatch", edges: { left: { amplitude: 5 }, right: { amplitude: 3 } }
  },
  {
    title: "Build with React", text: "Start from the source and try the live playground.", icon: "code",
    color: "#f7e3a3", href: "#get-started", seed: 911, fillPreset: "dots", edges: { bottom: { amplitude: 6, spacing: 13 } }
  }
] as const;
export function Home() {
  return <main id="main">
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="hero-copy">
          <h1 id="landing-title">UI components<br />with a <em>human touch.</em></h1>
          <p>A React component library with hand-drawn lines, sketched fills, and a little room for imperfection.</p>
          <div className="hero-actions">
            <a className="sketch-link sketch-link-primary" href="#get-started">Get started</a>
            <a className="sketch-link" href="/components">Browse components</a>
          </div>
        </div>
        <SketchCollage />
      </section>
      <section className="landing-notes" id="components" aria-label="Explore Scribble Elements">
        {notes.map(note => <Container key={note.title} className="landing-note" fill={note.color} fillPreset={note.fillPreset}
          fillWeight={.8} edges={note.edges} roughness={2} seed={note.seed}>
          <a href={note.href}><SketchIcon name={note.icon} size={22} ink="currentColor" seed={31} /><h2>{note.title}</h2><p>{note.text}</p></a>
        </Container>)}
      </section>
      <section className="landing-detail" id="get-started">
        <div><h2>Get started</h2><p>From the repository folder, install dependencies and start the Vite server. This starts the docs website.</p></div>
        <pre><code>{"npm ci\nnpm run dev"}</code></pre>
      </section>
      <section className="landing-detail"><h2>Minimal usage</h2><pre><code>{'import { Button } from "scribble-elements";\nimport "scribble-elements/style.css";\n\nexport function App() {\n  return <Button>Save</Button>;\n}'}</code></pre></section>
    </main>;
}
