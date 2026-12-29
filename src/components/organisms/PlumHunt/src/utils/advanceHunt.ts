import { playFanfare, unlockAudio } from "./fanfare";
import { type Turn } from "./game";

import { type Hunt, huntStore, type Relic, RELICS } from "@/stores/hunt";
import {
  announce,
  exciteCria,
  showHuntScene,
  stageStore,
} from "@/stores/stage";
import { track } from "@/utils/analytics";

const DANCE_DURATION = 3_400;

const trackProgress = ({ pieces, relics }: Pick<Hunt, "pieces" | "relics">) =>
  track({
    event: "plum_hunt_progress",
    properties: { pieces, relics: relics.length },
  });

export const advanceHunt = ({
  hunt,
  isRecap = false,
}: Pick<Turn, "hunt" | "isRecap">) => {
  const before = huntStore.get();
  huntStore.set(hunt);

  if (isRecap || hunt.pieces !== before.pieces) {
    showHuntScene(hunt.pieces);
    trackProgress(hunt);
  }
  if (hunt.pieces === 2 && before.pieces === 1) announce("two-pieces");
};

export const finishHunt = () => {
  const { pieces, relics } = huntStore.get();
  stageStore.set({ isDancing: false });
  if (pieces !== 2 || relics.length < RELICS.length) return;

  huntStore.set({ pieces: 3 });
  stageStore.set({
    isTalking: false,
    news: null,
    isCelebrating: true,
  });
  playFanfare();
};

export const findRelic = (relic: Relic) => {
  const relics = [...new Set([...huntStore.get().relics, relic])];
  unlockAudio();
  trackProgress({ pieces: relics.length < RELICS.length ? 2 : 3, relics });

  if (relics.length < RELICS.length) {
    huntStore.set({ relics });
    announce(`found-${relic}`);
    exciteCria({ duration: 1_200 });
    return;
  }

  huntStore.set({ relics });
  announce("all-found");
  stageStore.set({ isDancing: true });
  exciteCria({ duration: DANCE_DURATION });
  setTimeout(finishHunt, DANCE_DURATION);
};
