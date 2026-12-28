"use client";

import { useTranslations } from "next-intl";
import { type KeyboardEvent, useRef } from "react";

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
          className="veil fixed inset-0 z-110 flex cursor-pointer flex-col items-center justify-center gap-10 overflow-hidden p-6 outline-none"
        >
          <Gem pieces={0} />
          <div className="story-box w-full max-w-130 bg-plum-900 px-5 py-4 font-mono text-text-primary">
            <DialogTitle className="mb-2 text-sm text-plum-300">
              {t("title")}
            </DialogTitle>
            <DialogDescription className="leading-relaxed">
              <TypedText text={t("story")} />
            </DialogDescription>
            <p className="story-prompt mt-3 text-right text-sm text-plum-300">
              {t("start")} <span aria-hidden>▼</span>
            </p>
          </div>
        </DialogContent>
      </DialogPortal>
    </DialogRoot>
  );
};
