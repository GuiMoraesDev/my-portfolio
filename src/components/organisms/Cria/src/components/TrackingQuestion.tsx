"use client";

import { useTranslations } from "next-intl";
import { type MouseEvent } from "react";

import { Line, Note, OptionButton, QuietButton } from "./parts";

import { visitorStore } from "@/stores/visitor";
import { type TrackingLevel } from "@/utils/analytics";

type TrackingQuestionProps = { onExplain: () => void };

export const TrackingQuestion = ({ onExplain }: TrackingQuestionProps) => {
  const t = useTranslations("cria.tracking");
  const tSeeHow = useTranslations("cria.see-how");

  const answer =
    (tracking: TrackingLevel) =>
    ({ currentTarget }: MouseEvent<HTMLElement>) => {
      currentTarget.closest<HTMLElement>("[data-balloon]")?.focus();
      visitorStore.set({ tracking });
    };

  return (
    <>
      <Line>{t("ask")}</Line>
      <Note>{t("details")}</Note>
      <div className="grid grid-cols-2 gap-2 pt-1 pb-1.5">
        <OptionButton onClick={answer("all")}>{t("all")}</OptionButton>
        <OptionButton onClick={answer("anonymous")}>
          {t("anonymous")}
        </OptionButton>
      </div>
      <QuietButton onClick={onExplain} className="self-start">
        {tSeeHow("open")}
      </QuietButton>
    </>
  );
};
