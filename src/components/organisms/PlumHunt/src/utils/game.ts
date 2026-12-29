import { type useTranslations } from "next-intl";

import { paletteLines } from "./palette";

import { type Hunt, NEW_HUNT } from "@/stores/hunt";

type Translate = ReturnType<typeof useTranslations>;

export const PIECES = ["CE", "8B", "B3"];

const PASSWORD = "ripe plum";

const QUESTIONS = [["object"], ["3"], ["false", "falso"]];

const FILES = {
  "readme.txt": "readme",
  "gem.lock": "lock",
  ".secret": "secret",
};

export const hasConsole = () => !window.matchMedia("(pointer: coarse)").matches;

const rot13 = (text: string) =>
  text.replace(/[a-z]/gi, (letter) => {
    const base = letter <= "Z" ? 65 : 97;
    return String.fromCharCode(
      ((letter.charCodeAt(0) - base + 13) % 26) + base,
    );
  });

type HuntContext = { hunt: Hunt; t: Translate };

export const questionText = ({ hunt, t }: HuntContext) =>
  t("question", {
    number: hunt.question + 1,
    total: QUESTIONS.length,
    question: t(`questions.${hunt.question}.ask`),
  });

export const questionHint = ({ hunt, t }: HuntContext) =>
  t(`questions.${hunt.question}.hint`);

export type Turn = { hunt: Hunt; lines: string[]; isRecap?: boolean };

const nextStep = ({
  hunt,
  t,
  canUseConsole,
}: HuntContext & { canUseConsole: boolean }) => {
  if (hunt.pieces === 0) return [t("next.terminal")];
  if (hunt.pieces === 1) {
    return canUseConsole
      ? [t("next.console")]
      : [t("next.questions"), questionText({ hunt, t })];
  }
  return hunt.pieces === 2
    ? [t("next.relics"), t("next.look-around")]
    : [t("next.done")];
};

export const checkAnswer = ({
  value,
  hunt,
  t,
}: HuntContext & { value: unknown }): Turn => {
  const answer = String(value).trim().toLowerCase();

  if (!QUESTIONS[hunt.question].includes(answer)) {
    return { hunt, lines: [t("wrong", { hint: questionHint({ hunt, t }) })] };
  }

  const question = hunt.question + 1;
  if (question < QUESTIONS.length) {
    const next = { ...hunt, question };
    return {
      hunt: next,
      lines: [t("correct"), questionText({ hunt: next, t })],
    };
  }

  const next = { ...hunt, question: 0, pieces: 2 };
  return {
    hunt: next,
    lines: [
      t("found-second", { piece: PIECES[1] }),
      ...nextStep({ hunt: next, t, canUseConsole: false }),
    ],
  };
};

const readFile = ({ name, t }: { name: string; t: Translate }) => {
  if (!Object.hasOwn(FILES, name)) return t("no-file", { name });
  return t(`files.${FILES[name as keyof typeof FILES]}`, {
    scrambled: rot13(PASSWORD),
  });
};

const listFiles = (option: string) =>
  Object.keys(FILES)
    .filter((name) => option === "-a" || !name.startsWith("."))
    .join("   ");

export const HUNT_COMMANDS = [
  "ls",
  "cat",
  "rot13",
  "unlock",
  "answer",
  "hint",
  "palette",
  "theme",
];

export const playHunt = ({
  text,
  hunt,
  t,
  canUseConsole,
}: HuntContext & { text: string; canUseConsole: boolean }): Turn | null => {
  const [name, ...rest] = text.split(/\s+/);
  const value = rest.join(" ");
  const say = (...lines: string[]) => ({ hunt, lines });
  const continueWith = (next: Hunt) =>
    nextStep({ hunt: next, t, canUseConsole });

  switch (name.toLowerCase()) {
    case "/plum": {
      const progress = value.toLowerCase() === "reset" ? NEW_HUNT : hunt;
      const next = { ...progress, isPlaying: true };
      const pieces = PIECES.slice(0, next.pieces).join(" ");
      return {
        hunt: next,
        isRecap: next.pieces < PIECES.length,
        lines: [
          t("status", { count: next.pieces, pieces }).trim(),
          ...continueWith(next),
        ],
      };
    }

    case "ls":
      return say(listFiles(value));

    case "cat":
      return say(readFile({ name: value, t }));

    case "rot13":
      return say(rot13(value) || t("rot13-empty"));

    case "unlock": {
      if (hunt.pieces > 0) return say(t("already-open"));
      if (value.toLowerCase() !== PASSWORD) return say(t("wrong-password"));
      const next = { ...hunt, isPlaying: true, pieces: 1 };
      return {
        hunt: next,
        lines: [t("found-first", { piece: PIECES[0] }), ...continueWith(next)],
      };
    }

    case "answer":
      if (hunt.pieces !== 1) return say(t("no-question"));
      return canUseConsole
        ? say(...continueWith(hunt))
        : checkAnswer({ value, hunt, t });

    case "hint":
      if (hunt.pieces === 0) return say(t("hint-files"));
      return hunt.pieces === 1 && !canUseConsole
        ? say(questionHint({ hunt, t }))
        : say(...continueWith(hunt));

    case "palette":
      return hunt.pieces < PIECES.length ? null : say(...paletteLines());

    case "theme":
      return hunt.pieces < PIECES.length
        ? null
        : { hunt: { ...hunt, isPlum: !hunt.isPlum }, lines: [t("theme")] };

    default:
      return null;
  }
};
