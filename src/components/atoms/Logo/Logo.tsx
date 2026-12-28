import { MARK, MARK_COLORS, writePixels } from "./pixels";

import { pixelPaths } from "@/utils/pixels";

const NAME = writePixels("guimoraes");
const DOMAIN = writePixels(".dev");
const DOMAIN_X = NAME[0].length + 1;
const WORDMARK_WIDTH = DOMAIN_X + DOMAIN[0].length;

const paintByRow = (rows: string[]) =>
  rows.map((row, y) => row.replaceAll("#", y < 4 ? "t" : y < 6 ? "m" : "b"));

const NAME_CLASSES: Record<string, string> = {
  t: "fill-text-primary",
  m: "fill-plum-100",
  b: "fill-plum-300",
};

export const LogoMark = ({ className }: { className?: string }) => (
  <svg
    aria-hidden
    viewBox="0 0 16 16"
    shapeRendering="crispEdges"
    className={className}
  >
    {pixelPaths(MARK).map(([color, path]) => (
      <path key={color} d={path} fill={MARK_COLORS[color]} />
    ))}
  </svg>
);

export const LogoWordmark = ({ className }: { className?: string }) => (
  <svg
    aria-hidden
    viewBox={`0 0 ${WORDMARK_WIDTH} 9`}
    shapeRendering="crispEdges"
    className={className}
  >
    {pixelPaths(paintByRow(NAME)).map(([tone, path]) => (
      <path key={tone} d={path} className={NAME_CLASSES[tone]} />
    ))}
    <path
      d={pixelPaths(DOMAIN)[0][1]}
      transform={`translate(${DOMAIN_X} 0)`}
      className="fill-accent-500"
    />
  </svg>
);
