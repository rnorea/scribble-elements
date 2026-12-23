import { Contents } from "../Sidebar";
import "./setup.css";
import { Link } from "react-router";
import { github, version } from "../../links";
import { useState } from "react";
import { Button, SketchProvider } from "scribble-elements";
import { CodeBlock } from "../CodeBlock";
const example = `import { useState } from "react";
import { Button, SketchProvider } from "scribble-elements";

export function SketchCounter() {
  const [count, setCount] = useState(0);

  return (
    <SketchProvider theme="pencil">
      <Button fill="mint" seed={7} onClick={() => setCount(count + 1)}>
        Clicks: {count}
      </Button>
    </SketchProvider>
  );
}`;
export function SetupGuide() {
  const [count, setCount] = useState(0);
  const clone = `git clone ${github}.git\ncd scribble-elements`;

  return (
    <main id="main" tabIndex={-1} className="docs-page guide-layout">
      <Contents
        title="Get started"
        sections={[
          { id: "get-started", text: "Local setup" },
          { id: "clone", text: "Clone repository" },
          { id: "build", text: "Build library" },
          { id: "run", text: "Start docs" },
          { id: "installation", text: "Installation" },
          { id: "usage", text: "First component" },
        ]}
      />
      <title>Get started | Scribble Elements</title>

      <div className="reading">
        <section
          className="landing-detail setup-guide"
          id="get-started"
          aria-labelledby="start-title"
        >
          <div>
            <h1 id="start-title">Getting started</h1>
            <p>
              Run the docs and playground locally with Git, npm, and Node.js
              20.19+ on the 20.x line or Node.js 22.12+.
            </p>
          </div>
          <ol>
            <li>
              <div>
                <h3 id="clone">Clone the repository</h3>
                <p>
                  Open{" "}
                  <a href={github} target="_blank" rel="noopener noreferrer">
                    Scribble Elements on GitHub
                  </a>{" "}
                  and run these commands in your terminal.
                </p>
              </div>
              <CodeBlock title="Terminal" code={clone} />
            </li>
            <li>
              <h3 id="build">Install dependencies and build</h3>
              <p>
                Stay in the new folder. npm installs the workspace packages and
                builds the library.
              </p>
              <CodeBlock
                title="Terminal"
                code={"npm ci\nnpm run build -w scribble-elements"}
              />
            </li>
            <li>
              <h3 id="run">Start the docs site</h3>
              <p>
                Open the local URL Vite prints in your terminal. Leave the
                server running while you work. Select{" "}
                <Link to="/playground">Playground</Link> to edit a component and
                copy its JSX.
              </p>
              <CodeBlock title="Terminal" code="npm run dev" />
            </li>
          </ol>
        </section>
        <section
          className="landing-detail setup-guide"
          id="installation"
          aria-labelledby="installation-title"
        >
          <div>
            <h2 id="installation-title">Installation</h2>
            <p>
              The package is private. To use it in another React app, complete
              steps 1 and 2 above. You can skip the docs server.
            </p>
          </div>
          <ol>
            <li>
              <h3>Pack the library</h3>
              <p>
                Run this command from the repository root to create a local
                archive.
              </p>
              <CodeBlock
                title="Repository"
                code="npm pack -w scribble-elements"
              />
            </li>
            <li>
              <h3>Install the archive</h3>
              <p>
                In your React app directory, replace the example path with the
                location of your <code>.tgz</code> file.
              </p>
              <CodeBlock
                title="React app"
                code={`npm install /path/to/scribble-elements-${version}.tgz`}
              />
            </li>
          </ol>
        </section>
        <section
          className="landing-detail usage-guide"
          id="usage"
          aria-labelledby="usage-title"
        >
          <div>
            <h2 id="usage-title">Usage</h2>
            <p>
              Use React and React DOM 18 or 19 with a bundler that handles CSS
              imports. The package loads its stylesheet automatically.
            </p>
            <p>
              Save the example as <code>SketchCounter.tsx</code>, then import
              and render <code>&lt;SketchCounter /&gt;</code> in your app.
            </p>
            <div className="usage-preview">
              <SketchProvider theme="pencil">
                <Button
                  fill="mint"
                  seed={7}
                  onClick={() => setCount(count + 1)}
                >
                  Clicks: {count}
                </Button>
              </SketchProvider>
            </div>
          </div>
          <CodeBlock title="SketchCounter.tsx" code={example} />
        </section>
        <Link className="guide-next" to="/components">
          Browse components &rarr;
        </Link>
      </div>
    </main>
  );
}
