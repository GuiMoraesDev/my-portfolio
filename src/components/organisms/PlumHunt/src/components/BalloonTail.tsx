import { pixelPaths } from "@/utils/pixels";

const TAIL = ["EFFFFE", ".EFFFE", "..EFFE", "...EFE", "....EE"];

const COLOR_CLASSES: Record<string, string> = {
  E: "fill-plum-300",
  F: "fill-text-primary",
};

export const BalloonTail = () => (
  <svg
    aria-hidden
    viewBox="0 0 6 5"
    shapeRendering="crispEdges"
    className="absolute top-full right-14 h-5 w-6 sm:top-1/2 sm:right-auto sm:left-[calc(100%-2px)] sm:-rotate-90"
  >
    {pixelPaths(TAIL).map(([color, path]) => (
      <path key={color} d={path} className={COLOR_CLASSES[color]} />
    ))}
  </svg>
);
