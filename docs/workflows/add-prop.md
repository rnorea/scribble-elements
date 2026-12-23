# Change a prop

[Developer handbook](../development.md) · [Review checklist](../../CONTRIBUTING.md#before-opening-a-pull-request)

## Decide where it belongs

| Scope | Example | Owner |
| --- | --- | --- |
| Native attribute | `disabled` on Button | React's native element type and the forwarded attributes |
| Component behavior | `mixed` on Checkbox | [CheckboxProps](../../packages/scribble-elements/src/components/Checkbox.tsx) |
| Shared field behavior | `hint` | [FieldOptions](../../packages/scribble-elements/src/internal/FieldFrame.tsx) |
| Drawing across controls | `strokeWidth` | [SketchOptions and roughOptionKeys](../../packages/scribble-elements/src/theme/theme.tsx) |
| Local override of a shared name | Numeric icon `size` | [SketchIconProps](../../packages/scribble-elements/src/icons/SketchIcon.tsx) omits the shared size token and defines its own |

## Worked example — Checkbox mark width

Trace `markStrokeWidth` in [Checkbox.tsx](../../packages/scribble-elements/src/components/Checkbox.tsx). It changes only the mark. The frame still uses the shared `strokeWidth`.

```tsx
<Checkbox defaultChecked strokeWidth={1} markStrokeWidth={3}>
  Show guides
</Checkbox>
```

The optional number is consumed before native input attributes are spread. The mark uses `markStrokeWidth ?? drawing.options.strokeWidth`. Omit the prop to check the fallback, set it to 3 to check the override, then check `mixed`. Inspect the input to confirm no custom drawing attribute leaked through.

## Make the change

1. Update the owning type and runtime behavior together. Define what happens when the value is omitted. Add JSDoc if the type alone does not explain the behavior. For a rename or removal, search callers, examples and generated JSX and document migration steps.
2. For a new shared setting, trace [theme.tsx](../../packages/scribble-elements/src/theme/theme.tsx) through `SketchOptions`, `splitProps` and `useSketch`. Rough.js keys travel through `roughOptionKeys`. Handle library-specific settings explicitly. Check provider defaults, a named override and an instance value.
3. Explain the prop in the affected [guides](../../packages/scribble-elements/guides) or on its declaration. A helper such as `FieldOptions` can affect several guides. Document shared drawing behavior in the [reference](../../packages/scribble-elements/reference.md#theme-and-drawing-options).
4. Run `npm run docs:generate`. Inspect `git diff -- packages/scribble-elements/api.json`. Verify the name, type, required flag and affected components. A shared option can change many entries.
5. Check the site with and without the prop. Run `npm run build`. A green build does not detect every change to a named type's allowed values or a runtime default.
