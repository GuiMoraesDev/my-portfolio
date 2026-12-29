"use client";

import { useLocale, useTranslations } from "next-intl";

import { Line, QuietButton } from "./parts";

import { type Visitor } from "@/provider/src/VisitorProvider";
import { useStore } from "@/stores/createStore";
import { huntStore } from "@/stores/hunt";
import { visitorStore } from "@/stores/visitor";
import { canAskToTrack, TRACKING_LEVELS } from "@/utils/analytics";

const zoneName = ({ zone, locale }: { zone: string; locale: string }) =>
  new Intl.DateTimeFormat(locale, {
    timeZone: zone,
    timeZoneName: "longGeneric",
  })
    .formatToParts()
    .find(({ type }) => type === "timeZoneName")?.value ?? zone;

type SeeHowProps = { visitor: Visitor; onBack: () => void };

export const SeeHow = ({ visitor, onBack }: SeeHowProps) => {
  const t = useTranslations("cria.see-how");
  const tTracking = useTranslations("cria.tracking");
  const tAnswers = useTranslations("cria.intents");
  const locale = useLocale();
  const { visits, intent, tracking } = useStore(visitorStore);
  const { isPlaying, pieces } = useStore(huntStore);

  const facts = [
    { id: "zone", value: zoneName({ zone: visitor.zone, locale }) },
    { id: "country", value: visitor.countryName ?? t("country.unknown") },
    { id: "source", value: visitor.source.name || t("source.direct") },
    { id: "visits", value: String(visits) },
    { id: "told", value: intent ? tAnswers(intent) : t("told.nothing") },
    ...(isPlaying
      ? [{ id: "hunt", value: t("hunt.progress", { pieces }) }]
      : []),
    ...(canAskToTrack
      ? [{ id: "usage", value: t(`usage.${tracking ?? "unanswered"}`) }]
      : []),
    { id: "counts", value: t("counts.value") },
    { id: "errors", value: t("errors.value") },
  ];

  return (
    <>
      <Line>{t("title")}</Line>
      <dl
        tabIndex={0}
        className="flex max-h-[min(44vh,330px)] flex-col gap-3 overflow-y-auto py-1"
      >
        {facts.map(({ id, value }) => (
          <div key={id}>
            <dt className="text-[13px] text-balloon-muted">
              {t(`${id}.label`)}
            </dt>
            <dd className="text-[15px] font-semibold text-plum-900">{value}</dd>
            <dd className="text-sm leading-snug text-balloon-ink">
              {t(`${id}.how`)}
            </dd>
          </div>
        ))}
      </dl>
      {canAskToTrack && (
        <div
          role="group"
          aria-label={t("usage.label")}
          className="flex flex-wrap gap-x-4 border-t border-balloon-line"
        >
          {TRACKING_LEVELS.map((level) => (
            <QuietButton
              key={level}
              data-testid={`tracking-${level}`}
              aria-pressed={tracking === level}
              onClick={() => visitorStore.set({ tracking: level })}
              className="aria-pressed:font-semibold aria-pressed:text-balloon-link aria-pressed:no-underline"
            >
              {tTracking(level)}
            </QuietButton>
          ))}
        </div>
      )}
      <QuietButton onClick={onBack} className="self-start">
        {t("back")}
      </QuietButton>
    </>
  );
};
