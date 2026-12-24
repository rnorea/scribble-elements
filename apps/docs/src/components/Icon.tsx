import { SketchIcon, type SketchIconName } from "scribble-elements";

export function Icon({
  name,
  size = 16,
}: {
  name: SketchIconName;
  size?: number;
}) {
  return (
    <SketchIcon
      name={name}
      size={size}
      stroke="currentColor"
      roughness={0.45}
      seed={7}
    />
  );
}
