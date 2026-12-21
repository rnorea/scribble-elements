import { useEffect, useState } from "react";
import { Button, SketchProvider } from "scribble-elements";
import { Icon } from "../playground/Icon";

function CodeBlock({ title, code }: { title: string; code: string }) {
  const [status, setStatus] = useState("Copy");
  useEffect(() => {
    if (status === "Copy") return;
    const timer = window.setTimeout(() => setStatus("Copy"), 2200);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Copied");
    } catch {
      setStatus("Select text to copy");
    }
  }

  return (
    <div className="guide-code">
      <div className="guide-toolbar">
        <strong>{title}</strong>
        <button type="button" onClick={copy}>
          <Icon name={status === "Copied" ? "check" : "copy"} />
          <span aria-live="polite">{status}</span>
        </button>
      </div>
      <pre>
        <code>
          {code.split("\n").map((line, index) => (
            <span className="guide-line" key={index}>
              {line
                .split(
                  /(\b(?:git|npm|cd|import|from|export|function|return)\b|"[^"]*")/g,
                )
                .map((token, i) => (i % 2 ? <b key={i}>{token}</b> : token))}
              {line === "" && "\n"}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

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
const repoPattern =
  /^https:\/\/github\.com\/([a-z0-9-]+\/[a-z0-9_][a-z0-9_.-]*)\/?$/i;

export function SetupGuide() {
  const [count, setCount] = useState(0);
  const configured = import.meta.env.VITE_GITHUB_URL || "";
  const repo = configured.trim().match(repoPattern)?.[1];
  const clone = repo
    ? "git clone https://github.com/" +
      repo +
      " scribble-elements\ncd scribble-elements"
    : 'git clone "REPOSITORY_URL" scribble-elements\ncd scribble-elements';

  return (
    <>
      <section
        className="landing-detail setup-guide"
        id="get-started"
        aria-labelledby="start-title"
      >
        <div>
          <h2 id="start-title">Getting started</h2>
          <p>
            Run the docs and playground locally with Git, npm, and Node.js
            20.19+ on the 20.x line or Node.js 22.12+.
          </p>
        </div>
        <ol>
          <li>
            <div>
              <h3>Clone the repository</h3>
              <p>
                {repo ? (
                  <>
                    Open <a href={configured}>Scribble Elements on GitHub</a>{" "}
                    and run these commands in your terminal.
                  </>
                ) : (
                  <>
                    Open the Scribble Elements repository on GitHub. Choose{" "}
                    <strong>Code &rarr; HTTPS</strong> and copy the link. In
                    your terminal, replace <code>REPOSITORY_URL</code> with that
                    link before running the commands.
                  </>
                )}
              </p>
            </div>
            <CodeBlock title="Terminal" code={clone} />
          </li>
          <li>
            <h3>Install dependencies and build</h3>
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
            <h3>Start the docs site</h3>
            <p>
              Open the local URL Vite prints in your terminal. Leave the server
              running while you work. Select{" "}
              <a href="/playground">Playground</a> to edit a component and copy
              its JSX.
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
              code="npm install /path/to/scribble-elements-0.1.0.tgz"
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
            Save the example as <code>SketchCounter.tsx</code>, then import and
            render <code>&lt;SketchCounter /&gt;</code> in your app.
          </p>
          <div className="usage-preview">
            <SketchProvider theme="pencil">
              <Button fill="mint" seed={7} onClick={() => setCount(count + 1)}>
                Clicks: {count}
              </Button>
            </SketchProvider>
          </div>
        </div>
        <CodeBlock title="SketchCounter.tsx" code={example} />
      </section>
    </>
  );
}
