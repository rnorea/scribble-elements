import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { Dialog } from "scribble-elements";
import { Icon } from "../../components/Icon";
import { componentGroups, type Kind } from "../catalog";

export function ComponentLibrary({
  kind,
  navigationOpen,
  navigationToggle,
  selectComponent,
  onClose,
}: {
  kind: Kind;
  navigationOpen: boolean;
  navigationToggle: RefObject<HTMLButtonElement | null>;
  selectComponent: (item: Kind) => void;
  onClose: () => void;
}) {
  const [referenceOpen, setReferenceOpen] = useState(false);
  const [search, setSearch] = useState("");
  const librarySearch = useRef<HTMLInputElement>(null);
  const referenceTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document
      .querySelector(".component-nav [aria-current]")
      ?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [kind]);
  useLayoutEffect(() => {
    if (navigationOpen && navigationToggle.current?.getClientRects().length)
      librarySearch.current?.focus();
  }, [navigationOpen, navigationToggle]);
  const query = search.trim().toLowerCase().replace(/\s+/g, "");
  const visibleGroups = componentGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.toLowerCase().includes(query)),
    }))
    .filter((group) => group.items.length);
  return (
    <>
      <aside
        className="sidebar"
        id="component-sidebar"
        data-open={navigationOpen}
        onKeyDown={(event) => {
          if (event.key === "Escape" && navigationOpen) {
            onClose();
            navigationToggle.current?.focus();
          }
        }}
      >
        <p className="library-title">Component library</p>
        <div className="search-box">
          <Icon name="search" />
          <input
            ref={librarySearch}
            type="search"
            aria-label="Filter components"
            placeholder="Filter..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <nav className="component-nav" aria-label="Components">
          {visibleGroups.map((group) => (
            <div className="nav-group" key={group.name}>
              <h2>{group.name}</h2>
              {group.items.map((item) => (
                <button
                  key={item}
                  aria-current={kind === item ? "true" : undefined}
                  onClick={() => selectComponent(item)}
                >
                  <CategoryIcon name={group.icon} />
                  {item}
                </button>
              ))}
            </div>
          ))}
          {!visibleGroups.length && <p role="status">No components match.</p>}
        </nav>
        <div className="sidebar-footer">
          <button
            ref={referenceTrigger}
            className="text-btn"
            onClick={() => setReferenceOpen(true)}
          >
            <Icon name="book" />
            Quick reference
          </button>
        </div>
      </aside>
      <Dialog
        className="reference-dialog"
        open={referenceOpen}
        onOpenChange={setReferenceOpen}
        onClose={() =>
          (referenceTrigger.current?.getClientRects().length
            ? referenceTrigger.current
            : navigationToggle.current
          )?.focus()
        }
        title="Quick reference"
      >
        <div className="reference">
          <p>
            Sketch components share these drawing props. Each also accepts its
            native element’s attributes and a ref.
          </p>
          <dl>
            <dt>roughness · bowing · strokeWidth</dt>
            <dd>Control irregularity, curvature, and pen width.</dd>
            <dt>size</dt>
            <dd>
              Choose sm, md, or lg. Override spacing and typography with scoped
              CSS variables.
            </dd>
            <dt>ink · fill · fillStyle</dt>
            <dd>
              Set stroke color, fill color, and a Rough.js pattern or outline.
            </dd>
            <dt>strokePreset · fillPreset</dt>
            <dd>
              Choose named styles. Explicit drawing options can override preset
              values.
            </dd>
            <dt>shape · borderRadius</dt>
            <dd>
              Choose the outline and set the corner size in pixels for rounded
              or chamfered shapes.
            </dd>
            <dt>elevation · shadow · shadowColor</dt>
            <dd>
              Elevation starts at 0. Set it to 1, 2, or 3 for a shadow. Use
              shadow to enable a default shadow or turn it off, and use
              shadowColor to set its color.
            </dd>
            <dt>seed · roughOptions</dt>
            <dd>
              Repeat a drawing with a seed, or supply additional Rough.js
              options.
            </dd>
            <dt>SketchProvider</dt>
            <dd>
              Set theme.defaults for all components and theme.components for
              individual component types. Instance props take precedence.
            </dd>
            <dt>OrderedList ? UnorderedList ? ListItem</dt>
            <dd>
              Use markerVariant to choose a sketch marker. Set hideMarker on a
              list to hide its direct items? markers, or on one ListItem to hide
              just that marker.
            </dd>
            <dt>Checkbox</dt>
            <dd>
              Supports checked, defaultChecked, mixed, and markStrokeWidth.
              Target its frame, mark, and label with data-part selectors.
            </dd>
            <dt>Tabs</dt>
            <dd>
              Provide a label and items with a unique value, label, and content.
              Use defaultValue for the initial tab or value with onValueChange
              to control selection. Mark an item disabled to skip it during
              navigation. Set selectedStyle and unselectedStyle to override
              inherited drawing props and choose none, underline, or frame.
            </dd>
            <dt>Container</dt>
            <dd>
              Use as a wrapper or set dimensions for a standalone background.
              Set edges to "torn" for all sides or pass top, right, bottom, and
              left. Each side accepts "smooth", "torn", or an object with
              amplitude and spacing in pixels. The same seed, dimensions, and
              options reproduce the frame. On circular and elliptical shapes,
              each side covers a quarter of the outline.
            </dd>
            <dt>Dialog</dt>
            <dd>
              Pass open, onOpenChange, and a title. Place content and actions
              inside the dialog.
            </dd>
          </dl>
        </div>
      </Dialog>
    </>
  );
}

const shapes = {
  button: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M8 12h8" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M3 10h18" />
    </>
  ),
  field: <path d="M4 6h16v12H4zM8 10v4" />,
};

function CategoryIcon({ name }: { name: (typeof componentGroups)[number]["icon"] }) {
  if (name !== "button" && name !== "card" && name !== "field") {
    return <Icon name={name} />;
  }
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  );
}
