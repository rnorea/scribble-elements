import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { Icon } from "../pages/playground/Icon";
import { guideNames, componentPath } from "../pages/catalog";
const entries = [
  ["Getting started", "/getting-started"],
  ["Installation", "/getting-started#installation"],
  ["Components", "/components"],
  ["Playground", "/playground"],
  ["Styling", "/styling"],
  ["Colors", "/styling#colors"],
  ["Shared drawing props", "/styling#theme-and-drawing-options"],
  ["API reference", "/components/reference"],
  ...guideNames.map((name) => [name, componentPath(name)]),
];
export function Search() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const location = useLocation();
  function open() {
    setQuery("");
    dialog.current?.showModal();
    dialog.current?.querySelector("input")?.focus();
  }
  useEffect(() => {
    dialog.current?.close();
  }, [location]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const matches = entries.filter(
    ([title]) =>
      title.toLowerCase().includes(query.toLowerCase().replaceAll("-", "")) ||
      title
        .toLowerCase()
        .replaceAll(" ", "")
        .includes(query.toLowerCase().replaceAll(" ", "")),
  );
  return (
    <>
      <button
        className="search-launch"
        aria-label="Search documentation"
        onClick={open}
      >
        <Icon name="search" />
        <span>Search docs</span>
        <kbd>Ctrl K</kbd>
      </button>
      <dialog
        className="command"
        aria-label="Search documentation"
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div
          onKeyDown={(e) => {
            const links = [...e.currentTarget.querySelectorAll("a")];
            const i = links.indexOf(
              document.activeElement as HTMLAnchorElement,
            );
            if (e.key === "Enter" && i < 0) {
              e.preventDefault();
              links[0]?.click();
            }
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              links[
                (i + (e.key === "ArrowDown" ? 1 : -1) + links.length) %
                  links.length
              ]?.focus();
            }
          }}
        >
          <div>
            <Icon name="search" />
            <input
              type="search"
              aria-label="Search pages and components"
              placeholder="Search pages and components"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              aria-label="Close search"
              onClick={() => dialog.current?.close()}
            >
              <Icon name="close" />
            </button>
          </div>
          <section>
            {matches.map(([title, url]) => (
              <Link to={url} key={url} onClick={() => dialog.current?.close()}>
                {title}
                <Icon name="arrow" />
              </Link>
            ))}
            {!matches.length && <p>No matches. Try another name.</p>}
          </section>
        </div>
      </dialog>
    </>
  );
}
