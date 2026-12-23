import { useEffect, useState } from "react";
import { Icon } from "../pages/playground/Icon";
export function ThemeToggle() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("scribble-mode") === "dark",
  );
  useEffect(() => {
    const mode = dark ? "dark" : "light";
    document.documentElement.dataset.mode = mode;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        "content",
        getComputedStyle(document.documentElement)
          .getPropertyValue("--page-bg")
          .trim(),
      );
    localStorage.setItem("scribble-mode", mode);
  }, [dark]);
  return (
    <button
      className="mode-toggle"
      aria-label={dark ? "Use light appearance" : "Use dark appearance"}
      onClick={() => setDark(!dark)}
    >
      <Icon name={dark ? "sun" : "moon"} size={21} />
    </button>
  );
}
