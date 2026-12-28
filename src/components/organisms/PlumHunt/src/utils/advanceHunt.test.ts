import { beforeEach, describe, expect, it, jest } from "@jest/globals";

import { advanceHunt } from "./advanceHunt";

import { huntStore, NEW_HUNT } from "@/stores/hunt";
import { stageStore } from "@/stores/stage";

const started = { ...NEW_HUNT, isPlaying: true };

describe("advanceHunt", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    huntStore.set(NEW_HUNT);
    stageStore.set({ shownPieces: null });
  });

  it("keeps the empty gem on screen when the game starts", () => {
    advanceHunt(started);
    jest.runAllTimers();
    expect(stageStore.get().shownPieces).toBe(0);
  });

  it("shows the gem again for each new piece", () => {
    advanceHunt({ ...started, pieces: 1 });
    expect(stageStore.get().shownPieces).toBe(1);
    advanceHunt({ ...started, pieces: 2 });
    expect(stageStore.get().shownPieces).toBe(2);
    jest.runAllTimers();
    expect(stageStore.get().shownPieces).toBeNull();
  });

  it("stays hidden when nothing was found", () => {
    huntStore.set({ ...started, pieces: 1 });
    advanceHunt({ ...started, pieces: 1, question: 1 });
    expect(stageStore.get().shownPieces).toBeNull();
  });

  it("shows the empty gem after a reset", () => {
    huntStore.set({ ...started, pieces: 3 });
    advanceHunt(started);
    expect(stageStore.get().shownPieces).toBe(0);
  });
});
