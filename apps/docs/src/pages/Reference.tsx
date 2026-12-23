import { CodeBlock } from "./CodeBlock";
import { LiveExample } from "./LiveExample";
import { useMemo } from "react";
import { Link, Navigate, useParams, useNavigate } from "react-router";
import { Marked } from "marked";
import api from "scribble-elements/api.json";
import reference from "scribble-elements/reference.md?raw";
import { github } from "../links";
import { Sidebar, Contents } from "./Sidebar";

import { ThemeSample, Colors } from "./Components";
import {
  guideNames,
  componentPath,
  referencePath,
  componentNames,
} from "./catalog";

const guides = import.meta.glob<string>(
  "../../../../packages/scribble-elements/guides/*.md",
  { query: "?raw", import: "default", eager: true },
);

type Prop = {
  type: string;
  required: boolean;
  description?: string;
  default?: string | boolean | number;
};
type Props = Record<string, Prop>;
type ComponentInfo = { guide: string; own: Props; shared: string[] };
const components: Record<string, ComponentInfo> = api.components;

function PropsTable({ title, props }: { title: string; props: Props }) {
  if (!Object.keys(props).length) return null;
  return (
    <table className="prop-table">
      <caption>{title}</caption>
      <thead>
        <tr>
          <th>Prop</th>
          <th>Default</th>
          <th>Type and description</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(props).map(([key, prop]) => (
          <tr key={key}>
            <th scope="row">
              <code>{key}</code>
              {prop.required && <span className="required">Required</span>}
            </th>
            <td>
              {prop.default === undefined ? (
                <span aria-label="No documented default">&mdash;</span>
              ) : (
                <code>{JSON.stringify(prop.default)}</code>
              )}
            </td>
            <td>
              <code>{prop.type}</code>
              {prop.description && <p>{prop.description}</p>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
const base = github + "/blob/main/packages/scribble-elements/";
function renderGuide(markdown: string, isGuide = false) {
  const sections: { id: string; text: string }[] = [];
  // Only render the trusted Markdown bundled with the library.
  const parser = new Marked({
    async: false,
    renderer: {
      code({ text, lang }) {
        return "<!--snippet:" + lang + ":" + encodeURIComponent(text) + "-->";
      },
      heading({ depth, text, tokens }) {
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        if (depth === 2 || id === "presets-and-palette")
          sections.push({ id, text });
        return (
          "<h" +
          depth +
          ' id="' +
          id +
          '">' +
          this.parser.parseInline(tokens) +
          "</h" +
          depth +
          ">"
        );
      },
      link({ href, tokens }) {
        const url = new URL(href, isGuide ? base + "guides/" : base);
        const label = this.parser.parseInline(tokens);
        if (url.href.startsWith(base + "guides/")) {
          const component = url.pathname.split("/").pop()!.replace(/\.md$/, "");
          return '<a href="' + componentPath(component) + '">' + label + "</a>";
        }
        if (url.href.startsWith(base + "reference.md")) {
          return '<a href="' + referencePath(url.hash) + '">' + label + "</a>";
        }
        return (
          '<a target="_blank" rel="noopener noreferrer" href="' +
          url.href +
          '">' +
          this.parser.parseInline(tokens) +
          "</a>"
        );
      },
    },
  });

  const html = parser
    .parse(markdown, { async: false })
    .replace(
      /<td>(<code>[^<]+<\/code>(?:, <code>[^<]+<\/code>)+)<\/td>/g,
      (_, names: string) =>
        "<td>" +
        names.replaceAll("</code>, <code>", "</code> <code>") +
        "</td>",
    );

  return { html, sections };
}

function Markdown({ html }: { html: string }) {
  const navigate = useNavigate();
  return (
    <article
      onClick={(event) => {
        // Markdown links are HTML, so delegate unmodified internal clicks to the router.
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        const link = (event.target as Element).closest("a");
        if (
          !link ||
          link.target === "_blank" ||
          link.origin !== location.origin
        )
          return;
        event.preventDefault();
        navigate(link.pathname + link.search + link.hash);
      }}
    >
      {html.split(/<!--snippet:([\s\S]*?)-->/).map((part, i) => {
        if (i % 2 === 0)
          return (
            part && <div key={i} dangerouslySetInnerHTML={{ __html: part }} />
          );
        const [lang, source] = part.split(":");
        return (
          <CodeBlock
            key={i}
            title={lang === "css" ? "styles.css" : "Example.tsx"}
            code={decodeURIComponent(source)}
          />
        );
      })}
    </article>
  );
}

export default function Reference() {
  const { slug } = useParams();
  const name = guideNames.find(
    (item) => componentPath(item) === "/components/" + slug?.toLowerCase(),
  );
  const info = name ? components[name] : undefined;
  const guide =
    info && guides["../../../../packages/scribble-elements/" + info.guide];
  const { html, sections } = useMemo(
    () => renderGuide(guide ?? reference, !!guide),
    [guide],
  );
  const splitAt = guide ? html.indexOf('<h2 id="usage">') : -1;
  const example = guide?.match(/^```tsx\s+([\s\S]*?)^```/m)?.[1];
  const index = name ? guideNames.indexOf(name) : -1;
  if (!name && slug !== "reference")
    return <Navigate replace to="/components" />;
  return (
    <main id="main" tabIndex={-1} className="guide-layout">
      <title>{(name ?? "API reference") + " | Scribble Elements"}</title>
      <Sidebar name={name} />
      <div className="api-reference">
        <div id="overview" className="guide-tools">
          <Link to="/components">Components</Link> / {name ?? "API reference"}
          {name && componentNames.some((item) => item === name) && (
            <Link className="guide-next" to={"/playground?component=" + name}>
              Open playground &rarr;
            </Link>
          )}
        </div>
        {splitAt > 0 && name && example ? (
          <>
            <Markdown html={html.slice(0, splitAt)} />
            <LiveExample key={name} name={name} source={example} />
            <Markdown html={html.slice(splitAt)} />
          </>
        ) : (
          <Markdown html={html} />
        )}

        <div key={name} id="api-props">
          {guide && info && (
            <>
              <PropsTable title="Component props" props={info.own} />
              {info.shared.length > 0 && (
                <details>
                  <summary>Shared drawing props ({info.shared.length})</summary>
                  <PropsTable
                    title="SketchOptions"
                    props={Object.fromEntries(
                      info.shared.map((key) => [
                        key,
                        (api.shared as Props)[key],
                      ]),
                    )}
                  />
                </details>
              )}
            </>
          )}
        </div>
        {name && (
          <nav className="siblings" aria-label="Other components">
            {[index - 1, index + 1].map(
              (i) =>
                guideNames[i] && (
                  <Link key={i} to={componentPath(guideNames[i])}>
                    {i < index ? "← " : ""}
                    {guideNames[i]}
                    {i > index ? " →" : ""}
                  </Link>
                ),
            )}
          </nav>
        )}
      </div>
      <nav className="toc" aria-label="On this page">
        <strong>On this page</strong>
        <Link to="#overview">Overview</Link>
        {guide && <Link to="#preview">Preview</Link>}
        {sections.map(({ id, text }) => (
          <Link key={id} to={"#" + id}>
            {text}
          </Link>
        ))}
        {guide &&
          info &&
          (info.shared.length > 0 || Object.keys(info.own).length > 0) && (
            <Link to="#api-props">Props</Link>
          )}
      </nav>
    </main>
  );
}

// Reuse the package reference so styling examples have a single source.
const styleMarkdown = reference
  .split(/(?=^## )/m)
  .filter((section) =>
    /^## (Theme and drawing options|CSS customization)\s/.test(section),
  )
  .join("\n");
const styling = renderGuide(styleMarkdown);

export function Styling() {
  return (
    <main id="main" tabIndex={-1} className="docs-page guide-layout">
      <Contents
        title="Styling"
        sections={[
          { id: "themes", text: "Drawing styles" },
          { id: "colors", text: "Colors" },
          ...styling.sections,
        ]}
      />
      <title>Styling | Scribble Elements</title>

      <div className="reading">
        <h1>Styling</h1>
        <p>Try a drawing style, choose colors and set defaults for your app.</p>
        <ThemeSample />
        <Colors />
        <div className="api-reference">
          <Markdown html={styling.html} />
        </div>
      </div>
    </main>
  );
}
