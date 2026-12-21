import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";
import { Drawing } from "../internal/Drawing";
import type {
  ContainerEdgePreset,
  ContainerEdges,
} from "../internal/containerEdges";

export type ContainerProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "dangerouslySetInnerHTML"
> &
  SketchOptions & {
    /** Customize all four sides at once or set each side independently. Defaults to smooth. */
    edges?: ContainerEdgePreset | ContainerEdges;
  };

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  function Container({ edges, ...props }, ref) {
    const {
      sketch,
      html: { children, className = "", style, ...html },
    } = splitProps(props);
    const { drawing, size, stateAttributes } = useSketch("Container", sketch);
    // Rough.js treats seed zero as a request for random values.
    const options = {
      ...drawing.options,
      seed: (drawing.options.seed ?? 0) | 0 || 2147483647,
    };
    return (
      <div
        {...html}
        {...stateAttributes}
        style={{ ...stateAttributes.style, ...style }}
        ref={ref}
        className={"sc-container " + className}
        data-size={size}
      >
        <Drawing {...drawing} options={options} edges={edges} />
        {children}
      </div>
    );
  },
);
