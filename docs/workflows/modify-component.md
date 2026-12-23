# Modify a component

[Developer handbook](../development.md) · [Review checklist](../../CONTRIBUTING.md#before-opening-a-pull-request)

## Reproduce the issue

Record a minimal JSX example, expected behavior, actual behavior and the browser. For a drawing issue, pin the seed, theme and dimensions before comparing screenshots. For a state issue, record which element has focus and whether the parent controls the value.

Start at the package guide's implementation link. For example, [Progress](../../packages/scribble-elements/guides/Progress.md) links to [Progress.tsx](../../packages/scribble-elements/src/components/Progress.tsx). To investigate a report that zero looks like an unknown value, try these cases separately.

| Input | Expected result |
| --- | --- |
| `value={0}` | Determinate, empty progress |
| Omitted `value` | Indeterminate progress |
| `value={120} max={100}` | Clamped to the maximum |
| `value={3} max={0}` | Invalid maximum falls back to 100 |

Inspect the native element and the wrapper's `data-indeterminate` state. If the native value is correct but the fill is wrong, inspect `--sc-progress-remainder` and the [CSS](../../packages/scribble-elements/src/styles/style.css) before changing the value calculation.

## Locate the change

| Symptom | First place to inspect |
| --- | --- |
| One control handles a click twice | Its event handlers, label and native activation |
| Several fields have the same label problem | [FieldFrame](../../packages/scribble-elements/src/internal/FieldFrame.tsx) |
| Drawing options appear as DOM attributes | [splitProps](../../packages/scribble-elements/src/theme/theme.tsx) and the component's rest props |
| Outline clips after resizing | [Drawing](../../packages/scribble-elements/src/internal/Drawing.tsx), observed bounds, padding and overflow |
| Only the editable example fails | [Editor tags](../../apps/docs/src/pages/playground/editedPreview.tsx) and [generated JSX](../../apps/docs/src/pages/playground/example.ts) |
| The guide has stale types | [Documentation checks](update-docs.md#diagnose-a-failure) |

## Check the fix

1. Repeat the original case and one neighboring case. For shared helpers, exercise another consumer. For example, check Select after a change to TextField's shared frame.
2. If the contract changed, follow [Change a prop](add-prop.md). For a behavior-only change, update any examples or default descriptions that have become misleading.
3. Run `npm run build` and record the before and after observations. Include any remaining browser-specific behavior in the review notes.
