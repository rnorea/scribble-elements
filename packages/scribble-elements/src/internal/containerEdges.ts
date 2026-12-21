import type { Shape } from "../theme/theme";

const sides = ["top", "right", "bottom", "left"] as const;
export type ContainerEdgePreset = "smooth" | "torn";
export type ContainerEdge =
  | ContainerEdgePreset
  | {
      /** Maximum inward depth in pixels. Defaults to 6 and is limited by the frame size. */
      amplitude?: number;
      /** Approximate distance between points in pixels. Defaults to 9. */
      spacing?: number;
    };
export type ContainerEdges = Partial<
  Record<(typeof sides)[number], ContainerEdge>
>;

type Point = [x: number, y: number];
type Section = {
  length: number;
  pointAt: (t: number) => Point;
  command: string;
};

const coordinates = (point: Point) =>
  point.map((value) => Number(value.toFixed(4))).join(" ");

function line(from: Point, to: Point): Section {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  return {
    length: Math.hypot(dx, dy),
    pointAt: (t) => [from[0] + dx * t, from[1] + dy * t],
    command: "L " + coordinates(to),
  };
}

function arc(
  center: Point,
  rx: number,
  ry: number,
  start: number,
  end: number,
): Section {
  const pointAt = (t: number): Point => {
    const angle = start + (end - start) * t;
    return [center[0] + rx * Math.cos(angle), center[1] + ry * Math.sin(angle)];
  };
  // Estimate the elliptical arc length for spacing the tears along the curve.
  let length = 0;
  let previous = pointAt(0);
  for (let step = 1; step <= 8; step++) {
    const next = pointAt(step / 8);
    length += Math.hypot(next[0] - previous[0], next[1] - previous[1]);
    previous = next;
  }
  return {
    length,
    pointAt,
    command: `A ${rx} ${ry} 0 0 1 ${coordinates(previous)}`,
  };
}

function randomForSide(seed: number, side: number) {
  let state = seed ^ Math.imul(side + 1, 0x9e3779b9);
  return () => {
    // Mulberry32, with an independent stream for each side.
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function tornSide(
  sections: Section[],
  center: Point,
  amplitude: number,
  spacing: number,
  seed: number,
  side: number,
) {
  const length = sections.reduce((sum, section) => sum + section.length, 0);
  const count = Math.min(192, Math.max(3, Math.round(length / spacing)));
  const random = randomForSide(seed, side);
  const commands: string[] = [];
  let sectionIndex = 0;
  let passed = 0;

  for (let index = 1; index < count; index++) {
    const t = (index + (random() - 0.5) * 0.65) / count;
    const distance = t * length;
    while (
      sectionIndex < sections.length - 1 &&
      distance > passed + sections[sectionIndex].length
    ) {
      passed += sections[sectionIndex++].length;
    }
    const section = sections[sectionIndex];
    const [x, y] = section.pointAt((distance - passed) / section.length);
    // Taper at the joins and pull toward the center to keep the edge inside the frame.
    const depth =
      amplitude * (0.15 + 0.85 * random()) * Math.min(1, t * 8, (1 - t) * 8);
    const scale = depth / Math.hypot(center[0] - x, center[1] - y);
    commands.push(
      "L " +
        coordinates([x + (center[0] - x) * scale, y + (center[1] - y) * scale]),
    );
  }

  commands.push("L " + coordinates(sections[sections.length - 1].pointAt(1)));
  return commands;
}

export function containerEdgePath(
  shape: Shape,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number | undefined,
  edges: ContainerEdgePreset | ContainerEdges,
  seed: number,
) {
  const half = Math.min(width, height) / 2;
  const center: Point = [x + width / 2, y + height / 2];
  const settings = sides.map((side) => {
    const edge = typeof edges === "string" ? edges : edges[side];
    const custom = edge && typeof edge === "object" ? edge : undefined;
    const amplitude = custom?.amplitude ?? (custom || edge === "torn" ? 6 : 0);
    const spacing = custom?.spacing ?? 9;
    return {
      amplitude: Number.isFinite(amplitude)
        ? Math.max(0, Math.min(amplitude, half / 3))
        : 0,
      spacing: Number.isFinite(spacing) ? Math.max(2, spacing) : 9,
    };
  });
  if (!settings.some(({ amplitude }) => amplitude > 0)) return undefined;

  const round = shape === "circle" || shape === "ellipse";
  const rx = shape === "circle" || shape === "square" ? half : width / 2;
  const ry = shape === "circle" || shape === "square" ? half : height / 2;
  const cornerSize =
    radius !== undefined && Number.isFinite(radius) ? radius : 8;
  const corner =
    shape === "pill"
      ? half
      : shape === "chamfered" || shape === "rounded"
        ? Math.min(half, Math.max(0, cornerSize))
        : 0;
  const left = center[0] - rx;
  const right = center[0] + rx;
  const top = center[1] - ry;
  const bottom = center[1] + ry;
  const corners: Point[] = [
    [left + corner, top + corner],
    [right - corner, top + corner],
    [right - corner, bottom - corner],
    [left + corner, bottom - corner],
  ];
  const commands: string[] = [];
  for (const [index, { amplitude, spacing }] of settings.entries()) {
    const angle = ((index - 1) * Math.PI) / 2;
    const before = angle - Math.PI / 4;
    const after = angle + Math.PI / 4;
    const from = corners[index];
    const to = corners[(index + 1) % sides.length];
    let sections: Section[];
    if (round) {
      sections = [arc(center, rx, ry, before, after)];
    } else if (corner) {
      const entry = arc(from, corner, corner, before, angle);
      const exit = arc(to, corner, corner, angle, after);
      const start = entry.pointAt(1);
      const end = exit.pointAt(0);
      const flat = line(start, end);
      if (shape === "chamfered") {
        const diagonal = corner / Math.SQRT2;
        sections = [
          line(
            [
              from[0] + diagonal * Math.cos(before),
              from[1] + diagonal * Math.sin(before),
            ],
            start,
          ),
          flat,
          line(end, [
            to[0] + diagonal * Math.cos(after),
            to[1] + diagonal * Math.sin(after),
          ]),
        ];
      } else sections = [entry, flat, exit];
    } else {
      sections = [line(from, to)];
    }
    sections = sections.filter((section) => section.length > 1e-8);
    if (index === 0) commands.push("M " + coordinates(sections[0].pointAt(0)));

    commands.push(
      ...(amplitude
        ? tornSide(sections, center, amplitude, spacing, seed, index)
        : sections.map((section) => section.command)),
    );
  }
  return commands.concat("Z").join(" ");
}
