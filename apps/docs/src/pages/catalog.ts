import api from "scribble-elements/api.json";
export const componentGroups = [
  { name: "Actions", icon: "button", items: ["Button"] },
  {
    name: "Inputs",
    icon: "field",
    items: [
      "Checkbox",
      "TextField",
      "TextArea",
      "Select",
      "RadioGroup",
      "DateInput",
      "TimeInput",
      "Switch",
    ],
  },
  {
    name: "Layout",
    icon: "card",
    items: ["Card", "Container", "Divider", "Tabs"],
  },
  { name: "Feedback", icon: "check", items: ["Badge", "Alert", "Progress"] },
  {
    name: "Lists",
    icon: "list",
    items: ["OrderedList", "UnorderedList", "ListItem"],
  },
  {
    name: "Charts",
    icon: "chart",
    items: ["PieChart", "PercentagePie", "BarChart", "LineChart"],
  },
  {
    name: "Media & icons",
    icon: "grid",
    items: ["Image", "Glyph", "GlyphText", "SketchIcon"],
  },
] as const;
export type Kind = (typeof componentGroups)[number]["items"][number];
export const componentNames: Kind[] = componentGroups.flatMap((group) => [
  ...group.items,
]);

export function componentPath(name: string) {
  return (
    "/components/" + name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  );
}

export function referencePath(hash: string) {
  if (hash === "#usage-guides") return "/components";
  if (
    [
      "#theme-and-drawing-options",
      "#presets-and-palette",
      "#css-customization",
    ].includes(hash)
  )
    return "/styling" + hash;
  return "/components/reference" + hash;
}

export const guideNames = Object.keys(api.components);
const extra = guideNames.filter(
  (name) => !componentNames.some((item) => item === name),
);
export const guideGroups = [
  ...componentGroups,
  ...(extra.length ? [{ name: "More guides", items: extra }] : []),
];
