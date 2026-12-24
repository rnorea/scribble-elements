import { createRoot } from "react-dom/client";
import { useEffect, useLayoutEffect, useRef } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  ScrollRestoration,
  useLocation,
  useNavigationType,
  Link,
  Navigate,
} from "react-router";
import "./styles/base.css";
import "./styles/navigation.css";
import "./pages/home/landing.css";
import "./pages/docs.css";
import "./pages/reference.css";
import { DocsHeader } from "./components/DocsHeader";
import { Components } from "./pages/Components";
import { componentPath, referencePath } from "./pages/catalog";
import { Home } from "./pages/home/Landing";

function Website() {
  const { pathname, search, hash } = useLocation();
  const navigation = useNavigationType();
  const path = pathname.replace(/\/$/, "") || "/";
  const playground = path === "/playground";
  const previousPath = useRef(path);

  useLayoutEffect(() => {
    if (previousPath.current === path || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const main = document.getElementById("main");
    const content = main?.querySelector<HTMLElement>(
      ":scope > :is(.reading, .api-reference, .landing-catalog)",
    ) ?? main;
    if (!content) return;

    const fromHome = previousPath.current === "/";
    const animation = content.animate(
      [
        {
          opacity: 0,
          transform: playground ? "scale(0.99)" : fromHome ? "translateY(8px)" : "none",
        },
        { opacity: 1, transform: "none" },
      ],
      { duration: playground ? 200 : fromHome ? 220 : 150, easing: "ease-out" },
    );
    return () => animation.cancel();
  }, [path, playground]);

  useEffect(() => {
    const withinPlayground = playground && previousPath.current === path;
    previousPath.current = path;

    if (navigation !== "POP" && (!withinPlayground || hash)) {
      const target = document.getElementById(hash.slice(1) || "main");
      if (target) {
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
      }
    }
  }, [path, playground, search, hash, navigation]);
  return (
    <div id="top" className="notebook" data-playground={playground}>
      <Link className="notebook-skip" to={{ search, hash: "#main" }}>
        Skip to content
      </Link>
      <DocsHeader />
      <Outlet />
      {/* Fresh deep links share the router's default key. Keep their scroll positions separate. */}
      <ScrollRestoration
        getKey={({ key, pathname, search, hash }) =>
          key === "default" ? pathname + search + hash : key
        }
      />
    </div>
  );
}

const oldSections: Record<string, string> = {
  "#components": "/components",
  "#get-started": "/getting-started",
  "#installation": "/getting-started#installation",
  "#usage": "/getting-started#usage",
  "#themes": "/styling",
  "#styling": "/styling",
  "#colors": "/styling#colors",
};

function LandingRoute() {
  const { hash } = useLocation();
  return oldSections[hash] ? (
    <Navigate replace to={oldSections[hash]} />
  ) : (
    <Home />
  );
}

function LegacyReference() {
  const { search, hash } = useLocation();
  const name = new URLSearchParams(search).get("component");
  return (
    <Navigate
      replace
      to={name ? componentPath(name) + hash : referencePath(hash)}
    />
  );
}

const router = createBrowserRouter([
  {
    Component: Website,
    HydrateFallback: () => <p role="status">Loading Scribble Elements...</p>,
    children: [
      { index: true, Component: LandingRoute },
      {
        path: "getting-started",
        lazy: async () => ({
          Component: (await import("./pages/home/SetupGuide")).SetupGuide,
        }),
      },
      { path: "components", Component: Components },
      { path: "reference", Component: LegacyReference },
      {
        path: "styling",
        lazy: async () => ({
          Component: (await import("./pages/Reference")).Styling,
        }),
      },
      {
        path: "components/:slug",
        lazy: async () => ({
          Component: (await import("./pages/Reference")).default,
        }),
      },
      {
        path: "playground",
        lazy: async () => ({
          Component: (await import("./pages/playground/Playground")).Playground,
        }),
      },
      { path: "*", Component: Home },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />,
);
