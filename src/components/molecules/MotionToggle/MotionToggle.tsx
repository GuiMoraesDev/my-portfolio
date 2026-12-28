"use client";

import { useTranslations } from "next-intl";

import { useStore } from "@/stores/createStore";
import { stageStore } from "@/stores/stage";

export const MotionToggle = ({ className }: { className: string }) => {
  const t = useTranslations("footer");
  const { isMotionPaused } = useStore(stageStore);

  return (
    <button
      type="button"
      data-testid="motion-toggle"
      data-paused={isMotionPaused}
      className={`cursor-pointer py-0.5 ${className}`}
      onClick={() => stageStore.set({ isMotionPaused: !isMotionPaused })}
    >
      {t(isMotionPaused ? "play-motion" : "pause-motion")}
    </button>
  );
};
