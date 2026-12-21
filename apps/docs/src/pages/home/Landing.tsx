import { website, version } from "../../links";
import { useState } from "react";
import { Button, Card, Checkbox, Progress } from "scribble-elements";
import { Icon } from "../playground/Icon";
import { SetupGuide } from "./SetupGuide";
import { ComponentPile } from "./ComponentPile";
import { Components } from "../Components";

const tasks = [
  "Sketch the layout",
  "Pick a color palette",
  "Ship the first draft",
];

function LivePreview() {
  const [checked, setChecked] = useState([true, true, false]);
  const count = checked.filter(Boolean).length;
  const complete = count === tasks.length;
  return (
    <section className="live-preview" aria-labelledby="preview-title">
      <svg
        className="doodles"
        viewBox="0 0 520 420"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          fill="#ffdf65"
          d="M49 65 60 32 70 63 102 62 76 82 86 112 59 94 32 111 42 81 16 64Z"
        />
        <path d="M17 66 100 60 33 114 61 31 87 111Z" strokeWidth="1.4" />
        <path
          stroke="#395bea"
          d="M443 75q10-15 12-26m1 36 24-17m-17 31 27-3M26 257c38 7 55 55 28 53s-6-51 39-32m-11-17 14 19-23 5"
        />
        <path fill="#ff9c98" d="M432 334c-41-49 1-60 10-32 29-33 58 3-5 40Z" />
        <path d="M433 337c-39-49-4-60 8-34 25-33 59-1-4 36" strokeWidth="1.5" />
      </svg>
      <Card
        className="preview-card"
        shape="rounded"
        fill="#fffefa"
        fillStyle="solid"
        seed={16}
        roughness={1.4}
      >
        <div className="preview-card-heading">
          <h2 id="preview-title">Launch checklist</h2>
          <span role="status">{count} / 3</span>
        </div>
        <Progress
          value={(count * 100) / tasks.length}
          aria-label="Launch progress"
          fill="#6681ff"
          seed={8}
        />
        {tasks.map((task, i) => (
          <Checkbox
            key={task}
            checked={checked[i]}
            seed={13 + i}
            fill="#a6ecc6"
            onChange={() =>
              setChecked((values) => values.map((v, j) => (j === i ? !v : v)))
            }
          >
            <span className={checked[i] ? "done" : ""}>{task}</span>
          </Checkbox>
        ))}
        <Button
          shape="rounded"
          fill="#ffda59"
          fillPreset="hachureDense"
          seed={19}
          onClick={() => setChecked(tasks.map(() => !complete))}
        >
          {complete ? "Start over" : "Complete all"}{" "}
          <Icon name={complete ? "reset" : "check"} />
        </Button>
      </Card>
    </section>
  );
}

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
    <g fill="none" stroke="#292929" strokeWidth="1.6" strokeLinecap="round">
      <path d="M3 7L31 4L33 29L6 32ZM5 5L32 6L31 30L4 31Z" />
      <path
        stroke="#ef7441"
        strokeWidth="2.5"
        d="M8 15L15 9L9 23L22 10L14 27L27 12L22 26L28 21"
      />
    </g>
  ),
  SVG: (
    <g
      transform="translate(18 18)"
      stroke="#151515"
      strokeWidth="1.6"
      fill="#ffb000"
    >
      <path d="M-4 -16H4V-10L9 -15L15 -9L10 -4H16V4H10L15 9L9 15L4 10V16H-4V10L-9 15L-15 9L-10 4H-16V-4H-10L-15 -9L-9 -15L-4 -10Z" />
      <circle r="5" fill="#151515" />
    </g>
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
  [
    "SVG",
    "Keeps drawings scalable and adds paint effects.",
    "https://developer.mozilla.org/en-US/docs/Web/SVG",
  ],
  ["Vite", "Bundles the library and runs the playground.", "https://vite.dev/"],
] as const;

export function Home() {
  return (
    <>
      <main id="main" tabIndex={-1}>
        <section className="landing-hero" aria-labelledby="landing-title">
          <div className="hero-copy">
            <h1 id="landing-title">
              React UI,{" "}
              <em>
                hand-drawn.
                <svg
                  viewBox="0 0 500 110"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    stroke="#ffda59"
                    strokeWidth="10"
                    d="M12 97Q196 80 473 92Q301 91 173 103"
                  />
                  <g transform="translate(12 0) skewX(-8)">
                    <path
                      d="M14 12L10 76C16 44 46 15 43 56L42 75
                  M92 45C73 20 44 76 65 76Q79 76 94 39L93 73
                  M111 38L110 74C125 34 142 24 142 52L144 73
                  M192 44C159 21 146 89 171 73Q188 63 196 12L194 74
                  M212 54L239 51
                  M286 44C257 18 235 89 264 73Q281 63 290 10L288 73
                  M306 37L305 74Q314 30 335 37
                  M374 44C351 21 326 77 348 76Q362 76 377 39L376 73
                  M390 38Q399 107 415 45Q425 103 440 35
                  M452 37L451 74C466 34 483 24 483 52L484 73"
                    />
                    <circle cx="500" cy="72" r="2" />
                  </g>
                </svg>
              </em>
            </h1>
            <p className="hero-description">
              Build with buttons, charts, and icons that look sketched in ink.
              Pick your colors, change the strokes, and try it all in the
              playground.
            </p>
            <div className="hero-actions">
              <a
                className="sketch-link sketch-link-primary"
                href="#get-started"
              >
                Get started <Icon name="arrow" size={20} />
              </a>
              <a className="sketch-link" href="/playground">
                <Icon name="code" size={20} /> Playground
              </a>
            </div>
          </div>
          <LivePreview />
        </section>
        <Components />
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
                <a href={url}>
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
        <SetupGuide />
      </main>
      <footer className="notebook-footer">
        <ComponentPile />
        <div className="notebook-footer-inner">
          <a href={website}>
            Scribble Elements{" "}
            <span className="library-version">v{version}</span>
          </a>
          <a href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
