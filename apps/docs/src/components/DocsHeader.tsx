import { useEffect, useRef, useState, type ReactNode } from "react";
import { SketchIcon } from "scribble-elements";

import { github, version } from "../links";

function LibraryLogo() {
  return (
    <img
      className="notebook-monogram"
      src="/palette.svg"
      width="38"
      height="38"
      alt=""
      draggable={false}
    />
  );
}

const navItems = [
  { label: "Components", href: "/#components" },
  { label: "Styling", href: "/#themes" },
  { label: "Tech", href: "/#tech" },
  { label: "Get started", href: "/#get-started" },
];

const shortcuts = [
  { label: "Back to top", href: "#top" },
  ...navItems,
  { label: "Playground", href: "/playground" },
  { label: "GitHub", href: github },
];

const inset = 12;
const size = 56;
function bounds() {
  return {
    right: document.documentElement.clientWidth - size - inset,
    bottom: innerHeight - size - inset,
  };
}

function dock(x: number, y: number) {
  const { right, bottom } = bounds();
  x = Math.max(inset, Math.min(x, right));
  y = Math.max(inset, Math.min(y, bottom));
  const nearest = Math.min(x - inset, right - x, y - inset, bottom - y);
  if (nearest === x - inset) x = inset;
  else if (nearest === right - x) x = right;
  else y = nearest === y - inset ? inset : bottom;
  return { x, y };
}

function FloatingNav() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [point, setPoint] = useState(() =>
    dock(bounds().right, innerHeight * 0.7),
  );
  const root = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const moved = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting);
      if (entry.isIntersecting) setOpen(false);
    });
    observer.observe(document.getElementById("top")!);
    const resize = () => setPoint((p) => dock(p.x, p.y));
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("resize", resize);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, []);

  if (!visible) return null;
  const above = point.y > bounds().bottom / 2;
  const space = above ? point.y : innerHeight - point.y - size;
  return (
    <nav
      className="floating-nav"
      aria-label="Quick navigation"
      ref={root}
      style={{ left: point.x, top: point.y }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}
    >
      <button
        type="button"
        ref={button}
        aria-expanded={open}
        aria-controls="quick-links"
        aria-label="Navigation menu"
        title="Click for navigation or drag to move"
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          moved.current = false;
          drag.current = {
            x: e.clientX - point.x,
            y: e.clientY - point.y,
            id: e.pointerId,
          };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const grab = drag.current;
          if (!grab || grab.id !== e.pointerId) return;
          const x = e.clientX - grab.x,
            y = e.clientY - grab.y;
          if (!moved.current && Math.hypot(x - point.x, y - point.y) < 5)
            return;
          moved.current = true;
          setOpen(false);
          const { right, bottom } = bounds();
          setPoint({
            x: Math.max(inset, Math.min(right, x)),
            y: Math.max(inset, Math.min(bottom, y)),
          });
        }}
        onLostPointerCapture={() => {
          drag.current = null;
          setPoint((p) => dock(p.x, p.y));
        }}
        onClick={(e) => {
          if (!e.detail || !moved.current) setOpen(!open);
        }}
      >
        <LibraryLogo />
      </button>
      <div
        id="quick-links"
        hidden={!open}
        style={{
          [above ? "bottom" : "top"]: size + 8,
          left: Math.min(0, bounds().right + size - point.x - 200),
          maxHeight: space - 20,
        }}
      >
        {shortcuts.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target={
              link.href.startsWith("/#") || link.href === "#top"
                ? "_self"
                : "_blank"
            }
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function DocsHeader({
  active,
  actions,
}: {
  active: string;
  actions?: ReactNode;
}) {
  const [hash, setHash] = useState(window.location.hash);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const sectionHash =
    hash === "#styling" || hash === "#colors" ? "#themes" : hash;
  const sectionHref =
    active === "/"
      ? navItems.find(({ href }) => href === "/" + sectionHash)?.href
      : undefined;
  const current = sectionHref ?? active;

  return (
    <header className="notebook-header" id="top">
      <nav
        className="notebook-nav"
        aria-label="Main"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setOpen(false);
        }}
        onKeyDown={(event) => {
          if (open && event.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <a className="notebook-brand" href="#top" target="_self">
          <LibraryLogo />
          Scribble Elements
          <span className="library-version">v{version}</span>
        </a>
        {!actions && (
          <button
            type="button"
            ref={toggle}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(!open)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M2 5H18" />
                <path d="M2 10H18" />
                <path d="M2 15H18" />
              </g>
            </svg>
          </button>
        )}
        <div
          id="site-menu"
          className={actions ? "nav-actions" : "site-menu"}
          data-open={open}
          onClick={(event) => {
            if ((event.target as Element).closest("a")) setOpen(false);
          }}
        >
          {!actions && (
            <ul className="notebook-links">
              {navItems.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_self"
                    aria-current={
                      current === href
                        ? href.includes("#")
                          ? "location"
                          : "page"
                        : undefined
                    }
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <div className="notebook-nav-tools">
            {actions ?? (
              <a className="notebook-source" href="/playground">
                Playground <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
        {!actions && (
          <a
            className="nav-github"
            aria-label="GitHub"
            title="GitHub"
            href={github}
          >
            <SketchIcon
              name="github"
              size={28}
              variant="filled"
              fill="currentColor"
              fillStyle="solid"
              stroke="currentColor"
              strokeWidth={0.35}
              roughness={0.12}
              seed={17}
            />
          </a>
        )}
      </nav>
      {!actions && <FloatingNav />}
    </header>
  );
}
