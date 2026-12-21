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
