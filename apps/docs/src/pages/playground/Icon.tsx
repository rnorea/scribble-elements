import { SketchIcon } from "scribble-elements";

const shapes = {
  button: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M8 12h8" />
    </>
  ),
  checkbox: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M3 10h18" />
    </>
  ),
  sliders: (
    <>
      <path d="M3 7h6m4 0h8M3 17h10m4 0h4" />
      <circle cx="11" cy="7" r="2" />
      <circle cx="15" cy="17" r="2" />
    </>
  ),
  dice: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path
        d="M7 7h.01M17 7h.01M12 12h.01M7 17h.01M17 17h.01"
        strokeWidth="3"
      />
    </>
  ),
  copy: (
    <>
      <rect x="8" y="8" width="12" height="13" rx="2" />
      <path d="M16 8V4H4v12h4" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  next: <path d="m9 6 6 6-6 6" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="5.5" />
      <path d="m15 15 5 5" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  grid: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
    </>
  ),
  moon: <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />,
  field: <path d="M4 6h16v12H4zM8 10v4" />,
  list: <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />,
  chart: <path d="M4 4v16h16M9 15v-4m5 4V7m5 8v-6" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  book: (
    <>
      <path d="M3 4h6q3 0 3 3 0-3 3-3h6v15h-6q-3 0-3 2 0-2-3-2H3zM12 7v14" />
    </>
  ),
};
export function Icon({
  name,
  size = 16,
}: {
  name: keyof typeof shapes | "arrow" | "code" | "check" | "reset";
  size?: number;
}) {
  if (
    name === "arrow" ||
    name === "code" ||
    name === "check" ||
    name === "reset"
  ) {
    return (
      <SketchIcon
        name={name === "arrow" ? "arrow-right" : name}
        size={size}
        stroke="currentColor"
        roughness={0.45}
        seed={7}
      />
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  );
}
