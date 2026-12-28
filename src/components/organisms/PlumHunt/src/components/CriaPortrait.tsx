import {
  CLOSED_EYE,
  FACE,
  OPEN_MOUTH,
  PORTRAIT_COLORS,
} from "../utils/criaPortrait";
import { LETTER_TIME, TYPING_START } from "../utils/typing";

import { pixelPaths } from "@/utils/pixels";

const MOUTH_CYCLE = 0.24;

export const CriaPortrait = ({ speech }: { speech: string }) => (
  <svg
    aria-hidden
    data-testid="cria-portrait"
    viewBox="0 0 38 28"
    shapeRendering="crispEdges"
    className="portrait h-auto w-28.5 shrink-0 sm:w-57"
  >
    <Pixels rows={FACE} />
    <g className="portrait-blink">
      <Pixels rows={CLOSED_EYE} x={5} y={14} />
      <Pixels rows={CLOSED_EYE} x={17} y={14} />
    </g>
    <g
      className="portrait-talk"
      style={{
        animationDuration: `${MOUTH_CYCLE}s`,
        animationDelay: `${TYPING_START}s`,
        animationIterationCount: Math.ceil(
          (speech.length * LETTER_TIME) / MOUTH_CYCLE,
        ),
      }}
    >
      <Pixels rows={OPEN_MOUTH} x={12} y={22} />
    </g>
  </svg>
);

type PixelsProps = { rows: string[]; x?: number; y?: number };

const Pixels = ({ rows, x = 0, y = 0 }: PixelsProps) => (
  <g transform={`translate(${x} ${y})`}>
    {pixelPaths(rows).map(([color, path]) => (
      <path key={color} d={path} fill={PORTRAIT_COLORS[color]} />
    ))}
  </g>
);
