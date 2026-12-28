import { playFanfare, unlockAudio } from "./fanfare";

import { type Hunt, huntStore, type Relic, RELICS } from "@/stores/hunt";
import { announce, exciteCria, stageStore } from "@/stores/stage";

const DANCE_DURATION = 3_400;

export const advanceHunt = (hunt: Hunt) => {
  const hasFoundSecond = hunt.pieces === 2 && huntStore.get().pieces === 1;
  huntStore.set(hunt);
  if (hasFoundSecond) announce("two-pieces");
};

const celebrate = () => {
  stageStore.set({
    isDancing: false,
    isTalking: false,
    news: null,
    isCelebrating: true,
  });
  playFanfare();
};

export const findRelic = (relic: Relic) => {
  const relics = [...new Set([...huntStore.get().relics, relic])];
  unlockAudio();

  if (relics.length < RELICS.length) {
    huntStore.set({ relics });
    announce(`found-${relic}`);
    exciteCria({ duration: 1_200 });
    return;
  }

  huntStore.set({ relics, pieces: 3 });
  announce("all-found");
  stageStore.set({ isDancing: true });
  exciteCria({ duration: DANCE_DURATION });
  setTimeout(celebrate, DANCE_DURATION);
};
