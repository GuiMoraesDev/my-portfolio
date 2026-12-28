import { useTranslations } from "next-intl";
import { useEffect } from "react";

import { advanceHunt } from "../utils/advanceHunt";
import {
  checkAnswer,
  hasConsole,
  questionHint,
  questionText,
} from "../utils/game";

import { useStore } from "@/stores/createStore";
import { huntStore } from "@/stores/hunt";

const tellConsole = (...lines: string[]) =>
  lines.forEach((line) => {
    // eslint-disable-next-line no-console
    console.log(`%c${line}`, "color: #ce8bb3; font: 600 14px monospace");
  });

export const useConsoleQuestions = () => {
  const t = useTranslations("hunt");
  const { pieces } = useStore(huntStore);

  useEffect(() => {
    if (pieces !== 1 || !hasConsole()) return;

    const whileAsking = (reply: () => void) => {
      if (huntStore.get().pieces === 1) reply();
      else tellConsole(t("no-question"));
    };

    Object.assign(window, {
      answer: (value: unknown) =>
        whileAsking(() => {
          const turn = checkAnswer({ value, hunt: huntStore.get(), t });
          tellConsole(...turn.lines);
          advanceHunt(turn.hunt);
        }),
      hint: () =>
        whileAsking(() =>
          tellConsole(questionHint({ hunt: huntStore.get(), t })),
        ),
    });

    tellConsole(t("console-intro"), questionText({ hunt: huntStore.get(), t }));
  }, [pieces, t]);
};
