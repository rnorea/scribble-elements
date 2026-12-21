import { SketchIcon } from "../icons/SketchIcon";
import { forwardRef, useLayoutEffect, useRef } from "react";
import { FieldFrame, useField, type FieldProps } from "../internal/FieldFrame";

export type SelectProps = FieldProps<"select"> & { nativePicker?: boolean };

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select({ nativePicker, ...props }, ref) {
    const { wrapper, input } = useField<"select">("Select", props);
    return (
      <FieldFrame {...wrapper}>
        <select
          {...input}
          ref={ref}
          data-picker={nativePicker || input.multiple ? undefined : "sketch"}
        />
        {!input.multiple && (
          <span data-part="field-end" aria-hidden="true">
            <SketchIcon name="chevron-down" size={16} ink="currentColor" />
          </span>
        )}
        {!nativePicker && !input.multiple && <SelectSizer />}
      </FieldFrame>
    );
  },
);

function SelectSizer() {
  const sizer = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = sizer.current!;
    const select = element.parentElement!.querySelector("select")!;
    // A customizable select sizes its trigger to the selected option in Chrome.
    function copyLabels() {
      element.replaceChildren(
        ...Array.from(select.options, (option) => {
          const label = document.createElement("span");
          label.textContent = option.label;
          return label;
        }),
      );
    }

    copyLabels();
    const observer = new MutationObserver(copyLabels);
    observer.observe(select, {
      subtree: true,
      childList: true,
      characterData: true,
      attributeFilter: ["label"],
    });
    return () => observer.disconnect();
  }, []);

  return <div ref={sizer} data-part="select-sizer" aria-hidden="true" />;
}
