# Calendar

Calendar displays a month grid inline so users can browse dates and select one directly. Use [DateInput](./DateInput.md) for a compact form field that opens the same calendar on demand.

Accepts `value` (`Date | null`), `defaultValue`, `defaultMonth`, `minDate`, `maxDate`, `locale`, and `onChange(date)`.

## Usage

```tsx
import { Calendar } from "scribble-elements";

export function Example() {
  return <Calendar defaultValue={new Date()} />;
}
```

## Props and source

- [Implementation](../src/components/Calendar.tsx) and [CalendarProps](../src/components/Calendar.tsx)
- [Shared drawing options](../reference.md#theme-and-drawing-options) and [theme types](../src/theme/theme.tsx). Only options supported by the component affect its drawing.
- [All guides](../reference.md#usage-guides)
