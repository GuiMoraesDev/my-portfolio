"use client";

import { useTranslations } from "next-intl";
import { type CSSProperties } from "react";

import { PIECES } from "../utils/game";
import { GEM_SHARDS } from "../utils/pixelArt";

import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
} from "@/components/atoms/Dialog";
import { useStore } from "@/stores/createStore";
import { huntStore } from "@/stores/hunt";
import { stageStore } from "@/stores/stage";
import { mailTo } from "@/utils/mailTo";
import { pixelPaths } from "@/utils/pixels";

const actionClassName =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md px-4.5 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500";

export const VictoryDialog = () => {
  const t = useTranslations("hunt");
  const { isCelebrating } = useStore(stageStore);
  const { isPlum } = useStore(huntStore);

  return (
    <DialogRoot
      open={isCelebrating}
      onOpenChange={(isOpen) => stageStore.set({ isCelebrating: isOpen })}
    >
      <DialogPortal>
        <DialogOverlay className="veil fixed inset-0 z-100 grid place-items-center overflow-hidden bg-plum-900/97">
          <DialogContent
            data-testid="victory-dialog"
            className="flex flex-col items-center gap-7 p-6 text-center text-text-primary"
          >
            <Gem />

            <div className="cheer flex flex-col items-center gap-3">
              <p className="font-mono text-lg text-plum-300">
                #{PIECES.join("")}
              </p>
              <DialogTitle className="text-3xl font-semibold tracking-tight">
                {t("victory.title")}
              </DialogTitle>
              <DialogDescription className="max-w-[42ch] text-text-secondary">
                {t("victory.body")}
              </DialogDescription>
            </div>

            <div className="cheer flex flex-wrap justify-center gap-3">
              <button
                type="button"
                data-testid="victory-theme"
                onClick={() => huntStore.set({ isPlum: !isPlum })}
                className={`${actionClassName} bg-plum-300 text-plum-900`}
              >
                {t(isPlum ? "victory.theme-off" : "victory.theme-on")}
              </button>
              <a
                href={mailTo({ subject: t("victory.email-subject") })}
                className={`${actionClassName} border border-border-strong`}
              >
                {t("victory.tell")}
              </a>
              <DialogClose className={`${actionClassName} text-text-secondary`}>
                {t("victory.close")}
              </DialogClose>
            </div>
          </DialogContent>
        </DialogOverlay>
      </DialogPortal>
    </DialogRoot>
  );
};

const Gem = () => (
  <svg
    aria-hidden
    viewBox="-10 -10 56 60"
    shapeRendering="crispEdges"
    className="gem h-auto w-[min(56vw,280px)] overflow-visible"
  >
    {GEM_SHARDS.map(({ offsetX, offsetY, rows, colors }) => (
      <g
        key={`${offsetX},${offsetY}`}
        className="shard"
        style={
          {
            "--shard-x": `${offsetX}px`,
            "--shard-y": `${offsetY}px`,
          } as CSSProperties
        }
      >
        {pixelPaths(rows).map(([color, path]) => (
          <path
            key={color}
            d={path}
            fill={colors[color as keyof typeof colors]}
          />
        ))}
      </g>
    ))}
  </svg>
);
