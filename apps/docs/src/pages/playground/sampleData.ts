import { website } from "../../links";
import type { Kind } from "../catalog";

export const listItems = [
  "Sketch the outline",
  "Add color",
  "Sign the drawing",
];
export const sampleListTitle = "Drawing steps";
export const tabItems = [
  {
    value: "sketch",
    label: "Sketch",
    content: "Block out the main shapes with a light pencil.",
  },
  { value: "ink", label: "Ink", content: "Trace the lines you want to keep." },
  {
    value: "color",
    label: "Color",
    content: "Fill the larger shapes before adding details.",
  },
];
export const chartData = [
  { label: "Mon", value: 28 },
  { label: "Tue", value: 44 },
  { label: "Wed", value: 36 },
  { label: "Thu", value: 52 },
];
const chartDataProp = "data={" + JSON.stringify(chartData) + "}";
export const sampleImage = {
  src: "/palette.svg",
  alt: "Scribble Elements paint palette and brush",
  width: 196,
};
export const radioOptions = [
  { value: "pen", label: "Pen" },
  { value: "pencil", label: "Pencil" },
];
export const content: Partial<Record<Kind, string>> = {
  Button: "Push me →",
  Checkbox: "Sketch something",
  Card: "Ideas start here.",
  Select:
    '<option value="pen">Pen</option>\n  <option value="pencil">Pencil</option>',
  Badge: "Draft",
  Alert: "Your sketch was saved.",
  Switch: "Show grid",
  Container: "Field notes",
};
export const exampleProps: Partial<Record<Kind, string[]>> = {
  Checkbox: ["defaultChecked"],
  TextField: ['label="Sketch title"', 'placeholder="Untitled"'],
  TextArea: ['label="Notes"', 'placeholder="Write an idea…"'],
  Select: ['label="Tool"', 'defaultValue="pen"'],
  RadioGroup: [
    'legend="Tool"',
    'defaultValue="pen"',
    "options={" + JSON.stringify(radioOptions) + "}",
  ],
  DateInput: ['label="Date"'],
  TimeInput: ['label="Time"'],
  Switch: ["defaultChecked"],
  Progress: ['aria-label="Sketch progress"'],
  PieChart: [chartDataProp],
  BarChart: [chartDataProp],
  LineChart: [chartDataProp],
  Image: [
    `src="${new URL(sampleImage.src, website).href}"`,
    `alt="${sampleImage.alt}"`,
    `width={${sampleImage.width}}`,
  ],
};
