import { dot, part } from "./parts";

export const generalIcons = {
  menu: [
    part("top", "M4 6 H20", { origin: "12px 6px", activeTransform: "translateY(6px) rotate(45deg)" }),
    part("middle", "M4 12 H20", { activeOpacity: 0 }),
    part("bottom", "M4 18 H20", { origin: "12px 18px", activeTransform: "translateY(-6px) rotate(-45deg)" })
  ],
  "more-horizontal": [4, 12, 20].map(x => part("dot-" + x, dot(x, 12), { closed: true })),
  "more-vertical": [4, 12, 20].map(y => part("dot-" + y, dot(12, y), { closed: true })),
  close: [part("cross", "M6 6 L18 18 M18 6 L6 18", { activeTransform: "rotate(90deg)" })],
  calendar: [
    part("frame", "M4 7 Q4 5 6 5 H18 Q20 5 20 7 V19 Q20 21 18 21 H6 Q4 21 4 19 Z"),
    part("details", "M8 3 V8 M16 3 V8 M4 11 H20")
  ],
  clock: [
    part("frame", "M20 12 A8 8 0 1 1 4 12 A8 8 0 1 1 20 12 Z"),
    part("hands", "M12 7 V12 L15 14")
  ],
  "chevron-down": [part("chevron", "M5 9 L12 16 L19 9", { activeTransform: "rotate(180deg)" })],
  "chevron-right": [part("chevron", "M9 5 L16 12 L9 19", { activeTransform: "rotate(90deg)" })],
  plus: [part("horizontal", "M5 12 H19"), part("vertical", "M12 5 V19", { activeTransform: "scaleY(0)", activeOpacity: 0 })],
  minus: [part("horizontal", "M5 12 H19")],
  check: [part("check", "M4 12 L9 17 L20 6")],
  "arrow-right": [part("arrow", "M4 12 H20 M14 6 L20 12 L14 18", { activeTransform: "rotate(180deg)" })],
  search: [part("outline", "M17 10 A7 7 0 1 1 3 10 A7 7 0 1 1 17 10 Z M15 15 L21 21")],
  heart: [part("heart", "M12 20 C9 17 3 13 3 8 Q3 4 7 4 Q10 4 12 7 Q14 4 17 4 Q21 4 21 8 C21 13 15 17 12 20 Z", { closed: true })],
  play: [
    part("triangle", "M7 4 L20 12 L7 20 Z", { closed: true, activeOpacity: 0, activeTransform: "scale(.8)" }),
    part("pause-left", "M6 5 H9 V19 H6 Z", { closed: true, restOpacity: 0 }),
    part("pause-right", "M15 5 H18 V19 H15 Z", { closed: true, restOpacity: 0 })
  ]
} as const;
