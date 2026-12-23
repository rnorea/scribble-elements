# TimeInput

Time field with `picker="select"` (default) or `picker="clock"`. The dropdown picker defaults to 24-hour time and the analog clock defaults to AM/PM. Set `hour12={true}` for AM/PM or `hour12={false}` for 24-hour display. The dropdown controls follow this setting. The analog clock keeps its 12-hour dial and AM/PM controls.

Set `defaultValue` for the initial selection or pair `value` with `onChange(time)` to control it. Values and form submissions always use 24-hour `HH:mm`. Set `locale` to localize the displayed time.

Use `label` and `labelPosition` for a visible `name` or supply `aria-label`. Set `name` for form submission, `id` for identification and `className` for styling. Use `placeholder` for an empty field and `disabled` to prevent interaction.

## Usage

```tsx
import { TimeInput } from "scribble-elements";

export function Example() {
  return <TimeInput label="Start" name="start" defaultValue="14:30" />;
}
```

## Props and source

- [Implementation](../src/components/TimeInput.tsx) and [TimeInputProps](../src/components/TimeInput.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
