export const PALETTE = {
  night: "#0d020d",
  surface: "#26101f",
  border: "#3f1c31",
  mauve: "#7a4568",
  plum: "#ce8bb3",
  blush: "#daa8c6",
  muted: "#b195a6",
  light: "#fbf5f9",
  gold: "#ebb220",
  teal: "#7ff0e2",
};

export const paletteLines = () => [
  ":root {",
  ...Object.entries(PALETTE).map(([name, hex]) => `  --color-${name}: ${hex};`),
  "}",
];
