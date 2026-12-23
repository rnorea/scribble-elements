import { useRef, useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { guideGroups, guideNames, componentPath } from "./catalog";

export function Contents({
  title,
  sections,
}: {
  title: string;
  sections: { id: string; text: string }[];
}) {
  const { hash } = useLocation();
  const [activeId, setActiveId] = useState(() => hash.slice(1) || sections[0]?.id);

  useEffect(() => {
    const headings = sections
      .map(({ id }) => document.getElementById(id))
      .filter((heading) => heading !== null);
    const firstId = headings[0]?.id;
    if (!firstId) return;

    headings.reverse();
    const viewport = document.documentElement;
    let frame: number;

    function updateActiveSection() {
      const scrollPadding =
        parseFloat(getComputedStyle(viewport).scrollPaddingTop) || 0;
      const atBottom =
        window.scrollY > 0 &&
        window.scrollY + viewport.clientHeight >= viewport.scrollHeight - 1;
      const active = atBottom
        ? headings[0]
        : headings.find(
            (heading) => heading.getBoundingClientRect().top <= scrollPadding + 1,
          );
      setActiveId(active?.id ?? firstId);
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveSection);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [hash, sections]);

  return (
    <aside className="guide-sidebar local-contents">
      <nav aria-label={title + " sections"}>
        <strong>{title}</strong>
        {sections.map(({ id, text }) => (
          <Link
            key={id}
            to={"#" + id}
            aria-current={activeId === id ? "location" : undefined}
          >
            {text}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
export function Sidebar({ name }: { name?: string }) {
  const [search, setSearch] = useState("");
  const query = search.toLowerCase().replace(/[\s-]/g, "");
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const current = nav.current?.querySelector<HTMLElement>("[aria-current]");
    const list = nav.current;
    if (current && list && current.offsetHeight) {
      const top = current.offsetTop;
      if (
        top < list.scrollTop ||
        top + current.offsetHeight > list.scrollTop + list.clientHeight
      )
        list.scrollTop = top - list.clientHeight / 2;
    }
  }, [name, query]);
  return (
    <aside className="guide-sidebar">
      <nav className="foundations" aria-label="Documentation">
        <strong>Components</strong>
        <NavLink end to="/components">
          Overview
        </NavLink>
        <NavLink to="/components/reference">API reference</NavLink>
      </nav>
      <input
        type="search"
        aria-label="Filter guides"
        placeholder="Filter guides"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <nav ref={nav} aria-label="Component guides">
        {guideGroups.map((group) => {
          const matches = group.items.filter((item) =>
            item.toLowerCase().includes(query),
          );
          if (!matches.length) return null;
          return (
            <div key={group.name}>
              <strong>{group.name}</strong>
              {matches.map((item) => (
                <NavLink key={item} to={componentPath(item)}>
                  {item}
                </NavLink>
              ))}
            </div>
          );
        })}
        {!guideNames.some((item) => item.toLowerCase().includes(query)) && (
          <p role="status">No matching guides.</p>
        )}
      </nav>
    </aside>
  );
}
