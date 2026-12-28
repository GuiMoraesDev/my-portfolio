"use client";

import { useLocale } from "next-intl";
import {
  createContext,
  type PropsWithChildren,
  useContext,
  useSyncExternalStore,
} from "react";

import { useStore } from "@/stores/createStore";
import { stageStore } from "@/stores/stage";
import { visitorStore } from "@/stores/visitor";
import {
  findSource,
  formatTime,
  HOME_ZONE,
  hoursAheadOf,
  languageOf,
  type Source,
  usesHour12,
} from "@/utils/visitor";

const CountryContext = createContext<string | null>(null);

export const VisitorProvider = ({
  country,
  children,
}: PropsWithChildren<{ country: string | null }>) => (
  <CountryContext value={country}>{children}</CountryContext>
);

const MINUTE = 60_000;

const subscribeToClock = (onChange: () => void) => {
  const clock = setInterval(onChange, 5_000);
  return () => clearInterval(clock);
};

const currentMinute = () => Math.floor(Date.now() / MINUTE);

type Arrival = { source: Source; previewCountry: string | null };

let arrival: Arrival | null = null;

const readArrival = (): Arrival => {
  if (arrival) return arrival;
  const params = new URLSearchParams(window.location.search);
  arrival = {
    source: findSource({
      from: params.get("from"),
      referrer: document.referrer,
      siteHost: window.location.hostname,
    }),
    previewCountry:
      process.env.NODE_ENV === "development" ? params.get("country") : null,
  };
  return arrival;
};

const asCountryCode = (value: string | null) =>
  value && /^[a-z]{2}$/i.test(value) ? value.toUpperCase() : null;

export const useVisitor = () => {
  const requestCountry = useContext(CountryContext);
  const locale = useLocale();
  const { isStandard, isHour12: pickedHour12 } = useStore(stageStore);
  const { visits, intent, toldOnVisit } = useStore(visitorStore);
  const minute = useSyncExternalStore(
    subscribeToClock,
    currentMinute,
    () => null,
  );

  if (minute === null) return null;

  const { source, previewCountry } = readArrival();
  const now = new Date(minute * MINUTE);
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const country = asCountryCode(previewCountry ?? requestCountry);
  const isHour12 =
    !isStandard &&
    (pickedHour12 ??
      usesHour12(country ? languageOf(country) : navigator.language));
  const isBack = visits > 1;

  return {
    now,
    zone,
    country,
    source,
    isStandard,
    isHour12,
    hasPickedFormat: pickedHour12 !== null,
    isBack,
    isReturning: isBack && !isStandard && !!intent && toldOnVisit < visits,
    countryName: country
      ? new Intl.DisplayNames(locale, { type: "region" }).of(country)
      : undefined,
    hoursAhead: hoursAheadOf({ zone, otherZone: HOME_ZONE, now }),
    time: formatTime({ zone, now, isHour12 }),
    homeTime: formatTime({ zone: HOME_ZONE, now, isHour12 }),
  };
};

export type Visitor = NonNullable<ReturnType<typeof useVisitor>>;
