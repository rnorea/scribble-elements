import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from "react";
import {
  bulletIcons,
  formatOrdinal,
  numberIcon,
} from "../internal/listMarkers";
import type { ReactNode } from "react";

type MarkerOptions = { hideMarker?: boolean };
export type ListOrientation = "horizontal" | "vertical";
type ListOptions = MarkerOptions & {
  listTitle?: ReactNode;
  orientation?: ListOrientation;
};

export type OrderedMarkerVariant = "period" | "I" | "i" | "k";
export type UnorderedMarkerVariant =
  | "dot"
  | "ring"
  | "diamond"
  | "dash"
  | "start"
  | "plus"
  | "timeline";

export type OrderedListProps = ComponentPropsWithoutRef<"ol"> &
  ListOptions & {
    markerVariant?: OrderedMarkerVariant;
  };
export type UnorderedListProps = ComponentPropsWithoutRef<"ul"> &
  ListOptions & {
    markerVariant?: UnorderedMarkerVariant;
  };
export type ListItemProps = ComponentPropsWithoutRef<"li"> & MarkerOptions;

function withListTitle(list: ReactNode, title: ReactNode) {
  return title == null ? (
    list
  ) : (
    <div className="sc-list-group">
      <div className="sc-list-title">{title}</div>
      {list}
    </div>
  );
}

function readOrdinal(element: Element, attribute: "start" | "value") {
  const match = /^[\t\n\f\r ]*([+-]?\d+)/.exec(
    element.getAttribute(attribute) ?? "",
  );
  const number = Number(match?.[1]);
  return Number.isInteger(number) &&
    number >= -2147483648 &&
    number <= 2147483647
    ? number
    : undefined;
}

export const OrderedList = forwardRef<HTMLOListElement, OrderedListProps>(
  function OrderedList(
    {
      hideMarker,
      markerVariant,
      listTitle,
      orientation = "vertical",
      role,
      type,
      ...html
    },
    ref,
  ) {
    const listRef = useRef<HTMLOListElement>(null);
    const hasTitle = listTitle != null;
    const drawNumbers = Boolean(markerVariant || !type || type === "1");
    useImperativeHandle(ref, () => listRef.current!, [hasTitle]);
    useEffect(() => {
      if (!drawNumbers) return;
      const list = listRef.current!;

      const update = () => {
        const items = Array.from(list.children).filter(
          (item): item is HTMLLIElement => item.localName === "li",
        );
        const step = list.reversed ? -1 : 1;
        let ordinal =
          readOrdinal(list, "start") ?? (list.reversed ? items.length : 1);
        for (const item of items) {
          ordinal = readOrdinal(item, "value") ?? ordinal;
          const label = `${formatOrdinal(ordinal, markerVariant)}.`;
          if (item.dataset.scNumberIcon !== label) {
            item.dataset.scNumberIcon = label;
            item.style.setProperty("--sc-number-icon", numberIcon(label));
          }
          ordinal += step;
        }
      };
      update();
      const observer = new MutationObserver((records) => {
        if (
          records.some(
            ({ target }) =>
              target === list ||
              (target.parentNode === list &&
                (target as Element).localName === "li"),
          )
        ) {
          update();
        }
      });
      observer.observe(list, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["start", "reversed", "value"],
      });
      return () => observer.disconnect();
    }, [drawNumbers, markerVariant, hasTitle]);

    return withListTitle(
      <ol
        {...html}
        ref={listRef}
        type={type}
        role={
          role ??
          (hideMarker || orientation === "horizontal" ? "list" : undefined)
        }
        data-sc-list=""
        data-orientation={orientation}
        data-sc-draw-numbers={drawNumbers || undefined}
        data-sc-marker-variant={markerVariant}
        data-sc-hide-marker={hideMarker || undefined}
      />,
      listTitle,
    );
  },
);

export const UnorderedList = forwardRef<HTMLUListElement, UnorderedListProps>(
  function UnorderedList(
    {
      hideMarker,
      markerVariant = "dot",
      listTitle,
      orientation = "vertical",
      role,
      style,
      ...html
    },
    ref,
  ) {
    const list = (
      <ul
        {...html}
        ref={ref}
        role={role ?? "list"}
        style={
          {
            "--sc-bullet-icon": bulletIcons[markerVariant],
            ...style,
          } as CSSProperties
        }
        data-sc-list=""
        data-orientation={orientation}
        data-sc-marker-variant={markerVariant}
        data-sc-hide-marker={hideMarker || undefined}
      />
    );
    return withListTitle(list, listTitle);
  },
);

export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(
  function ListItem({ hideMarker, ...html }, ref) {
    return (
      <li {...html} ref={ref} data-sc-hide-marker={hideMarker || undefined} />
    );
  },
);
