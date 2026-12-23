import { Link, NavLink } from "react-router";
import { useRef, useState } from "react";
import { Divider, SketchIcon } from "scribble-elements";

import { Search } from "./Search";
import { ThemeToggle } from "./ThemeToggle";
import { github } from "../links";

export function LibraryLogo() {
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

function PageLink({ href, label }: { href: string; label: string }) {
  return (
    <NavLink to={href}>
      {({ isActive }) => (
        <>
          {label}
          {isActive && (
            <Divider
              aria-hidden="true"
              className="nav-stroke"
              stroke="currentColor"
              disableMultiStroke={false}
              seed={23}
            />
          )}
        </>
      )}
    </NavLink>
  );
}
const navItems = [
  { label: "Get started", href: "/getting-started" },
  { label: "Components", href: "/components" },
  { label: "Styling", href: "/styling" },
];

export function DocsHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="notebook-header">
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
        <Link className="notebook-brand" to="/" onClick={() => setOpen(false)}>
          <LibraryLogo />
          Scribble Elements
        </Link>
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
        <div
          id="site-menu"
          className="site-menu"
          data-open={open}
          onClick={(event) => {
            if ((event.target as Element).closest("a")) setOpen(false);
          }}
        >
          <ul className="notebook-links">
            {navItems.map(({ label, href }) => (
              <li key={href}>
                <PageLink href={href} label={label} />
              </li>
            ))}
            <li className="mobile-git">
              <a href={github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
          </ul>
          <div className="notebook-nav-tools">
            <PageLink href="/playground" label="Playground" />
          </div>
        </div>
        <Search />
        <ThemeToggle />
        <a
          target="_blank"
          rel="noopener noreferrer"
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
      </nav>
    </header>
  );
}
