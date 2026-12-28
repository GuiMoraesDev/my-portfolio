"use client";

import { useTranslations } from "next-intl";
import { type KeyboardEvent, useRef } from "react";

import { BalloonTail } from "./BalloonTail";
import { CriaPortrait } from "./CriaPortrait";
import { Gem } from "./Gem";
import { TypedText } from "./TypedText";

import {
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle,
} from "@/components/atoms/Dialog";
import { useStore } from "@/stores/createStore";
import { hideHuntProgress, stageStore } from "@/stores/stage";

const startOnKey = (event: KeyboardEvent) => {
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
  event.preventDefault();
  hideHuntProgress();
};

export const HuntIntro = () => {
  const t = useTranslations("hunt.intro");
  const { shownPieces } = useStore(stageStore);
  const previousFocus = useRef<Element | null>(null);

  const rememberFocus = () => {
    previousFocus.current = document.activeElement;
  };

  const returnFocus = (event: Event) => {
    event.preventDefault();
    if (previousFocus.current instanceof HTMLElement) {
      previousFocus.current.focus({ preventScroll: true });
    }
  };

  return (
    <DialogRoot open={shownPieces === 0} onOpenChange={hideHuntProgress}>
      <DialogPortal>
        <DialogOverlay className="veil fixed inset-0 z-110 bg-plum-900/97" />
        <DialogContent
          data-testid="hunt-intro"
          onOpenAutoFocus={rememberFocus}
          onCloseAutoFocus={returnFocus}
          onKeyDown={startOnKey}
          onClick={hideHuntProgress}
          className="veil fixed inset-0 z-110 flex cursor-pointer flex-col overflow-hidden p-4 outline-none sm:p-8"
        >
          <div className="grid min-h-0 flex-1 place-items-center">
            <Gem pieces={0} />
          </div>
          <div className="flex flex-col items-end gap-6 sm:flex-row sm:items-center sm:justify-end sm:gap-8">
            <div className="story-balloon relative max-w-130 bg-text-primary px-5 py-4 font-mono text-plum-900">
              <DialogTitle className="mb-1 text-sm text-balloon-link">
                {t("speaker")}
              </DialogTitle>
              <DialogDescription className="text-sm leading-relaxed sm:text-base">
                <TypedText text={t("story")} />
              </DialogDescription>
              <p className="story-prompt mt-2 text-right text-sm text-balloon-link">
                {t("start")} <span aria-hidden>▼</span>
              </p>
              <BalloonTail />
            </div>
            <CriaPortrait speech={t("story")} />
          </div>
        </DialogContent>
      </DialogPortal>
    </DialogRoot>
  );
};
