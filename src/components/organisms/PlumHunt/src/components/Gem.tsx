import { type CSSProperties } from "react";

import { EMPTY_SHARD_COLORS, GEM_SHARDS } from "../utils/pixelArt";

import { pixelPaths } from "@/utils/pixels";

const LANDING_TIME = 1.3;
const FILLING_TIME = 0.9;

type GemProps = { pieces: number };

export const Gem = ({ pieces }: GemProps) => (
  <svg
    aria-hidden
    data-testid="gem"
    data-complete={pieces === GEM_SHARDS.length}
    viewBox="-10 -10 56 60"
    shapeRendering="crispEdges"
    className="gem h-auto w-[min(56vw,280px)] overflow-visible"
  >
    {GEM_SHARDS.map(({ offsetX, offsetY, rows, colors }, index) => (
      <g
        key={colors.join()}
        className="shard"
        style={
          {
            "--shard-x": `${offsetX}px`,
            "--shard-y": `${offsetY}px`,
          } as CSSProperties
        }
      >
        <Pixels rows={rows} colors={EMPTY_SHARD_COLORS} />
        {index < pieces - 1 && <Pixels rows={rows} colors={colors} />}
        {index === pieces - 1 && <FillingPixels rows={rows} colors={colors} />}
      </g>
    ))}
  </svg>
);

type PixelsProps = { rows: string[]; colors: string[] };

const Pixels = ({ rows, colors }: PixelsProps) =>
  pixelPaths(rows).map(([tone, path]) => (
    <path key={tone} d={path} fill={colors[Number(tone)]} />
  ));

const FillingPixels = ({ rows, colors }: PixelsProps) => {
  const filledRows = rows.flatMap((row, y) => (/\d/.test(row) ? [y] : []));

  return filledRows.map((y, index) => {
    const progress = 1 - index / filledRows.length;
    return (
      <g
        key={y}
        transform={`translate(0 ${y})`}
        className="shard-row"
        style={{ animationDelay: `${LANDING_TIME + progress * FILLING_TIME}s` }}
      >
        <Pixels rows={[rows[y]]} colors={colors} />
      </g>
    );
  });
};
