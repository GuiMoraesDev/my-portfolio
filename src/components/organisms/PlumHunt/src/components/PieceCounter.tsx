"use client";

import { useTranslations } from "next-intl";

export const PieceCounter = ({ pieces }: { pieces: number }) => {
  const t = useTranslations("hunt");

  return (
    <p
      data-testid="piece-counter"
      className="piece-counter font-mono text-lg text-text-primary"
    >
      {t("counter", { count: pieces })}
    </p>
  );
};
