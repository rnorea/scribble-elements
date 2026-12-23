# Development conventions

[Developer handbook](development.md) · [Architecture](architecture.md)

## Public contracts

- Match nearby TypeScript formatting and use named exports and type-only imports. Format edited code with Prettier when available. Review unrelated formatting changes separately.
- Start from the native element that provides the behavior. Preserve its attributes, handlers and ref where supported. Resolve collisions explicitly. [TextField](../packages/scribble-elements/src/components/TextField.tsx) uses [FieldProps](../packages/scribble-elements/src/internal/FieldFrame.tsx) to omit the numeric input `size` so the sketch size token can use that name.
- Keep the public type close to its implementation. Export it through the package entry. Shared contracts can live in one helper, as [DataChartProps](../packages/scribble-elements/src/internal/chart.ts) does for two charts.
- Keep behavior and form values on the control. Use theme defaults for visual settings. Check the effect of a new default on existing consumers who omit the prop.

## Rendering and accessibility

Use `splitProps` on sketch-enabled controls. Consume component-only props before spreading the remaining native attributes. Preserve user `className` and `style` alongside internal classes and state styles. Use `sc-` class names, `data-part` for internal elements and the [shared stylesheet](../packages/scribble-elements/src/styles/style.css). Keep website presentation in the docs app.

Choose a visible label when possible. Give icon-only actions an accessible name on the control. Ensure decorative artwork does not capture clicks or add a tab stop. Check that disabled and read-only behavior match the underlying element. For composite controls, use [Tabs](../packages/scribble-elements/src/components/Tabs.tsx) or [Dialog](../packages/scribble-elements/src/components/Dialog.tsx) to trace focus and event handling.

## Manual checks

Pick the rows affected by the change. Record the browser, example and observed result with the change.

| Area | Exercise | Expected result |
| --- | --- | --- |
| Keyboard | Tab in and out, then activate using the native keys. Try Escape on a dismissible popup. | Focus stays visible. Each action fires once. Dismissal leaves focus in a useful place. |
| Forms | Try the control inside a form. Submit, reset and repeat while disabled. | Submitted values and validation match the documented contract. A plain Button does not submit. |
| State | Try an uncontrolled initial value and a parent-controlled value where supported. | User changes and external updates agree with the displayed state. |
| Geometry | Hold seed, dimensions and theme constant for comparison. Then resize and use long labels. | No clipped outline, overlap or lost label at narrow or wide widths. |
| Themes | Compare default and contrasting styles, then set a local override. | Text and focus remain legible. The explicit option wins where supported. |
| Website | Use the live playground, generated JSX and edited preview when available. | The same props produce equivalent behavior. The guide link survives a reload. |

Run the [root build](development.md#commands) after the focused checks. The documentation checks cover types and guide structure. Keyboard behavior, accessible names, layout and example usefulness still need review.
