import { useEffect, useState, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import rough from "roughjs";
import { Button, Card, Checkbox, Container, ListItem, Progress, SketchIcon, SketchProvider, Switch, UnorderedList } from "../src";
import "./landing.css";

const pen = rough.generator();
const ink = { seed: 31, stroke: "#342c25", strokeWidth: 1.4, roughness: 1.2 };
const navItems = [
  { label: "Home", href: "#home", icon: "home" },
  { label: "Components", href: "#components", icon: "cube" },
  { label: "Playground", href: "./playground.html", icon: "code" },
  { label: "Docs", href: "#get-started", icon: "book" },
  { label: "Themes", href: "#themes", icon: "palette" }
] as const;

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

function NotebookNav() {
  const [section, setSection] = useState(window.location.hash || "#home");
  useEffect(() => {
    const updateSection = () => setSection(window.location.hash || "#home");
    window.addEventListener("hashchange", updateSection);
    return () => window.removeEventListener("hashchange", updateSection);
  }, []);
  return <nav className="notebook-nav" aria-label="Main">
    <a className="notebook-brand" href="#home">
      <Container className="brand-scribble" shape="rounded" seed={23} roughness={1.6}
        fill="citron" fillPreset="zigzagHeavy" stroke="none" elevation={3}>
        <Container shape="circle">
          <SketchIcon name="scribble" size={49} ink="currentColor" seed={17} />
        </Container>
        Scribble Elements
      </Container>
    </a>
    <UnorderedList className="nav-timeline" markerVariant="dash" orientation="horizontal">
      {navItems.map(({ label, href, icon }, index) => <ListItem key={label}>
        <a href={href} aria-current={section === href ? "location" : undefined}>
          <Container className="nav-ellipse" shape="ellipse" seed={51 + index * 19} roughness={1.6}
            fill="#edc1b5" fillPreset={section === href ? "zigzagDense" : "none"}>
            <SketchIcon name={icon} size={22} ink="currentColor" seed={31} />{label}
          </Container>
        </a>
      </ListItem>)}
    </UnorderedList>
  </nav>;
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
    title: "Components", text: "Buttons, inputs, charts, and more with hand-drawn outlines.", icon: navItems[1].icon,
    color: "#efd0cc", href: "./playground.html", seed: 83, fillPreset: "hachureDense", edges: { top: { amplitude: 3 }, bottom: { amplitude: 4 } }
  },
  {
    title: "Make it yours", text: "Set the ink, shapes, fills, and strokes from a shared theme.", icon: navItems[4].icon,
    color: "#e6d8f2", href: "#themes", seed: 347, fillPreset: "crossHatch", edges: { left: { amplitude: 5 }, right: { amplitude: 3 } }
  },
  {
    title: "Build with React", text: "Start from the source and try the live playground.", icon: navItems[2].icon,
    color: "#f7e3a3", href: "#get-started", seed: 911, fillPreset: "dots", edges: { bottom: { amplitude: 6, spacing: 13 } }
  }
] as const;
const inks = [{ name: "Graphite", color: "#342c25" }, { name: "Plum", color: "#784f91" }, { name: "Rust", color: "#a04b39" }];

function Landing() {
  const [themeInk, setThemeInk] = useState(inks[0].color);
  return <div className="notebook" id="home">
    <a className="notebook-skip" href="#landing-main">Skip to content</a>
    <NotebookNav />
    <main id="landing-main">
      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="hero-copy">
          <h1 id="landing-title">UI components<br />with a <em>human touch.</em></h1>
          <p>A React component library with hand-drawn lines, sketched fills, and a little room for imperfection.</p>
          <div className="hero-actions">
            <a className="sketch-link sketch-link-primary" href="#get-started">Get started</a>
            <a className="sketch-link" href="./playground.html">Browse components</a>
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
        <div><h2>Get started</h2><p>From the repository folder, install dependencies and start the Vite server. The playground uses the library source directly.</p></div>
        <pre><code>{"npm ci\nnpm run dev"}</code></pre>
      </section>
      <section className="landing-detail" id="themes">
        <div><h2>Try a theme</h2><p>Choose an ink color to redraw several components through one shared theme.</p>
          <div className="landing-inks" aria-label="Ink colors" role="group">
            {inks.map(({ name, color }) => <button type="button" key={name} aria-pressed={themeInk === color}
              style={{ "--sample-ink": color } as CSSProperties} onClick={() => setThemeInk(color)}>{name}</button>)}
          </div>
        </div>
        <SketchProvider theme={{ defaults: { ink: themeInk, roughness: 1.7 } }}>
          <Card className="theme-sample" fill="#fff9ec" shape="rounded" seed={73}>
            <Checkbox defaultChecked seed={14}>Show guidelines</Checkbox>
            <Switch defaultChecked seed={16}>Snap to grid</Switch>
          </Card>
        </SketchProvider>
      </section>
      <footer className="landing-footer"><span>Scribble Elements</span><a href="./playground.html">Open the playground</a></footer>
    </main>
  </div>;
}

createRoot(document.getElementById("root")!).render(<Landing />);
