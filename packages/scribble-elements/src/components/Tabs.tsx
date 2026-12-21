import {
  forwardRef,
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Drawing } from "../internal/Drawing";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";

export type TabItem = {
  value: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
};

export type TabStyleVariant = "none" | "underline" | "frame";
export type TabStyle = SketchOptions & { variant?: TabStyleVariant };

export type TabsProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children" | "onChange"
> &
  SketchOptions & {
    items: readonly TabItem[];
    label: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    selectedStyle?: TabStyle;
    unselectedStyle?: TabStyle;
    tabWidth?: CSSProperties["width"];
    tabHeight?: CSSProperties["height"];
    gap?: CSSProperties["gap"];
    orientation?: "horizontal" | "vertical";
  };

function cssLength(value: string | number | undefined) {
  return typeof value === "number" ? `${value}px` : value;
}

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  function Tabs(props, ref) {
    const {
      sketch,
      html: {
        items,
        label,
        value,
        defaultValue,
        onValueChange,
        selectedStyle,
        unselectedStyle,
        tabWidth,
        tabHeight,
        gap,
        orientation = "horizontal",
        className,
        ...html
      },
    } = splitProps(props);
    const vertical = orientation === "vertical";
    const {
      size,
      stateAttributes: { style },
    } = useSketch("Tabs", sketch);
    const selectedSketch = useSketch("Tabs", sketch, undefined, selectedStyle);
    const unselectedSketch = useSketch(
      "Tabs",
      sketch,
      undefined,
      unselectedStyle,
    );
    const id = useId();
    const [localValue, setLocalValue] = useState(defaultValue);
    const enabled = items.filter((item) => !item.disabled);
    const selected =
      enabled.find((item) => item.value === (value ?? localValue))?.value ??
      enabled[0]?.value;

    function select(next: string) {
      if (next === selected) return;
      if (value === undefined) setLocalValue(next);
      onValueChange?.(next);
    }

    function navigate(
      event: KeyboardEvent<HTMLButtonElement>,
      current: string,
    ) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
        return;
      const { key, currentTarget } = event;
      const currentIndex = enabled.findIndex((item) => item.value === current);
      if (currentIndex < 0) return;
      let nextIndex: number;
      if (key === "Home") nextIndex = 0;
      else if (key === "End") nextIndex = enabled.length - 1;
      else if (
        vertical
          ? key === "ArrowUp" || key === "ArrowDown"
          : key === "ArrowLeft" || key === "ArrowRight"
      ) {
        const rtl =
          !vertical && getComputedStyle(currentTarget).direction === "rtl";
        const step =
          (vertical ? key === "ArrowDown" : key === "ArrowRight") !== rtl
            ? 1
            : -1;
        nextIndex = (currentIndex + step + enabled.length) % enabled.length;
      } else return;

      event.preventDefault();
      const buttons =
        currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
          "button[role=tab]:enabled",
        );
      buttons?.[nextIndex]?.focus();
      select(enabled[nextIndex].value);
    }

    return (
      <div
        {...html}
        ref={ref}
        className={["sc-tabs", className].filter(Boolean).join(" ")}
        data-size={size}
        data-orientation={orientation}
        style={{ ...style, ...html.style }}
      >
        <div
          role="tablist"
          aria-label={label}
          aria-orientation={orientation}
          style={{ gap }}
        >
          {items.map((item, index) => {
            const active = item.value === selected;
            const appearance = active ? selectedSketch : unselectedSketch;
            const variant = active
              ? (selectedStyle?.variant ?? "underline")
              : (unselectedStyle?.variant ?? "none");
            return (
              <button
                {...appearance.stateAttributes}
                key={item.value}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                style={
                  {
                    ...appearance.stateAttributes.style,
                    "--sc-tab-width": cssLength(tabWidth),
                    "--sc-tab-height": cssLength(tabHeight),
                  } as CSSProperties
                }
                data-size={appearance.size}
                aria-controls={`${id}-panel-${index}`}
                aria-selected={active}
                disabled={item.disabled}
                tabIndex={active ? 0 : -1}
                onClick={() => select(item.value)}
                onKeyDown={(event) => navigate(event, item.value)}
              >
                {variant === "frame" && <Drawing {...appearance.drawing} />}
                <span data-part="tab-label">{item.label}</span>
                {variant === "underline" && (
                  <span data-part="tab-underline" aria-hidden="true">
                    <Drawing {...appearance.drawing} line={orientation} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {items.map((item, index) => (
          <div
            key={item.value}
            role="tabpanel"
            id={`${id}-panel-${index}`}
            aria-labelledby={`${id}-tab-${index}`}
            hidden={item.value !== selected}
            tabIndex={0}
          >
            {item.content}
          </div>
        ))}
      </div>
    );
  },
);
