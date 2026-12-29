"use client";

import { useTranslations } from "next-intl";

import { pixelText } from "../utils/pixelText";

import { BasedOn } from "@/components/molecules/BasedOn";
import { type Visitor } from "@/provider/src/VisitorProvider";
import { stageStore } from "@/stores/stage";

const PIXEL = 1.02;

export const PixelClock = ({ visitor }: { visitor: Visitor }) => {
  const t = useTranslations("visitor");
  const { time, isHour12 } = visitor;
  const digits = pixelText({ text: time.replace(/[^0-9:]/g, ""), width: 26 });
  const period = pixelText({ text: time.slice(-2), width: 9 });

  const peek = (isPeeking: boolean) => () => stageStore.set({ isPeeking });

  return (
    <BasedOn
      reason="zone"
      isFocusable={false}
      className="absolute top-[8%] bottom-1/10 left-[3%] w-[62%]"
    >
      <button
        type="button"
        data-testid="visitor-clock"
        aria-label={t(isHour12 ? "clock-to-24" : "clock-to-12", { time })}
        onClick={() => stageStore.set({ isHour12: !isHour12 })}
        onMouseEnter={peek(true)}
        onMouseLeave={peek(false)}
        onFocus={peek(true)}
        onBlur={peek(false)}
        className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent-500"
      >
        {isHour12 && (
          <svg
            aria-hidden
            viewBox={period.viewBox}
            shapeRendering="crispEdges"
            className="absolute top-[14%] left-[31%] h-auto w-[17%]"
          >
            {period.cells.map(({ x, y }) => (
              <rect
                key={`${x},${y}`}
                x={x}
                y={y}
                width={PIXEL}
                height={PIXEL}
                className="fill-visit"
              />
            ))}
          </svg>
        )}
        <svg
          aria-hidden
          viewBox={digits.viewBox}
          shapeRendering="crispEdges"
          className="absolute bottom-1/5 left-[6%] h-auto w-[90%] blur-[0.3px]"
        >
          {digits.cells.map(({ x, y }) => (
            <rect
              key={`${x},${y}`}
              x={x + 0.5}
              y={y + 0.5}
              width={PIXEL}
              height={PIXEL}
              className="fill-visit-shadow"
            />
          ))}
          {digits.cells.map(({ x, y, fill }) => (
            <rect
              key={`${x},${y}`}
              x={x}
              y={y}
              width={PIXEL}
              height={PIXEL}
              fill={fill}
            />
          ))}
        </svg>
      </button>
    </BasedOn>
  );
};
