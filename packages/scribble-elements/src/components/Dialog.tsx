import {
  useId,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { Drawing } from "../internal/Drawing";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";

export type DialogProps = Omit<
  ComponentPropsWithoutRef<"dialog">,
  "title" | "open"
> &
  SketchOptions & {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: ReactNode;
  };

export function Dialog(props: DialogProps) {
  const {
    sketch,
    html: {
      open,
      onOpenChange,
      title,
      children,
      className = "",
      onCancel,
      onClose,
      ...html
    },
  } = splitProps(props);
  const { drawing, size } = useSketch("Dialog", sketch, "rounded");
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const element = dialog.current!;
    if (!open) return;
    element.showModal();
    return () => {
      if (element.open) element.close();
    };
  }, [open]);

  return (
    <dialog
      aria-labelledby={titleId}
      {...html}
      ref={dialog}
      className={"sc-dialog " + className}
      data-size={size}
      onCancel={(event) => {
        onCancel?.(event);
        if (event.defaultPrevented) return;
        event.preventDefault();
        onOpenChange(false);
      }}
      onClose={(event) => {
        onClose?.(event);
        if (open && !event.currentTarget.open) onOpenChange(false);
      }}
    >
      <Drawing {...drawing} />
      <header data-part="header">
        <h2 id={titleId}>{title}</h2>
        <button
          type="button"
          aria-label="Close dialog"
          onClick={() => onOpenChange(false)}
        >
          ×
        </button>
      </header>
      <div data-part="content">{children}</div>
    </dialog>
  );
}
