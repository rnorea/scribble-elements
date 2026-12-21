# Scribble Elements

Scribble Elements is a React and TypeScript component library with hand-drawn SVG outlines, fills, icons, and charts powered by Rough.js. The repository includes a Vite playground for previewing components, editing styles, and copying JSX examples.

The package is currently private at version `0.1.0`. You can use it from this repository or install a locally packed build in another project.

## Contents

- [Setup and builds](#setup-and-builds)
- [Quick start](#quick-start)
- [Theme and drawing options](#theme-and-drawing-options)
- [Component reference](#component-reference)
- [Icons and glyphs](#icons-and-glyphs)
- [CSS customization](#css-customization)
- [Repository layout](#repository-layout)

## Setup and builds

For development, use Node.js 20.19+ on the Node 20 line, or Node.js 22.12+. Apps that consume the built package need React and React DOM 18 or 19. The library exports ES modules, TypeScript declarations, and a separate stylesheet.

```sh
npm ci
npm run build -w scribble-elements
npm run dev
```

Open the local URL printed by Vite. The docs website has Home at `/` and Playground at `/playground`. Home includes the component catalog, drawing-style demo, setup, and minimal usage. Set `VITE_GITHUB_URL` in `apps/docs/.env.local` to point the shared header to your repository.

See the [playground layout guide](apps/docs/PLAYGROUND_LAYOUT.md) for the workbench and its source files.

`npm run build` type-checks the workspaces and builds the library and docs site:

| Output | Purpose |
| --- | --- |
| `packages/scribble-elements/dist/` | Library JavaScript, declarations, and CSS |
| `apps/docs/dist/` | Public docs website |

When hosting the docs website, serve its `index.html` for the `/playground` route and legacy `/components` links. To install the library in another project, pack the workspace:

```sh
# In the Scribble Elements repository
npm run build
npm pack -w scribble-elements

# In your React application
npm install /path/to/scribble-elements-0.1.0.tgz
```

## Quick start

Import components directly. Your bundler must support CSS imports. The package entry loads the shared stylesheet automatically.

```tsx
import { Button, Card, TextField } from "scribble-elements";

export function SketchForm() {
  return (
    <Card shape="rounded" fill="paper">
      <form onSubmit={event => event.preventDefault()}>
        <TextField label="Sketch title" name="title" required />
        <Button type="submit" fill="citron" roughness={1.5}>
          Save sketch
        </Button>
      </form>
    </Card>
  );
}
```

## Theme and drawing options

Choose a drawing style by passing its name to `SketchProvider`. The default is `"none"`, which uses the standard Scribble appearance.

```tsx
import { Button, SketchProvider, drawingStyles } from "scribble-elements";

export function PaintedButton() {
  return (
    <SketchProvider theme="watercolor">
      <div style={{ background: drawingStyles.watercolor.background }}>
        <Button>Save sketch</Button>
        <Button strokeWidth={2}>Use a thicker outline</Button>
      </div>
    </SketchProvider>
  );
}
```

Available names are `none`, `pencil`, `chalk`, `marker`, `crayon`, `pen`, `vector`, `oilpaint`, and `watercolor`. The paper color is available in `drawingStyles` for use on your own surfaces. Chalk, crayon, oil paint, and watercolor apply SVG effects to the artwork. Use a nested provider with `theme="none"` to return a subtree to the standard appearance.

`SketchProvider` applies shared options to components in its React subtree. Set app-wide options in `theme.defaults` and named component overrides in `theme.components`.

```tsx
import { Button, SketchProvider, type SketchTheme } from "scribble-elements";

const theme = {
  defaults: { ink: "ink", roughness: 1.2, size: "md" },
  components: {
    Button: {
      fill: "citron",
      fillPreset: "hachure",
      strokePreset: "dashShort",
      shape: "rounded",
      borderRadius: 8,
      states: { hover: { fill: "lilac" }, focus: { stroke: "sky" } },
    },
  },
} satisfies SketchTheme;

export function ThemedButtons() {
  return (
    <SketchProvider theme={theme}>
      <Button>Use the theme</Button>
      <Button strokeWidth={3}>Thicker dashed stroke</Button>
    </SketchProvider>
  );
}
```

The cascade runs from built-in defaults to theme defaults, component theme settings, instance props, and finally tab-specific style overrides where applicable. At each level, presets supply drawing options, then `roughOptions` and explicit drawing props can override those values. A nested provider supplies the theme for its subtree, so pass a merged theme explicitly if it should reuse values from an outer provider.

| Option | Meaning |
| --- | --- |
| `ink`, `stroke` | Stroke color. At the same level, `stroke` takes precedence over `ink`. Use `stroke="none"` to suppress the outline. |
| `fill`, `fillPreset`, `fillStyle` | Interior color and pattern. Use `fillPreset="none"` or `fillStyle="outline"` for an outline-only drawing. |
| `strokePreset`, `strokeWidth` | Line pattern and thickness. |
| `roughness`, `bowing`, `seed` | Stroke variation, curvature, and reproducibility. Use a fixed positive seed for repeatable sketches at the same dimensions. |
| `size` | `"sm"`, `"md"`, or `"lg"` for UI components that use size tokens. Icons and glyphs use numeric dimensions. |
| `shape`, `borderRadius` | `"rectangle"`, `"rounded"`, `"pill"`, `"ellipse"`, `"chamfered"`, `"circle"`, or `"square"`. The radius is in pixels for applicable shapes. |
| `elevation`, `shadow`, `shadowColor` | Shadow level `0`–`3`, default shadow toggle, and shadow color. |
| `focusColor`, `states` | Focus accent and interaction styles. In components that support state styling, `hover`, `focus`, `active`, `checked`, and `disabled` entries can set `fill`, `stroke`, and `opacity`. |
| `roughOptions` | Pass advanced Rough.js options. Drawing props also support hatch angle, spacing and weight, stroke and fill dash arrays and offsets, multi-stroke toggles, curve fitting, and other Rough.js options. |

The drawing uses the options relevant to its geometry. For example, a tab underline uses stroke options, while a framed tab can also use shape and fill. Keep content and behavior props such as `label`, `onClick`, `disabled`, and input values on the component itself.

### Presets and palette

`fillPresets` and `strokePresets` map names to option objects. `fillPatterns` and `strokePatterns` expose the same names as typed string values.

- **Fill presets:** `none`, `solid`, `hachure`, `hachureDense`, `hachureBold`, `hachureHeavy`, `bamboo`, `bambooDense`, `bambooHeavy`, `lineDash`, `lineDot`, `crossHatch`, `crossHatchDense`, `grid`, `gridDense`, `zigzag`, `zigzagDense`, `zigzagHeavy`, `zigzagM`, `zigzagW`, `dots`, `dotsDense`, `dashed`, `dashedLong`, `dashedY`, `dashedX`, `scale`, `scaleHeavy`.
- **Stroke presets:** `line`, `spike`, `dash`, `dashShort`, `dashLong`, `dots`, `dotsLarge`, `dotsSmall`, `dashDot`, `dashDotDot`, `unEven`.

Use palette names directly in color props or import their values from `colors`. Color props also accept CSS color strings and custom properties such as `"var(--brand-color)"`.

| Palette name | Value | Palette name | Value |
| --- | --- | --- | --- |
| `citron` | `#d8ef89` | `lilac` | `#c9b8ed` |
| `peach` | `#ffba98` | `sky` | `#a9cfe9` |
| `rose` | `#f4acba` | `ink` | `#282923` |
| `paper` | `#fffef8` | | |

## Component reference

Import components and their public prop types from `scribble-elements`. The tables focus on library-specific props. Native element attributes and refs are available where exposed by the component.

### Layout and feedback

| Component | API |
| --- | --- |
| `Button` | Native button with `type="button"` by default. Set `type="submit"` for form submission. |
| `Card` | Sketch frame around arbitrary children. |
| `Container` | Wrapper or standalone sketch background. `edges` accepts `"smooth"`, `"torn"`, or an object with `top`, `right`, `bottom`, and `left`. Each side also accepts `{ amplitude, spacing }` in pixels. |
| `Badge` | Inline label rendered as a span. |
| `Alert` | Feedback region with `role="status"` by default. Override the role for the announcement behavior you need. |
| `Divider` | Separator with `orientation="horizontal"` by default. `"vertical"` draws a vertical line. |
| `Dialog` | Native modal controlled by `open` and `onOpenChange`. Supply a `title` and children. Escape and the close button request dismissal. |
| `Image` | Sketch-framed native image. Pass `src`, required `alt`, and optional dimensions. `fit` defaults to `"cover"`. Use `frameClassName` to style the wrapper. |
| `Progress` | Native progress semantics with a sketch track. `max` defaults to `100`; `value` is clamped to the range. Omit `value` for indeterminate progress and provide an accessible name. |

### Forms and pickers

`labelPosition` accepts `"top"`, `"right"`, `"bottom"`, and `"left"`. Text fields and pickers default to top labels, while checkboxes, switches, and radio options default to right labels.

| Component | API |
| --- | --- |
| `TextField` | Native input with `label`, `labelPosition`, `hint`, `error`, and decorative `endIcon`. Supports standard input attributes and events. |
| `TextArea` | Native textarea with `label`, `labelPosition`, `hint`, and `error`. |
| `Select` | Native select with option children and the same label and message props. Set `nativePicker` to use the browser picker. Multiple selection uses the native picker, and the sketch popup requires browser support for customizable selects. |
| `Checkbox` | `checked` or `defaultChecked`, `onChange`, `mixed` for indeterminate state, and `markStrokeWidth`. The children supply the label. |
| `Switch` | Checkbox-based switch with `checked` or `defaultChecked`, `onChange`, and children for the label. |
| `RadioGroup` | `options` contains `{ value, label, disabled? }` objects. Supports `legend`, `name`, `form`, `required`, `value` or `defaultValue`, and `onChange(event)`. |
| `Calendar` | Inline date picker. Accepts `value` (`Date \| null`), `defaultValue`, `defaultMonth`, `minDate`, `maxDate`, `locale`, and `onChange(date)`. |
| `DateInput` | Read-only display field with a calendar popup. Accepts the calendar value, range, and locale props plus `label`, `labelPosition`, `name`, `id`, `disabled`, `placeholder`, `className`, and `aria-label`. A named field submits a local calendar date as `YYYY-MM-DD`. |
| `TimeInput` | Time field with `picker="select"` (default) or `picker="clock"`. Accepts `value` (`string \| null`), `defaultValue`, `locale`, and `onChange(time)`, plus the same display-field props as `DateInput`. Values and form submissions use 24-hour `HH:mm`; the displayed time follows the locale. |

For controlled fields, update the value in the change handler. For an uncontrolled field, pass a `defaultValue` or `defaultChecked` as appropriate.

### Tabs

`Tabs` switches panels on the same page. Each item needs a unique string `value`, a `label`, and `content`. Disable an item with `disabled: true`. Use `defaultValue` to set the initial selection, or `value` with `onValueChange` to control it. Horizontal tabs use Left and Right. Set `orientation="vertical"` to stack the tabs next to their panel, use Up and Down, and draw the underline along the leading edge. Home and End work in either orientation.

```tsx
import { Tabs } from "scribble-elements";

export function ProjectTabs() {
  return (
    <Tabs
      label="Project"
      defaultValue="overview"
      ink="ink"
      tabWidth={128}
      tabHeight="3rem"
      gap={8}
      selectedStyle={{ variant: "frame", shape: "rounded", fill: "citron" }}
      unselectedStyle={{ variant: "underline", ink: "lilac" }}
      items={[
        { value: "overview", label: "Overview", content: "Project overview" },
        { value: "settings", label: "Settings", content: "Project settings" },
      ]}
    />
  );
}
```

Both styles accept shared sketch options and a `variant` of `"none"`, `"underline"`, or `"frame"`. The selected tab defaults to an underline and unselected tabs default to plain labels. `tabWidth` and `tabHeight` apply to each button, `gap` spaces the buttons, and root `style` or `className` styles the overall container. Numeric dimensions are pixels, and CSS lengths such as `"8rem"` are also valid.

### Lists

| Component | API |
| --- | --- |
| `OrderedList` | Native `ol` with `markerVariant="period"` for decimal, `"I"` for uppercase Roman, `"i"` for lowercase Roman, and `"k"` for Khmer numerals. Honors `start`, `reversed`, and item `value`. Roman variants use decimal outside 1–3999. |
| `UnorderedList` | Native `ul` with `"dot"` (default), `"ring"`, `"diamond"`, `"dash"`, `"start"` (asterisk), `"plus"`, or `"timeline"`. Use `listTitle` to render a title above the timeline. |
| `ListItem` | Native `li`, including the `value` attribute for ordered lists. |

Both lists default to `orientation="vertical"`. Set `orientation="horizontal"` to arrange items in a row. A horizontal timeline draws its connecting line above the items. Pass `listTitle` to either list to render a title above it. Set `hideMarker` on a list to hide its direct items’ markers, or on one `ListItem` to hide just that item’s marker. Hidden numbers still count toward the sequence.

```tsx
import { ListItem, UnorderedList } from "scribble-elements";

export function DrawingSteps() {
  return (
    <UnorderedList markerVariant="timeline" listTitle="Drawing steps">
      <ListItem>Sketch the outline</ListItem>
      <ListItem>Add color</ListItem>
      <ListItem>Sign the drawing</ListItem>
    </UnorderedList>
  );
}
```

### Charts

`PieChart`, `BarChart`, and `LineChart` accept `data` as an array of `{ label: string, value: number, color?: SketchColor }` and an optional `title`. Item colors apply to slices, bars, or points. `LineChart` draws a single series with a shared line stroke. Bar and line charts accept finite negative values. `PieChart` uses positive finite values.

`PercentagePie` takes `value` from 0 to 100 and an optional `trackColor` for the remainder. It shows only the completed percentage. Both pie components accept `labelPosition` of `"top"`, `"right"`, `"bottom"` (default), `"left"`, or `"inside"`.

## Icons and glyphs

| Component | API |
| --- | --- |
| `SketchIcon` | Requires a `name` from `sketchIconNames`. Numeric `size` defaults to 24. `variant` accepts `"stroke"` or `"filled"`; heart and play default to filled. `fillWidth` defaults to 3. Use `active` and `animated` for icons with active states, and `nonScalingStroke` to preserve outline thickness during scaling. |
| `Glyph` | Draws the first character of `character`. Defaults to `size={48}`, `variant="stroke"`, and `fillWidth={9}`. |
| `GlyphText` | Draws `text` at a nominal line `height` in pixels (default 48). The SVG scales down to fit its container. Use `letterSpacing` (default 0) and `lineHeight` (default 1.15) to adjust spacing. |

For glyphs, `ink` sets the stroke color. In the `filled` variant, it colors the outline and `fill` colors the interior. The `"ink"` token can be passed to either prop to use the library's ink color.

General icons are `home`, `cube`, `code`, `book`, `palette`, `scribble`, `menu`, `more-horizontal`, `more-vertical`, `close`, `calendar`, `clock`, `chevron-down`, `chevron-right`, `plus`, `minus`, `check`, `arrow-right`, `search`, `heart`, and `play`. Profile icons include `profile`, `profile-cat`, `profile-bear`, `profile-bunny`, `profile-robot`, `profile-alien`, `profile-ghost`, and `profile-astronaut`.

`SketchIcon` is decorative by default. Give a standalone icon an accessible label when it conveys meaning, or label the containing button for an icon-only action.

The exported `glyphs` map covers Latin letters, digits, and common symbols. Pass a custom `glyphs` map to `Glyph` or `GlyphText` to add or replace characters. Each glyph definition accepts an `advance`, SVG `paths`, and optional `closed`. Characters without a drawing fall back to SVG text.

## CSS customization

Library styles live in the `base.scribble` CSS layer. Scope custom properties on an app container or use your own stylesheet and `className` overrides. The shared drawing fill defaults to transparent. Set `--scribble-fill` to give a subtree a default fill, or pass a `fill` prop to color an individual component. The library also exposes `data-part` selectors for styling component parts.

```css
.sketch-app {
  --scribble-font: system-ui, sans-serif;
  --scribble-text: #282923;
  --scribble-ink: #40366e;
  --scribble-fill: #fff1a8;
  --scribble-focus: #6757a4;
  --scribble-button-padding: 0.65em 1.2em;
}
```

Other variables cover font size and weight, card and container padding, field padding, checkbox size, divider dimensions, chart width, dialog background, and picker colors and widths. See [the stylesheet](packages/scribble-elements/src/styles/style.css) for the full list and defaults.

## Repository layout

| Path | Purpose |
| --- | --- |
| `packages/scribble-elements/src/` | Library components, styles, drawing logic, and public entry point |
| `apps/docs/src/components/` | Website components including the shared header |
| `apps/docs/src/pages/` | Home sections and the public Playground |
| `apps/docs/src/pages/playground/` | Playground workbench, styles, and JSX editor |
| `design/logos/` | Project logo artwork |
