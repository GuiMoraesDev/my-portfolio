"use client";

import { useCriaFrame } from "../hooks/useCriaFrame";
import { CRIA_COLORS } from "../utils/frames";

import { pixelPaths } from "@/utils/pixels";

export const CriaSprite = ({ isAsking }: { isAsking: boolean }) => {
  const frame = useCriaFrame({ isAsking });

  return (
    <svg
      aria-hidden
      viewBox="0 0 12 6"
      shapeRendering="crispEdges"
      className="block h-9.5 w-19"
    >
      {pixelPaths(frame).map(([color, path]) => (
        <path key={color} d={path} fill={CRIA_COLORS[color]} />
      ))}
    </svg>
  );
};
