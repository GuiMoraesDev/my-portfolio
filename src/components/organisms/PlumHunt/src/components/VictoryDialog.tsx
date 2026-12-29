"use client";

import { useTranslations } from "next-intl";

import { PIECES } from "../utils/game";

import { CriaSpeech } from "./CriaSpeech";
import { Fireworks } from "./Fireworks";
import { Gem } from "./Gem";
import { PalettePrize } from "./PalettePrize";
import { PieceCounter } from "./PieceCounter";

import {
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
} from "@/components/atoms/Dialog";
import { useStore } from "@/stores/createStore";
import { stageStore } from "@/stores/stage";

export const VictoryDialog = () => {
  const t = useTranslations("hunt");
  const { isCelebrating } = useStore(stageStore);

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
          <Fireworks />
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
              <PalettePrize />
            </CriaSpeech>
          </div>
        </DialogContent>
      </DialogPortal>
    </DialogRoot>
  );
};
