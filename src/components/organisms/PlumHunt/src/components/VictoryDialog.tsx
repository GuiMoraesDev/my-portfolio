"use client";

import { useTranslations } from "next-intl";

import { PIECES } from "../utils/game";

import { CriaSpeech } from "./CriaSpeech";
import { Gem } from "./Gem";
import { PieceCounter } from "./PieceCounter";

import {
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
} from "@/components/atoms/Dialog";
import { useStore } from "@/stores/createStore";
import { huntStore } from "@/stores/hunt";
import { stageStore } from "@/stores/stage";
import { mailTo } from "@/utils/mailTo";

const actionClassName =
  "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-md px-3.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-balloon-link";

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
        <DialogOverlay className="veil fixed inset-0 z-100 bg-plum-900/97" />
        <DialogContent
          data-testid="victory-dialog"
          className="veil fixed inset-0 z-100 overflow-x-hidden overflow-y-auto text-text-primary"
        >
          <div data-win className="hunt-scene">
            <div className="flex flex-1 flex-col items-center justify-center gap-4 sm:gap-7">
              <Gem pieces={PIECES.length} />
              <div className="flex flex-wrap items-baseline justify-center gap-x-4">
                <PieceCounter pieces={PIECES.length} />
                <p className="font-mono text-lg text-plum-300">
                  #{PIECES.join("")}
                </p>
              </div>
            </div>
            <CriaSpeech text={t("victory.speech")}>
              <div className="mt-3 flex flex-wrap gap-2 font-body">
                <button
                  type="button"
                  data-testid="victory-theme"
                  onClick={() => huntStore.set({ isPlum: !isPlum })}
                  className={`${actionClassName} bg-balloon-link text-text-primary`}
                >
                  {t(isPlum ? "victory.theme-off" : "victory.theme-on")}
                </button>
                <a
                  href={mailTo({ subject: t("victory.email-subject") })}
                  className={`${actionClassName} border border-balloon-edge text-balloon-link`}
                >
                  {t("victory.tell")}
                </a>
                <DialogClose
                  className={`${actionClassName} text-balloon-muted`}
                >
                  {t("victory.close")}
                </DialogClose>
              </div>
            </CriaSpeech>
          </div>
        </DialogContent>
      </DialogPortal>
    </DialogRoot>
  );
};
