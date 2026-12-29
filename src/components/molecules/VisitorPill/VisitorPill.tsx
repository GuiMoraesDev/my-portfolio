"use client";

import { useTranslations } from "next-intl";

import { Pill } from "@/components/molecules/BasedOn";
import { isNewPost } from "@/constants/posts";
import { useVisitor, type Visitor } from "@/provider/src/VisitorProvider";
import { useStore } from "@/stores/createStore";
import { visitorStore } from "@/stores/visitor";
import { hoursAheadOf } from "@/utils/visitor";

const SWISS_ZONE = "Europe/Zurich";

const findSwissDistance = ({ zone, now }: Visitor) => {
  const hours = hoursAheadOf({ zone, otherZone: SWISS_ZONE, now });
  if (hours === 0) return "same-zone";
  return Math.abs(hours) === 1 ? "one-hour" : null;
};

export const NearbyPill = ({ country }: { country: "US" | "CH" }) => {
  const t = useTranslations("visitor.nearby");
  const visitor = useVisitor();

  if (!visitor || visitor.isStandard) return null;
  if (visitor.country === country) {
    return <Pill reason="country">{t("same-country")}</Pill>;
  }

  const distance = country === "CH" && findSwissDistance(visitor);
  return distance ? <Pill reason="zone">{t(distance)}</Pill> : null;
};

export const NewPostPill = ({ publishedAt }: { publishedAt?: string }) => {
  const t = useTranslations("visitor");
  const visitor = useVisitor();
  const { previousVisitAt } = useStore(visitorStore);

  if (!visitor || visitor.isStandard) return null;
  if (!isNewPost({ publishedAt, since: previousVisitAt })) return null;

  return (
    <Pill reason="visits" isFocusable={false}>
      {t("new-post")}
    </Pill>
  );
};

export const StartHerePill = () => {
  const t = useTranslations("visitor");
  const visitor = useVisitor();
  const { intent } = useStore(visitorStore);

  if (!visitor || visitor.isStandard || intent !== "engineering") return null;

  return (
    <Pill
      reason={visitor.isReturning ? "told-before" : "told"}
      isFocusable={false}
    >
      {t("start-here")}
    </Pill>
  );
};
