import { createRoot } from "react-dom/client";
import { lazy, Suspense, useEffect } from "react";
import "./pages/home/landing.css";
import { DocsHeader } from "./components/DocsHeader";
import { Home } from "./pages/home/Landing";
const Playground = lazy(async () => ({
  default: (await import("./pages/playground/Playground")).Playground,
}));

function Website() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const isPlayground = path === "/playground";
  useEffect(() => {
    const section = window.location.hash.slice(1);
    document
      .getElementById(section === "styling" ? "themes" : section)
      ?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <div className="notebook">
      <a className="notebook-skip" href="#main">
        Skip to content
      </a>
      {!isPlayground && <DocsHeader active={path} />}
      {isPlayground ? (
        <Suspense fallback={<p role="status">Loading playground…</p>}>
          <Playground />
        </Suspense>
      ) : (
        <Home />
      )}
    </div>
  );
}
if (/^\/components\/?$/.test(window.location.pathname)) {
  window.history.replaceState(
    window.history.state,
    "",
    "/" + window.location.search + (window.location.hash || "#components"),
  );
}
createRoot(document.getElementById("root")!).render(<Website />);
