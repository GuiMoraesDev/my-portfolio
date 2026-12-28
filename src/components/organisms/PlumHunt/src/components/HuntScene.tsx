"use client";

import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

import { hasConsole } from "../utils/game";

import { CriaSpeech } from "./CriaSpeech";
import { Gem } from "./Gem";
import { PieceCounter } from "./PieceCounter";

import {
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
} from "@/components/atoms/Dialog";
import { useStore } from "@/stores/createStore";
import { hideHuntScene, stageStore } from "@/stores/stage";

const speechFor = (pieces: number) => {
  if (pieces === 0) return "start";
  if (pieces === 2) return "relics";
  return hasConsole() ? "console" : "questions";
};

const isStillTyping = (scene: Element) => {
  const lastLetter = [...scene.querySelectorAll(".typed-letter")].at(-1);
  return !!lastLetter && getComputedStyle(lastLetter).opacity === "0";
};

export const HuntScene = () => {
  const t = useTranslations("hunt.scene");
  const { isOpen, pieces } = useStore(stageStore).huntScene;
  const [skippedPieces, setSkippedPieces] = useState<number | null>(null);
  const previousFocus = useRef<Element | null>(null);

  const prepare = () => {
    previousFocus.current = document.activeElement;
    setSkippedPieces(null);
  };

  const returnFocus = (event: Event) => {
    event.preventDefault();
    if (previousFocus.current instanceof HTMLElement) {
      previousFocus.current.focus({ preventScroll: true });
    }
  };

  const goOn = (scene: Element) => {
    if (isStillTyping(scene)) setSkippedPieces(pieces);
    else hideHuntScene();
  };

  return (
    <DialogRoot open={isOpen} onOpenChange={hideHuntScene}>
      <DialogPortal>
        <DialogOverlay className="veil fixed inset-0 z-110 bg-plum-900/97" />
        <DialogContent
          data-testid="hunt-scene"
          onOpenAutoFocus={prepare}
          onCloseAutoFocus={returnFocus}
          onClick={({ currentTarget }) => goOn(currentTarget)}
          onKeyDown={(event) => {
            const isShortcut = event.metaKey || event.ctrlKey || event.altKey;
            if (event.repeat || isShortcut) return;
            event.preventDefault();
            goOn(event.currentTarget);
          }}
          className="veil fixed inset-0 z-110 cursor-pointer overflow-x-hidden overflow-y-auto outline-none"
        >
          <div
            key={pieces}
            data-skipped={skippedPieces === pieces}
            data-start={pieces === 0}
            className="hunt-scene"
          >
            <div className="flex flex-1 flex-col items-center justify-center gap-4 sm:gap-7">
              <Gem pieces={pieces} />
              {pieces > 0 && <PieceCounter pieces={pieces} />}
            </div>
            <CriaSpeech text={t(speechFor(pieces))}>
              <p className="story-prompt mt-2 text-right text-sm text-balloon-link">
                {t("continue")} <span aria-hidden>▼</span>
              </p>
            </CriaSpeech>
          </div>
        </DialogContent>
      </DialogPortal>
    </DialogRoot>
  );
};
