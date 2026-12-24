import { Sidebar } from "./Sidebar";

import { Link } from "react-router";
import { drawingPalette } from "./drawingPalette";
import { useState, type CSSProperties } from "react";
import { Icon } from "../components/Icon";
import { guideNames, guideGroups, componentPath } from "./catalog";
import {
  Button,
  Badge,
  Card,
  Checkbox,
  Switch,
  SketchProvider,
  drawingStyles,
  colors,
  type DrawingStyle,
} from "scribble-elements";

function ButtonExample() {
  const [count, setCount] = useState(0);
  return (
    <Button
      fill="#ffda59"
      fillPreset="hachureDense"
      shape="rounded"
      seed={5}
      onClick={() => setCount((value) => value + 1)}
    >
      {count ? count + (count === 1 ? " click" : " clicks") : "Click me"}
    </Button>
  );
}

function BadgeExample() {
  const [selected, setSelected] = useState("");
  return (
    <>
      {["New", "Beta"].map((label, index) => {
        const active = selected === label;
        return (
          <button
            key={label}
            type="button"
            className="badge-choice"
            aria-pressed={active}
            onClick={() => setSelected(active ? "" : label)}
          >
            <Badge
              fill={index ? "#c5b4ff" : "#ffa59a"}
              shape="pill"
              seed={index + 1}
              fillStyle={active ? "solid" : "hachure"}
            >
              {label}
            </Badge>
          </button>
        );
      })}
    </>
  );
}

const examples = {
  Button: <ButtonExample />,
  Checkbox: (
    <Checkbox defaultChecked fill="#a6ecc6" seed={2}>
      Remember me
    </Checkbox>
  ),
  Switch: (
    <Switch defaultChecked fill="#94adff" seed={7}>
      Enabled
    </Switch>
  ),
  Badge: <BadgeExample />,
};
const drawingStyleNames = Object.keys(drawingStyles) as DrawingStyle[];

function Examples({ query = "" }: { query?: string }) {
  return (
    <div className="examples">
      {Object.entries(examples)
        .filter(([name]) => name.toLowerCase().includes(query))
        .map(([name, example]) => (
          <div key={name} className="example-card" data-component={name}>
            <div className="example-preview">{example}</div>
            <Link to={componentPath(name)} aria-label={name + " guide"}>
              {name}
              <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        ))}
    </div>
  );
}

export function Featured() {
  return (
    <section className="landing-detail">
      <div className="catalog-heading">
        <h2>Featured components</h2>
        <Link className="guide-next" to="/components">
          Browse all components &rarr;
        </Link>
      </div>
      <Examples />
    </section>
  );
}

export function Components() {
  const [search, setSearch] = useState("");
  const query = search.toLowerCase().replace(/[\s-]/g, "");
  const groups = guideGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.toLowerCase().includes(query)),
    }))
    .filter((group) => group.items.length);

  return (
    <main className="docs-page guide-layout" id="main" tabIndex={-1}>
      <Sidebar />
      <title>Components | Scribble Elements</title>
      <section
        className="landing-detail landing-catalog"
        id="components"
        aria-labelledby="components-title"
      >
        <div className="catalog-heading">
          <h1 id="components-title">
            Overview <sup>{guideNames.length}</sup>
          </h1>
          <label className="catalog-search">
            <Icon name="search" size={20} />
            <input
              type="search"
              aria-label="Search components"
              placeholder="Search components…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        </div>

        <p>
          Choose a guide for usage examples, props and source code.{" "}
          <Link to="/components/reference">Full API reference</Link>
        </p>
        <Examples query={query} />
        <div className="directory">
          {groups.map((group) => (
            <div key={group.name}>
              <h2>{group.name}</h2>
              <div>
                {group.items.map((name) => (
                  <Link key={name} to={componentPath(name)}>
                    {name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          {!groups.length && (
            <p role="status">
              No matching components.{" "}
              <button onClick={() => setSearch("")}>Clear search</button>
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

export function ThemeSample() {
  const [theme, setTheme] = useState<DrawingStyle>("none");
  const { background, sample } = drawingPalette(theme);

  return (
    <section
      className="landing-detail"
      id="themes"
      aria-labelledby="themes-title"
    >
      <div>
        <div className="catalog-heading">
          <h2 id="themes-title">Try a drawing style</h2>
        </div>
        <div className="landing-inks" aria-label="Drawing style" role="group">
          {drawingStyleNames.map((name) => {
            const preset = drawingPalette(name);
            return (
              <button
                type="button"
                key={name}
                aria-pressed={theme === name}
                style={
                  {
                    "--sample-ink": preset.sample.fill,
                    "--sample-stroke": preset.sample.stroke,
                  } as CSSProperties
                }
                onClick={() => setTheme(name)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
      <div className="landing-theme-paper" data-theme={theme}>
        <Card
          className="theme-sample"
          shape="rounded"
          seed={73}
          fill={background}
        >
          <SketchProvider theme={theme}>
            <Checkbox defaultChecked {...sample} seed={14}>
              Show guidelines
            </Checkbox>
            <Switch defaultChecked {...sample} seed={16}>
              Snap to grid
            </Switch>
            <Card {...sample}>Simple Card</Card>
          </SketchProvider>
        </Card>
      </div>
    </section>
  );
}

export function Colors() {
  const [colorStatus, setColorStatus] = useState("");
  async function copyColor(name: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setColorStatus(`Copied ${name} · ${value}`);
    } catch {
      setColorStatus(`Copy unavailable. ${name} is ${value}.`);
    }
  }

  return (
    <section
      className="landing-detail"
      id="colors"
      aria-labelledby="colors-title"
    >
      <div>
        <h2 id="colors-title">Colors</h2>
        <p>
          Use a color name in a prop like <code>fill="sky"</code> or select a
          swatch to copy its hex value.
        </p>
        <p className="color-status" role="status">
          {colorStatus}
        </p>
      </div>
      <ul className="docs-colors">
        {Object.entries(colors).map(([name, value]) => (
          <li key={name}>
            <button
              type="button"
              onClick={() => copyColor(name, value)}
              aria-label={`Copy ${name} ${value}`}
            >
              <i style={{ background: value }} aria-hidden="true" />
              <strong>{name}</strong>
              <code>{value}</code>
              <Icon name="copy" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
