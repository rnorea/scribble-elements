# Scribble Elements playground layout

Run `npm run dev` from the repository root and open `/playground` on the docs site.

## Desktop layout

```text
+-----------------------------------------------------------------------+
| Scribble Elements                                          Appearance |
+----------------------+-------------------------+----------------------+
| Component library    | Preview  JSX       Grid | Component props Reset|
| Filter components    |                         |                      |
|                      | Canvas or JSX editor    | Component options    |
| Component groups     |                         | Shared drawing       |
|   Selected item      |                         | options              |
|                      |                         |                      |
| API reference        | Seed and shuffle        |                      |
+----------------------+-------------------------+----------------------+
```

- **Docs header** spans the page and includes the light/dark appearance toggle.
- **Component library** occupies the left column. Its width is `clamp(12rem, 17vw, 15rem)`. The search field matches component names, ignoring case and whitespace. Matches stay grouped by category. A link such as `/playground?component=LineChart` selects a component directly. The current component is highlighted and marked with `aria-current`. The list scrolls independently between the search field and the API reference button.
- **Workbench** uses a flexible canvas column and a full-height props card sized with `clamp(17.5rem, 27vw, 22rem)`. Reset lives in the props card header. The controls scroll within the card.
- **API reference** opens a dialog with a summary of shared drawing props and selected component APIs.

## Canvas and JSX

The Preview and JSX buttons share the same workspace slot, so switching views keeps the props inspector in reach. Preview is the default, with Button selected and the dotted grid enabled.

| Region | Contents and behavior |
| --- | --- |
| Canvas toolbar | Preview and JSX buttons sit inside the card. In Preview, the Grid toggle changes the dot pattern behind the specimen. |
| Stage | Centers the live component. On mobile, the minimum height scales with the viewport using `clamp(290px, 49vh, 580px)`. Text fields and charts have their own capped widths. |
| Canvas footer | Button reports its click count here. Eligible previews also show the drawing seed and a Shuffle sketch action. |
| JSX view | Displays generated JSX with syntax highlighting. Edit code opens a text area. Copy code copies the displayed source, with text selection as a fallback. |
| Applying code | A successful apply returns to Preview and renders the edited JSX. A compilation error appears beneath the editor and preserves the draft. |

## Props inspector

The controls depend on the selected component. Tabs expose orientation and selected/unselected styles. Lists expose marker style and orientation. Charts and some form controls expose label position. Shared drawing controls cover options such as drawing style, elevation, ink, stroke and fill where applicable.

Prop changes update the preview and generated JSX. Settings are stored by component for the current session. Choosing a different drawing style clears the stored overrides and uses that style's defaults. Reset restores defaults for the selected component and remounts the specimen so its interaction state also resets.

While edited JSX drives the preview, the inspector shows a **Use component props** button. Activating it restores the prop-driven preview. Selecting a different component also exits edited JSX mode.

## Responsive layout

| Viewport width | Layout |
| --- | --- |
| Above 950 px | The component library stays visible on the left. Canvas or JSX and the props inspector sit side by side. |
| 481–950 px | The header gains a component-library toggle. Opening it reveals the search and list above the workspace. The props inspector stacks beneath Canvas or JSX, with a Props shortcut and a Back to workspace link. |
| 480 px and below | Shared prop labels stack above their fields to keep the controls usable in a narrow column. |

When a component is selected from the mobile library, the library closes and keyboard focus goes to the component heading. Escape from inside the open library closes it and returns focus to the toggle. A skip link takes keyboard users directly to the workspace.

## Appearance and source files

The shell shares the homepage typography, indigo accents, card styling, and page width. Dark appearance changes the surrounding controls and panels. Drawing style separately controls the specimen and its canvas preset, so choosing Chalk can give the canvas a dark background in either app appearance.

- [Playground.tsx](src/pages/playground/Playground.tsx) defines the layout, navigation, shared state, inspector and preview selection.
- [playground.css](src/pages/playground/playground.css) defines appearance tokens, grid structure, scroll regions, breakpoints and focus styles.
- [editedPreview.tsx](src/pages/playground/editedPreview.tsx) compiles and renders edited JSX.
