"use client";

import { useTranslations } from "next-intl";
import { twMerge } from "tailwind-merge";

import { findRelic } from "../utils/advanceHunt";
import { PIXEL_COLORS, RELIC_PIXELS } from "../utils/pixelArt";

import { useStore } from "@/stores/createStore";
import { huntStore, type Relic as RelicName } from "@/stores/hunt";
import { pixelPaths } from "@/utils/pixels";

type RelicProps = { name: RelicName; className?: string };

export const Relic = ({ name, className }: RelicProps) => {
  const t = useTranslations("hunt");
  const { pieces, relics } = useStore(huntStore);

  if (pieces !== 2 || relics.includes(name)) return null;

  return (
    <div className="relative -mt-28 h-0">
      <button
        type="button"
        data-testid={`relic-${name}`}
        aria-label={t(`relics.${name}`)}
        onClick={() => findRelic(name)}
        className={twMerge(
          "relic absolute top-5 size-18 cursor-pointer p-2",
          className,
        )}
      >
        <svg
          aria-hidden
          viewBox="0 0 12.1 12.1"
          shapeRendering="crispEdges"
          className="block size-full"
        >
          {pixelPaths(RELIC_PIXELS[name]).map(([color, path]) => (
            <path key={color} d={path} fill={PIXEL_COLORS[color]} />
          ))}
        </svg>
      </button>
    </div>
  );
};
