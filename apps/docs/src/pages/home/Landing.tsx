import { useState } from "react";
import {
  SketchIcon,
  SketchProvider,
  type DrawingStyle,
} from "scribble-elements";
import { Link } from "react-router";
import { LibraryLogo } from "../../components/DocsHeader";
import { github, version } from "../../links";
import { Icon } from "../../components/Icon";
import { ComponentPile } from "./ComponentPile";
import { Featured } from "../Components";
import { SketchBoard } from "./SketchBoard";
const techMarks = {
  React: (
    <g stroke="#079bc5" strokeWidth="1.8" fill="none">
      {[0, 60, 120].map((angle) => (
        <ellipse
          key={angle}
          cx="18"
          cy="18"
          rx="16.5"
          ry="6"
          transform={"rotate(" + angle + " 18 18)"}
        />
      ))}
      <circle cx="18" cy="18" r="3" fill="#079bc5" stroke="none" />
    </g>
  ),
  TypeScript: (
    <>
      <rect x="2" y="2" width="32" height="32" rx="3" fill="#3178c6" />
      <text
        x="8"
        y="30"
        fill="white"
        fontFamily="Arial"
        fontSize="19"
        fontWeight="bold"
      >
        TS
      </text>
    </>
  ),
  "Rough.js": (
    <SketchIcon
      name="heart"
      size={36}
      variant="filled"
      fill="#fa5050"
      fillStyle="solid"
      stroke="#000"
      strokeWidth={1.5}
      roughness={0.35}
      seed={23}
    />
  ),
  Vite: (
    <>
      <defs>
        <linearGradient id="vite-mark" x2="1" y2="1">
          <stop stopColor="#48ccff" />
          <stop offset="1" stopColor="#9915ff" />
        </linearGradient>
      </defs>
      <path fill="url(#vite-mark)" d="M1 5L18 8L35 5L18 35Z" />
      <path fill="#ffcf26" d="M14 3L26 1L21 12L27 11L15 29L18 17L12 18Z" />
    </>
  ),
};

const technologies = [
  [
    "React",
    "Composes controls and handles interactions.",
    "https://react.dev/",
  ],
  [
    "TypeScript",
    "Provides typed props and editor suggestions.",
    "https://www.typescriptlang.org/",
  ],
  [
    "Rough.js",
    "Draws the uneven outlines and textured fills.",
    "https://roughjs.com/",
  ],
  ["Vite", "Bundles the library and runs the playground.", "https://vite.dev/"],
] as const;

export function Home() {
  const [style, setStyle] = useState<DrawingStyle>("none");
  return (
    <>
      <title>Scribble Elements | Hand-drawn React components</title>
      <main id="main" tabIndex={-1}>
        <section className="intro">
          <div className="release">
            <span /> v{version} &nbsp; / &nbsp; React 18 + 19
          </div>
          <h1>
            React UI,{" "}
            <em>
              hand-drawn.
              <svg aria-hidden="true" viewBox="0 0 410 28">
                <path
                  d="M6 22Q145 -1 399 11Q185 6 86 23"
                  fill="none"
                  stroke="#ffcd36"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              </svg>
            </em>
          </h1>
          <p>
            Build playful interfaces with sketchy buttons, charts, and forms.
            <br />
            Customize every stroke with React and Rough.js.
          </p>
          <div className="intro-actions">
            <Link to="/getting-started">
              Get started <Icon name="arrow-right" />
            </Link>
            <Link to="/playground">
              <Icon name="code" /> Playground
            </Link>
          </div>
        </section>
        <SketchProvider theme={style}>
          <SketchBoard drawingStyle={style} onStyleChange={setStyle} />
          <Featured />
        </SketchProvider>

        <section
          id="tech"
          className="landing-detail"
          aria-labelledby="tech-title"
        >
          <div>
            <h2 id="tech-title">Built with</h2>
            <p>The tools behind Scribble Elements.</p>
          </div>
          <ul className="tech-list">
            {technologies.map(([name, description, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 36 36"
                    aria-hidden="true"
                  >
                    {techMarks[name]}
                  </svg>
                  {name} <span aria-hidden="true">↗</span>
                </a>
                <span>{description}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <footer className="notebook-footer">
        <ComponentPile />
        <div className="notebook-footer-inner">
          <div className="footer-about">
            <Link className="notebook-brand" to="/">
              <LibraryLogo />
              Scribble Elements
            </Link>
            <p>Hand-drawn React components with customizable strokes, fills, and textures.</p>
            <small>v{version} &middot; React 18 &amp; 19</small>
          </div>
          <nav aria-label="Footer documentation">
            <strong>Documentation</strong>
            <Link to="/getting-started">Get started</Link>
            <Link to="/components">Components</Link>
            <Link to="/styling">Styling</Link>
            <Link to="/components/reference">API reference</Link>
          </nav>
          <nav aria-label="Footer project links">
            <strong>Project</strong>
            <Link to="/playground">Playground</Link>
            <Link to="#tech">Built with</Link>
            <a href={github}>GitHub <span aria-hidden="true">↗</span></a>
          </nav>
          <Link className="footer-top" to="#top">
            Back to top <span aria-hidden="true">↑</span>
          </Link>
        </div>
      </footer>
    </>
  );
}
