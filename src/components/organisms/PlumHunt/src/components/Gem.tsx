import { type CSSProperties } from "react";

import { GEM_SHARDS, outlineOf } from "../utils/pixelArt";

import { pixelPaths } from "@/utils/pixels";

const EMPTY_COLORS = Array<string>(4).fill("#1f0a1b");
const DRAWING_TIME = 1.6;
const LANDING_TIME = 1.3;
const FILLING_TIME = 0.9;

type GemProps = { pieces: number };

export const Gem = ({ pieces }: GemProps) => (
  <svg
    aria-hidden
    data-testid="gem"
    data-empty={pieces === 0}
    data-complete={pieces === GEM_SHARDS.length}
    viewBox="-10 -10 56 60"
    shapeRendering="crispEdges"
    className="gem h-auto max-h-[24dvh] w-[min(56vw,280px)] overflow-visible sm:max-h-[34dvh]"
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
        <EmptyShard rows={rows} />
        {index < pieces - 1 && <Pixels rows={rows} colors={colors} />}
        {index === pieces - 1 && <FillingPixels rows={rows} colors={colors} />}
      </g>
    ))}
  </svg>
);

const EmptyShard = ({ rows }: { rows: string[] }) => {
  const outline = outlineOf(rows);

  return (
    <>
      <g className="shard-inside">
        <Pixels rows={rows} colors={EMPTY_COLORS} />
      </g>
      {outline.map(({ x, y }, index) => (
        <rect
          key={`${x},${y}`}
          x={x}
          y={y}
          width={1.02}
          height={1.02}
          className="shard-line fill-border-strong"
          style={{
            animationDelay: `${(index / outline.length) * DRAWING_TIME}s`,
          }}
        />
      ))}
    </>
  );
};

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
