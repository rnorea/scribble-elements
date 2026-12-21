import { useEffect, useState } from "react";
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

const example =
  'import { Button } from "scribble-elements";\n\nexport function App() {\n  return <Button fill="mint">Save</Button>;\n}';
const repoPattern =
  /^https:\/\/github\.com\/([a-z0-9-]+\/[a-z0-9_][a-z0-9_.-]*)\/?$/i;

export function SetupGuide() {
  const configured = import.meta.env.VITE_GITHUB_URL || "";
  const repo = configured.trim().match(repoPattern)?.[1];
  const clone = repo
    ? "git clone https://github.com/" +
      repo +
      " scribble-elements\ncd scribble-elements"
    : 'git clone "REPOSITORY_URL" scribble-elements\ncd scribble-elements';

  return (
    <section
      className="landing-detail setup-guide"
      id="get-started"
      aria-labelledby="start-title"
    >
      <div>
        <h2 id="start-title">Get started</h2>
        <p>
          Run Scribble Elements locally with Git, npm and Node.js 22.12 or
          later.
        </p>
      </div>
      <ol>
        <li>
          <div>
            <h3>Clone the repository</h3>
            <p>
              {repo ? (
                <>
                  Open <a href={configured}>Scribble Elements on GitHub</a> and
                  run these commands in your terminal.
                </>
              ) : (
                <>
                  Open the Scribble Elements repository on GitHub. Choose{" "}
                  <strong>Code &rarr; HTTPS</strong> and copy the link. In your
                  terminal, replace <code>REPOSITORY_URL</code> with that link
                  before running the commands.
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
            running while you work.
          </p>
          <CodeBlock title="Terminal" code="npm run dev" />
        </li>
        <li>
          <h3>Try a button</h3>
          <p>
            In the <a href="/playground?component=Button">playground</a>, select
            Button and try a different fill. Here is how to render one in a
            React app that uses the library.
          </p>
          <CodeBlock title="App.tsx" code={example} />
        </li>
      </ol>
    </section>
  );
}
