import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { usePaintEffect } from "../theme/theme";

export function PaintedArtwork({
  children,
  bounds,
}: {
  children: ReactNode;
  bounds?: readonly [number, number];
}) {
  const effect = usePaintEffect();
  if (!effect?.filter) return <>{children}</>;
  return (
    <g filter={effect.filter} style={{ mixBlendMode: effect.config.blendMode }}>
      {bounds && <rect width={bounds[0]} height={bounds[1]} fill="none" />}
      {children}
    </g>
  );
}

export function PaintedPath({
  paintFill,
  ...path
}: ComponentPropsWithoutRef<"path"> & { paintFill: boolean }) {
  const config = usePaintEffect()?.config;
  const oil = config?.renderMode === "oil";
  const glaze = config?.watercolorGlazePass;
  return (
    <>
      {paintFill && oil && (
        <path
          {...path}
          data-drawing-part={undefined}
          transform="translate(0 0.75)"
          opacity={0.32}
          pointerEvents="none"
        />
      )}
      <path {...path} />
      {paintFill && glaze && (
        <path
          {...path}
          data-drawing-part={undefined}
          transform="translate(0.6 -0.4)"
          opacity={0.2}
          pointerEvents="none"
        />
      )}
    </>
  );
}
