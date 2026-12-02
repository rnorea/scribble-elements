import { forwardRef, useEffect, useImperativeHandle, useRef, type ComponentPropsWithoutRef, type CSSProperties } from "react";
import { bulletIcons, formatOrdinal, numberIcon } from "../internal/listMarkers";
import type { ReactNode } from "react";

type MarkerOptions = { hideMarker?: boolean };

export type OrderedMarkerVariant = "period" | "I" | "i" | "k";
export type UnorderedMarkerVariant = "dot" | "ring" | "diamond" | "dash" | "start" | "plus" | "timeline";

export type OrderedListProps = ComponentPropsWithoutRef<"ol"> & MarkerOptions & {
  markerVariant?: OrderedMarkerVariant;
};
export type UnorderedListProps = ComponentPropsWithoutRef<"ul"> & MarkerOptions & {
  markerVariant?: UnorderedMarkerVariant;
  listTitle?: ReactNode;
};
export type ListItemProps = ComponentPropsWithoutRef<"li"> & MarkerOptions;

function readOrdinal(element: Element, attribute: "start" | "value") {
  const match = /^[\t\n\f\r ]*([+-]?\d+)/.exec(element.getAttribute(attribute) ?? "");
  const number = Number(match?.[1]);
  return Number.isInteger(number) && number >= -2147483648 && number <= 2147483647 ? number : undefined;
}

export const OrderedList = forwardRef<HTMLOListElement, OrderedListProps>(function OrderedList(
  { hideMarker, markerVariant, role, type, ...html }, ref
) {
  const listRef = useRef<HTMLOListElement>(null);
  const drawNumbers = Boolean(markerVariant || !type || type === "1");
  useImperativeHandle(ref, () => listRef.current!, []);
  useEffect(() => {
    if (!drawNumbers) return;
    const list = listRef.current!;

    const update = () => {
      const items = Array.from(list.children).filter((item): item is HTMLLIElement => item.localName === "li");
      const step = list.reversed ? -1 : 1;
      let ordinal = readOrdinal(list, "start") ?? (list.reversed ? items.length : 1);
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
    const observer = new MutationObserver(records => {
      if (records.some(({ target }) => target === list || (target.parentNode === list && (target as Element).localName === "li"))) {
        update();
      }
    });
    observer.observe(list, { childList: true, subtree: true, attributes: true, attributeFilter: ["start", "reversed", "value"] });
    return () => observer.disconnect();
  }, [drawNumbers, markerVariant]);

  return <ol {...html} ref={listRef} type={type} role={role ?? (hideMarker ? "list" : undefined)}
    data-sc-list="" data-sc-draw-numbers={drawNumbers || undefined} data-sc-marker-variant={markerVariant}
    data-sc-hide-marker={hideMarker || undefined} />;
});

export const UnorderedList = forwardRef<HTMLUListElement, UnorderedListProps>(function UnorderedList(
  { hideMarker, markerVariant = "dot", listTitle, role, style, ...html }, ref
) {
  const list = <ul {...html} ref={ref} role={role ?? "list"}
    style={{ "--sc-bullet-icon": bulletIcons[markerVariant], ...style } as CSSProperties}
    data-sc-list="" data-sc-marker-variant={markerVariant} data-sc-hide-marker={hideMarker || undefined} />;
  return listTitle == null ? list : <div className="sc-list-group">
    <div className="sc-list-title">{listTitle}</div>
    {list}
  </div>;
});

export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(function ListItem(
  { hideMarker, ...html }, ref
) {
  return <li {...html} ref={ref} data-sc-hide-marker={hideMarker || undefined} />;
});
