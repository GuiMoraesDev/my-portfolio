import { describe, expect, it } from "@jest/globals";
import { renderHook } from "@testing-library/react";
import { useTranslations } from "next-intl";

import { playHunt } from "./game";

import { type Hunt, NEW_HUNT } from "@/stores/hunt";

const { result } = renderHook(() => useTranslations("hunt"));
const t = result.current;

const play = ({
  text,
  hunt = NEW_HUNT,
  canUseConsole = false,
}: {
  text: string;
  hunt?: Hunt;
  canUseConsole?: boolean;
}) => playHunt({ text, hunt, t, canUseConsole });

describe("playHunt", () => {
  it("leaves other commands to the terminal", () => {
    expect(play({ text: "whoami" })).toBeNull();
    expect(play({ text: "theme" })).toBeNull();
    expect(play({ text: "palette" })).toBeNull();
  });

  it("hides dot files unless asked", () => {
    expect(play({ text: "ls" })?.lines[0]).not.toContain(".secret");
    expect(play({ text: "ls -a" })?.lines[0]).toContain(".secret");
  });

  it("can be won in the terminal up to the second piece", () => {
    const secret = play({ text: "cat .secret" })?.lines[0].split(": ")[1];
    const password = play({ text: `rot13 ${secret}` })?.lines[0];
    let hunt = play({ text: `unlock ${password}` })!.hunt;
    expect(hunt.pieces).toBe(1);

    for (const reply of ["Object", "3", "falso"]) {
      hunt = play({ text: `answer ${reply}`, hunt })!.hunt;
    }
    expect(hunt.pieces).toBe(2);
  });

  it("keeps the question after a wrong answer", () => {
    const hunt = { ...NEW_HUNT, pieces: 1 };
    expect(play({ text: "answer null", hunt })?.hunt).toEqual(hunt);
  });

  it("sends desktop players to the console for the second piece", () => {
    const hunt = { ...NEW_HUNT, pieces: 1 };
    const turn = play({ text: "answer object", hunt, canUseConsole: true });
    expect(turn?.hunt.question).toBe(0);
    expect(turn?.lines[0]).toContain("console");
  });

  it("prints the palette to winners", () => {
    const hunt = { ...NEW_HUNT, pieces: 3 };
    expect(play({ text: "palette", hunt })?.lines).toContain(
      "  --color-plum: #ce8bb3;",
    );
  });

  it("starts over with /plum reset", () => {
    const hunt = { ...NEW_HUNT, pieces: 3, isPlum: true };
    expect(play({ text: "/plum reset", hunt })).toMatchObject({
      hunt: { ...NEW_HUNT, isPlaying: true },
      isRecap: true,
    });
  });
});
