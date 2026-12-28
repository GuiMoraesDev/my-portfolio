"use client";

import { Gem } from "./Gem";
import { PieceCounter } from "./PieceCounter";

import { useStore } from "@/stores/createStore";
import { stageStore } from "@/stores/stage";

export const HuntProgress = () => {
  const { shownPieces } = useStore(stageStore);

  if (shownPieces === null) return null;

  return (
    <div
      key={shownPieces}
      data-testid="hunt-progress"
      className="veil pointer-events-none fixed inset-0 z-110 flex flex-col items-center justify-center gap-7 overflow-hidden bg-plum-900/97"
    >
      <Gem pieces={shownPieces} />
      <PieceCounter pieces={shownPieces} />
    </div>
  );
};
