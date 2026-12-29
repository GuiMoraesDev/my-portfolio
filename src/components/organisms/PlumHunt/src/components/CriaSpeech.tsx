"use client";

import { useTranslations } from "next-intl";
import { type ReactNode } from "react";

import { BalloonTail } from "./BalloonTail";
import { CriaPortrait } from "./CriaPortrait";
import { TypedText } from "./TypedText";

import { DialogDescription, DialogTitle } from "@/components/atoms/Dialog";

type CriaSpeechProps = { text: string; children: ReactNode };

export const CriaSpeech = ({ text, children }: CriaSpeechProps) => {
  const t = useTranslations("hunt.scene");

  return (
    <div className="flex flex-col items-end gap-6 sm:flex-row sm:items-center sm:justify-end sm:gap-8">
      <div className="story-balloon relative max-w-130 bg-text-primary px-5 py-4 text-left font-mono text-plum-900">
        <DialogTitle className="mb-1 text-sm text-balloon-link">
          {t("speaker")}
        </DialogTitle>
        <DialogDescription className="text-sm leading-relaxed sm:text-base">
          <TypedText text={text} />
        </DialogDescription>
        {children}
        <BalloonTail />
      </div>
      <CriaPortrait speech={text} />
    </div>
  );
};
