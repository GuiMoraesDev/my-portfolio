import { describe, expect, it, jest } from "@jest/globals";
import { renderHook } from "@testing-library/react";

import { huntStore, NEW_HUNT } from "@/stores/hunt";
import { type track } from "@/utils/analytics";

const send = jest.fn<typeof track>();
jest.doMock("@/utils/analytics", () => ({ track: send }));

type ConsoleGame = { answer: (value: unknown) => void; hint: () => void };

describe("useConsoleQuestions", () => {
  it("tracks answers and hints without the typed text", async () => {
    const { useConsoleQuestions } = await import("./useConsoleQuestions");
    Object.assign(window, { matchMedia: () => ({ matches: false }) });
    jest.spyOn(console, "log").mockImplementation(() => undefined);
    huntStore.set({ ...NEW_HUNT, isPlaying: true, pieces: 1 });
    renderHook(() => useConsoleQuestions());

    const game = window as unknown as ConsoleGame;
    game.answer("my secret");
    game.hint();
    game.answer("object");

    expect(send.mock.calls.map(([{ properties }]) => properties)).toEqual([
      { question: 1, action: "wrong" },
      { question: 1, action: "hint" },
      { question: 1, action: "right" },
    ]);
  });
});
