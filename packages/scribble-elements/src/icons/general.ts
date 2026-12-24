import { dot, part } from "./parts";

export const generalIcons = {
  github: [
    part(
      "octocat",
      "M12 1.5 C.1 1.5 -2.4 18.1 8.5 22 Q9.4 22.3 9.4 21.4 V19.5 C5.4 20.5 6.4 17.6 4.5 16.8 Q3.6 15.9 5.2 16.3 C6.9 16.8 6.3 18.8 9.5 17.9 Q9.6 16.9 10.2 16.4 C5.5 15.9 4.1 12.2 5.4 9.4 L6.3 8.1 Q5.8 6.5 6.6 5 C7.6 4.9 9 5.7 9.8 6.2 Q12 5.6 14.2 6.2 C15 5.7 16.4 4.9 17.4 5 Q18.2 6.5 17.7 8.1 C21.1 11.7 18.9 16 13.8 16.4 Q14.7 17.1 14.7 18.6 V21.4 Q14.7 22.3 15.6 22 C26.5 18.1 23.9 1.5 12 1.5 Z",
      { closed: true },
    ),
  ],
  moon: [
    part("crescent", "M21 14 C15 17 7 10 10 3 C1 5 1 18 9 21 C14 23 20 19 21 14 Z", {
      closed: true,
    }),
  ],
  sun: [
    part("disc", "M12 8 C17.4 8 17.4 16 12 16 C6.6 16 6.6 8 12 8 Z", {
      closed: true,
    }),
    part(
      "rays",
      "M12 2 V4 M12 20 V22 M2 12 H4 M20 12 H22 M5 5 L6.5 6.5 M17.5 17.5 L19 19 M5 19 L6.5 17.5 M17.5 6.5 L19 5",
    ),
  ],
  home: [
    part("roof", "M3 10 L12 3 L21 10"),
    part("house", "M5 9 V21 H10 V14 H14 V21 H19 V9"),
  ],
  cube: [
    part("outline", "M12 2 L21 7 V17 L12 22 L3 17 V7 Z", { closed: true }),
    part("edges", "M3 7 L12 12 L21 7 M12 12 V22"),
  ],
  code: [
    part("brackets", "M8 7 L3 12 L8 17 M16 7 L21 12 L16 17"),
    part("slash", "M13 4 L11 20"),
  ],
  book: [
    part(
      "pages",
      "M12 6 C9 3 5 3 2 5 V19 C6 17 9 18 12 21 C15 18 18 17 22 19 V5 C19 3 15 3 12 6 Z",
      { closed: true },
    ),
    part("spine", "M12 6 V21"),
  ],
  sliders: [
    part("tracks", "M3 7 H9 M13 7 H21 M3 17 H13 M17 17 H21"),
    part("upper", "M9 7 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0 Z", { closed: true }),
    part("lower", "M13 17 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0 Z", { closed: true }),
  ],
  dice: [
    part("outline", "M6 3 H18 Q21 3 21 6 V18 Q21 21 18 21 H6 Q3 21 3 18 V6 Q3 3 6 3 Z"),
    ...[[7, 7], [17, 7], [12, 12], [7, 17], [17, 17]].map(([x, y]) =>
      part("pip-" + x + "-" + y, dot(x, y), { closed: true }),
    ),
  ],
  copy: [
    part("back", "M16 8 V4 H4 V16 H8"),
    part("front", "M10 8 H18 Q20 8 20 10 V19 Q20 21 18 21 H10 Q8 21 8 19 V10 Q8 8 10 8 Z", { closed: true }),
  ],
  grid: [
    part("top-left", "M4 4 H10 V10 H4 Z", { closed: true }),
    part("top-right", "M14 4 H20 V10 H14 Z", { closed: true }),
    part("bottom-left", "M4 14 H10 V20 H4 Z", { closed: true }),
    part("bottom-right", "M14 14 H20 V20 H14 Z", { closed: true }),
  ],
  list: [
    part("lines", "M8 6 H20 M8 12 H20 M8 18 H20"),
    ...[6, 12, 18].map((y) => part("bullet-" + y, dot(4, y), { closed: true })),
  ],
  chart: [
    part("axes", "M4 4 V20 H20"),
    part("bars", "M9 15 V11 M14 15 V7 M19 15 V9"),
  ],
  palette: [
    part(
      "outline",
      "M20 3 C9 2 3 8 4 15 C5 20 11 22 15 19 C17 17 14 14 17 13 C23 13 24 6 20 3 Z",
      { closed: true },
    ),
    ...[
      [8, 11],
      [12, 7],
      [17, 6],
    ].map(([x, y], index) =>
      part("paint-" + index, dot(x, y), { closed: true }),
    ),
  ],
  scribble: [
    part("mark", "M4 18 L15 2 L10 20 L22 6 L17 20 L4 7 L21 13 L3 16 L20 3"),
  ],
  menu: [
    part("top", "M4 6 H20", {
      origin: "12px 6px",
      activeTransform: "translateY(6px) rotate(45deg)",
    }),
    part("middle", "M4 12 H20", { activeOpacity: 0 }),
    part("bottom", "M4 18 H20", {
      origin: "12px 18px",
      activeTransform: "translateY(-6px) rotate(-45deg)",
    }),
  ],
  "more-horizontal": [4, 12, 20].map((x) =>
    part("dot-" + x, dot(x, 12), { closed: true }),
  ),
  "more-vertical": [4, 12, 20].map((y) =>
    part("dot-" + y, dot(12, y), { closed: true }),
  ),
  close: [
    part("cross", "M6 6 L18 18 M18 6 L6 18", {
      activeTransform: "rotate(90deg)",
    }),
  ],
  calendar: [
    part(
      "frame",
      "M4 7 Q4 5 6 5 H18 Q20 5 20 7 V19 Q20 21 18 21 H6 Q4 21 4 19 Z",
    ),
    part("details", "M8 3 V8 M16 3 V8 M4 11 H20"),
  ],
  clock: [
    part("frame", "M20 12 A8 8 0 1 1 4 12 A8 8 0 1 1 20 12 Z"),
    part("hands", "M12 7 V12 L15 14"),
  ],
  "chevron-down": [
    part("chevron", "M5 9 L12 16 L19 9", { activeTransform: "rotate(180deg)" }),
  ],
  "chevron-right": [
    part("chevron", "M9 5 L16 12 L9 19", { activeTransform: "rotate(90deg)" }),
  ],
  plus: [
    part("horizontal", "M5 12 H19"),
    part("vertical", "M12 5 V19", {
      activeTransform: "scaleY(0)",
      activeOpacity: 0,
    }),
  ],
  minus: [part("horizontal", "M5 12 H19")],
  star: [
    part(
      "star",
      "M12 2 L14.6 9 L22 9 L16 13.6 L18.3 21 L12 16.6 L5.7 21 L8 13.6 L2 9 L9.4 9 Z",
      { closed: true },
    ),
  ],
  "emphasis-lines": [part("rays", "M2 12 Q5 8 7 2 M8 16 L18 9 M11 22 L22 21")],
  "loop-arrow": [
    part("loop", "M2 5 C12 7 17 20 10 20 C4 20 8 6 21 11"),
    part("tip", "M18 6 L22 11 L16 13"),
  ],
  reset: [
    part("loop", "M4 10 A8.5 8.5 0 1 1 5 17"),
    part("tip", "M4 5 V10 H9"),
  ],
  check: [part("check", "M4 12 L9 17 L20 6")],
  "arrow-right": [
    part("arrow", "M4 12 H20 M14 6 L20 12 L14 18", {
      activeTransform: "rotate(180deg)",
    }),
  ],
  search: [
    part("outline", "M17 10 A7 7 0 1 1 3 10 A7 7 0 1 1 17 10 Z M15 15 L21 21"),
  ],
  heart: [
    part(
      "heart",
      "M12 20 C9 17 3 13 3 8 Q3 4 7 4 Q10 4 12 7 Q14 4 17 4 Q21 4 21 8 C21 13 15 17 12 20 Z",
      { closed: true },
    ),
  ],
  play: [
    part("triangle", "M7 4 L20 12 L7 20 Z", {
      closed: true,
      activeOpacity: 0,
      activeTransform: "scale(.8)",
    }),
    part("pause-left", "M6 5 H9 V19 H6 Z", { closed: true, restOpacity: 0 }),
    part("pause-right", "M15 5 H18 V19 H15 Z", {
      closed: true,
      restOpacity: 0,
    }),
  ],
} as const;
