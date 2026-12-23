# Architecture

[Developer handbook](development.md) · [Conventions](conventions.md)

## Where a change belongs

| Owner | Files | Responsibility |
| --- | --- | --- |
| Workspace | [package.json](../package.json), [tsconfig.json](../tsconfig.json) | Shared tooling, dependency resolution and the build sequence |
| Library | [public entry](../packages/scribble-elements/src/index.ts), [manifest](../packages/scribble-elements/package.json) | Named exports, package subpaths, peer dependencies and version |
| Rendering | [components](../packages/scribble-elements/src/components), [internal helpers](../packages/scribble-elements/src/internal), [theme](../packages/scribble-elements/src/theme) | DOM semantics, drawing options and SVG geometry |
| Package documentation | [guides](../packages/scribble-elements/guides), [reference](../packages/scribble-elements/reference.md), [generated API](../packages/scribble-elements/api.json) | Usage, shared concepts and machine-readable prop information |
| Website | [routes](../apps/docs/src/main.tsx), [pages](../apps/docs/src/pages) | Navigation, rendering the guides and interactive examples |

The docs app imports public controls from `scribble-elements`. Keep dependencies pointing from the website to the library. Vite resolves the development export to source. The [library build](../packages/scribble-elements/vite.config.ts) extracts the stylesheet and attaches its import to the ES entry. TypeScript emits declarations separately. Both `dist` directories are build outputs.

## Trace a Button

1. [Button.tsx](../packages/scribble-elements/src/components/Button.tsx) combines native button props and `SketchOptions`. It forwards the ref and defaults `type` to `button` so an ordinary click inside a form does not submit it.
2. In [theme.tsx](../packages/scribble-elements/src/theme/theme.tsx), `splitProps` separates drawing settings from DOM attributes. `useSketch` reads the provider, resolves the named component settings and returns drawing, size and interaction data.
3. [Drawing.tsx](../packages/scribble-elements/src/internal/Drawing.tsx) observes dimensions with `ResizeObserver` and generates SVG paths using Rough.js. The native button remains the focus target. [Shared CSS](../packages/scribble-elements/src/styles/style.css) controls layout and visible states.
4. [Button.md](../packages/scribble-elements/guides/Button.md) shows how to call it. [Reference.tsx](../apps/docs/src/pages/Reference.tsx) renders the Markdown and adds the prop tables from the package API.

Other controls reuse smaller pieces. Form controls share [FieldFrame](../packages/scribble-elements/src/internal/FieldFrame.tsx), bar and line charts share [DataPlot](../packages/scribble-elements/src/internal/DataPlot.tsx), and the [list components](../packages/scribble-elements/src/components/List.tsx) use native list props and marker options without `SketchOptions`.

## Why did this style win?

For drawing options, later layers override earlier ones.

```text
built-in defaults → provider defaults → named component settings
                  → instance props → internal overrides
```

Within a layer, `drawingOptions` applies stroke and fill presets, then `roughOptions`, then `ink` and explicit Rough.js keys. An explicit `stroke` wins over `ink` at the same level. A provider setting of `strokeWidth: 2` and a button prop of `strokeWidth={4}` produce a width of 4 unless a later internal override changes it.

Check geometry separately. An explicit radius can select a rounded default shape. `shadow={false}` resolves to zero elevation. A nested provider supplies a new theme for its subtree. See the [theme examples](../packages/scribble-elements/reference.md#theme-and-drawing-options).

## How a component reaches the website

The [Vite plugin](../apps/docs/vite.config.mjs) compiles the first fenced TSX example in each package guide. [LiveExample](../apps/docs/src/pages/LiveExample.tsx) renders its named `Example` export. Edit the Markdown to change both the preview and the code readers can copy.

The [guide checker](../scripts/check-guides.mjs) reads the public entry and TypeScript signatures. The generated API stores a component's source path, guide path, own props and references to the shared prop dictionary. The site renders each guide at `/components/<slug>`, for example `/components/text-field`. The full reference lives at `/components/reference`. Styling examples and colors live at `/styling`.

The [catalog](../apps/docs/src/pages/catalog.ts) separately defines the playground's `Kind` union and the main component groups. The [directory](../apps/docs/src/pages/Components.tsx) includes guides outside the playground under More guides. For example, [Dialog](../packages/scribble-elements/guides/Dialog.md) has a guide without a playground entry. Registering a new name in the catalog also requires a working renderer and editor. See [playground integration](workflows/create-component.md#playground-integration).

## Playground modules

[Playground.tsx](../apps/docs/src/pages/playground/Playground.tsx) coordinates the selected component, per-component settings, layout and view. Start with the module that owns the behavior you want to change.

| Task | Files |
| --- | --- |
| Search the component library or open quick reference | [ComponentLibrary.tsx](../apps/docs/src/pages/playground/ComponentLibrary.tsx) |
| Change a default, sketch option or preset fallback | [settings.ts](../apps/docs/src/pages/playground/settings.ts) |
| Change shared example data or the live render | [sampleData.ts](../apps/docs/src/pages/playground/sampleData.ts) and [Specimen.tsx](../apps/docs/src/pages/playground/Specimen.tsx) |
| Change shared properties or component-specific controls | [Inspector.tsx](../apps/docs/src/pages/playground/Inspector.tsx) and [ComponentControls.tsx](../apps/docs/src/pages/playground/ComponentControls.tsx) |
| Adjust a number input, preset picker or color picker | [controls.tsx](../apps/docs/src/pages/playground/controls.tsx) and [ColorControl.tsx](../apps/docs/src/pages/playground/ColorControl.tsx) |
| Change generated JSX or its presentation | [example.ts](../apps/docs/src/pages/playground/example.ts) and [CodePanel.tsx](../apps/docs/src/pages/playground/CodePanel.tsx) |
| Handle drafts, copy feedback or edited JSX | [useExampleEditor.ts](../apps/docs/src/pages/playground/useExampleEditor.ts) and [editedPreview.tsx](../apps/docs/src/pages/playground/editedPreview.tsx) |

Live rendering and JSX generation share sample values but follow separate code paths. Check both when changing a prop. The editor loads its TypeScript parser on demand when the user applies an edit.

## Website styles

- [Base styles](../apps/docs/src/styles/base.css) define tokens, global defaults and focus behavior. [Navigation](../apps/docs/src/styles/navigation.css) handles the shared header and mobile menu.
- [Landing](../apps/docs/src/pages/home/landing.css) styles the homepage. [Docs](../apps/docs/src/pages/docs.css) covers reusable page sections, component cards and styling samples. The [setup](../apps/docs/src/pages/home/setup.css) and [reference](../apps/docs/src/pages/reference.css) styles load with their routes.
- [Playground](../apps/docs/src/pages/playground/playground.css) owns workspace layout and shared toolbar styles. [Editor](../apps/docs/src/pages/playground/editor.css) and [inspector](../apps/docs/src/pages/playground/inspector.css) rules apply to their respective panels.
