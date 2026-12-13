import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import "scribble-elements/style.css";
import "./pages/home/landing.css";
import { DocsHeader } from "./components/DocsHeader";
import { Home } from "./pages/home/Landing";
import { Components } from "./pages/Components";
import { WebsitePlayground } from "./pages/playground/WebsitePlayground";

function Website() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener("hashchange", update);
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return <div className="notebook">
    <a className="notebook-skip" href="#main">Skip to content</a>
    <DocsHeader active={path === "/" ? "/" + hash : path} />
    {path === "/playground" ? <div className="docs-playground"><WebsitePlayground /></div> :
      path === "/components" ? <Components /> : <Home />}
  </div>;
}
createRoot(document.getElementById("root")!).render(<Website />);
