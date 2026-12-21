import type { Options } from "roughjs/bin/core";

type ThemeConfig = {
  label: string;
  category: "pure" | "post-processed";
  background: string;
  blendMode: "normal" | "multiply";
  filterId: string;
  roughOptions: Options;
  renderMode?: "oil" | "watercolor";
  watercolorGlazePass?: boolean;
};

const presets = {
  pencil: {
    label: "Pencil",
    category: "pure",
    background: "#fafaf9",
    filterId: "none",
    blendMode: "normal",
    roughOptions: {
      stroke: "#777777",
      strokeWidth: 0.8,
      roughness: 1.5,
      fillStyle: "hachure",
      hachureGap: 2,
    },
  },
  chalk: {
    label: "Chalk",
    category: "post-processed",
    background: "#182730",
    filterId: "url(#filter-chalk)",
    blendMode: "normal",
    roughOptions: {
      stroke: "#fffdf1",
      fill: "#347676",
      roughness: 1.5,
      bowing: 1,
      strokeWidth: 2.6,
      fillStyle: "solid",
      fillWeight: 1,
      hachureGap: 6,
    },
  },
  marker: {
    label: "Marker",
    category: "pure",
    background: "#f5f5f5",
    filterId: "none",
    blendMode: "normal",
    roughOptions: {
      stroke: "#4285f4",
      strokeWidth: 3,
      roughness: 1.3,
      fillStyle: "solid",
      fill: "#84faf4",
    },
  },
  crayon: {
    label: "Crayon",
    category: "post-processed",
    background: "#faf6ee",
    filterId: "url(#filter-crayon)",
    blendMode: "normal",
    roughOptions: {
      stroke: "#16213b",
      fill: "#ffac32",
      roughness: 2,
      bowing: 1.4,
      strokeWidth: 3,
      fillStyle: "zigzag",
      fillWeight: 3.2,
      hachureGap: 4,
    },
  },
  pen: {
    label: "Pen",
    category: "pure",
    background: "#f8fafc",
    filterId: "none",
    blendMode: "normal",
    roughOptions: {
      stroke: "#243447",
      strokeWidth: 1,
      roughness: 1.5,
      fillStyle: "cross-hatch",
    },
  },
  vector: {
    label: "Vector",
    category: "pure",
    background: "#f8fafc",
    filterId: "none",
    blendMode: "normal",
    roughOptions: {
      stroke: "#0f172a",
      roughness: 0,
      bowing: 0,
      strokeWidth: 1.8,
      fillStyle: "solid",
      disableMultiStroke: true,
    },
  },
  oilpaint: {
    label: "Oil Paint",
    category: "post-processed",
    renderMode: "oil",
    background: "#f5f5f5",
    filterId: "url(#filter-oil)",
    blendMode: "normal",
    roughOptions: {
      stroke: "#4b2f6f",
      roughness: 1.8,
      bowing: 2,
      strokeWidth: 3,
      fillStyle: "zigzag",
      fillWeight: 5,
      hachureGap: 4,
      hachureAngle: -42,
    },
  },
  watercolor: {
    label: "Watercolor",
    category: "post-processed",
    renderMode: "watercolor",
    background: "#fff",
    filterId: "url(#filter-watercolor)",
    blendMode: "multiply",
    watercolorGlazePass: true,
    roughOptions: {
      // "stroke": "rgba(3, 105, 161, 0.78)",
      stroke: "none",
      roughness: 1.9,
      bowing: 1.6,
      strokeWidth: 1,
      fillStyle: "solid",
      fill: "#aaa",
    },
  },
} satisfies Record<string, ThemeConfig>;

export const drawingStyles = {
  none: { label: "None", background: undefined },
  ...presets,
};

export type DrawingStyle = keyof typeof drawingStyles;
export type DrawingStyleConfig = ThemeConfig;
