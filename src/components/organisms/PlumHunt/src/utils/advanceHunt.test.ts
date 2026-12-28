import { beforeEach, describe, expect, it } from "@jest/globals";

import { advanceHunt } from "./advanceHunt";

import { huntStore, NEW_HUNT } from "@/stores/hunt";
import { hideHuntScene, stageStore } from "@/stores/stage";

const started = { ...NEW_HUNT, isPlaying: true };

describe("advanceHunt", () => {
  beforeEach(() => {
    huntStore.set(NEW_HUNT);
    hideHuntScene();
  });

  it("keeps the empty gem on screen when the game starts", () => {
    advanceHunt({ hunt: started, isRecap: true });
    expect(stageStore.get().huntScene).toEqual({ isOpen: true, pieces: 0 });
  });

  it("shows the gem again for each new piece", () => {
    advanceHunt({ hunt: { ...started, pieces: 1 } });
    expect(stageStore.get().huntScene).toEqual({ isOpen: true, pieces: 1 });
    advanceHunt({ hunt: { ...started, pieces: 2 } });
    expect(stageStore.get().huntScene).toEqual({ isOpen: true, pieces: 2 });
  });

  it("stays hidden when nothing was found", () => {
    huntStore.set({ ...started, pieces: 1 });
    advanceHunt({ hunt: { ...started, pieces: 1, question: 1 } });
    expect(stageStore.get().huntScene.isOpen).toBe(false);
  });

  it("shows the empty gem after a reset before any piece was found", () => {
    huntStore.set(started);
    advanceHunt({ hunt: started, isRecap: true });
    expect(stageStore.get().huntScene).toEqual({ isOpen: true, pieces: 0 });
  });
});
