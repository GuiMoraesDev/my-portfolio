"use client";

import { useTranslations } from "next-intl";

import { markedAs } from "./parts";

import { type Visitor } from "@/provider/src/VisitorProvider";
import { dayPeriod } from "@/utils/visitor";

const welcomeFor = ({ isBack, source }: Visitor) => {
  if (isBack) return "back";
  return source.id === "direct" ? "new" : "source";
};

export const Greeting = ({ visitor }: { visitor: Visitor }) => {
  const t = useTranslations("cria");

  if (visitor.isStandard) return t("standard-greeting");

  return (
    <>
      {t.rich(`greeting.${welcomeFor(visitor)}`, {
        period: dayPeriod(visitor),
        name: visitor.source.name,
        zone: markedAs("zone"),
        source: markedAs("source"),
        visits: markedAs("visits"),
      })}{" "}
      {t("made-for-you")}
    </>
  );
};
