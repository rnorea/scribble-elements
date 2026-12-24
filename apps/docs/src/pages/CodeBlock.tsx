import { useEffect, useMemo, useState } from "react";
import { Icon } from "../components/Icon";
import Prism from "prismjs";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-bash";
import "./code.css";

export function Highlight({
  code,
  language = "tsx",
}: {
  code: string;
  language?: string;
}) {
  const html = useMemo(
    () =>
      Prism.highlight(
        code,
        Prism.languages[language] ?? Prism.languages.plain,
        language,
      ),
    [code, language],
  );
  return <span className="syntax" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function CodeBlock({ title, code }: { title: string; code: string }) {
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
      <pre tabIndex={0}>
        <span aria-hidden="true" className="line-numbers">
          {code
            .split("\n")
            .map((_, i) => i + 1)
            .join("\n")}
        </span>
        <code>
          <Highlight
            code={code}
            language={
              title.endsWith(".tsx")
                ? "tsx"
                : title.endsWith(".css")
                  ? "css"
                  : "bash"
            }
          />
        </code>
      </pre>
    </div>
  );
}
