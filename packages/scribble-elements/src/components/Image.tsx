import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from "react";
import { Drawing } from "../internal/Drawing";
import { splitProps, useSketch, type SketchOptions } from "../theme/theme";

export type ImageProps = Omit<
  ComponentPropsWithoutRef<"img">,
  "alt" | "children" | "dangerouslySetInnerHTML"
> &
  SketchOptions & {
    alt: string;
    fit?: CSSProperties["objectFit"];
    frameClassName?: string;
  };

export const Image = forwardRef<HTMLImageElement, ImageProps>(
  function Image(props, ref) {
    const {
      sketch,
      html: { fit = "cover", frameClassName, style, ...imageProps },
    } = splitProps(props);
    const { drawing } = useSketch("Image", sketch);
    const { options, shape, borderRadius, ...frame } = drawing;
    const radius = Math.max(0, borderRadius ?? 8);
    const inset = Math.max(2, (options.strokeWidth ?? 1) / 2 + 1);
    const frameStyle = {
      "--sc-image-radius": radius + "px",
      "--sc-image-inset": inset + "px",
    } as CSSProperties;
    return (
      <span
        className={["sc-image", frameClassName].filter(Boolean).join(" ")}
        data-shape={shape}
        style={frameStyle}
      >
        <img {...imageProps} ref={ref} style={{ objectFit: fit, ...style }} />
        <Drawing
          {...frame}
          shape={shape}
          borderRadius={borderRadius}
          options={{ ...options, fill: undefined }}
        />
      </span>
    );
  },
);
