export const HOME_ZONE = "America/Sao_Paulo";

const WORKDAY_HOURS = 9;

type SourceId = "linkedin" | "github" | "google" | "direct" | "other";

export type Source = { id: SourceId; name: string };

const KNOWN_SOURCES = [
  { id: "linkedin", name: "LinkedIn", hosts: ["linkedin.com", "lnkd.in"] },
  { id: "github", name: "GitHub", hosts: ["github.com"] },
  { id: "google", name: "Google", hosts: ["google.com"] },
] as const;

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

const isPartOf = ({ host, domain }: { host: string; domain: string }) =>
  host === domain || host.endsWith(`.${domain}`);

export const findSource = ({
  from,
  referrer,
  siteHost,
}: {
  from: string | null;
  referrer: string;
  siteHost: string;
}): Source => {
  const host = hostOf(referrer);
  const known =
    KNOWN_SOURCES.find(({ id }) => id === from) ??
    KNOWN_SOURCES.find(({ id, hosts }) =>
      id === "google"
        ? /^(.+\.)?google\.[a-z]{2,3}(\.[a-z]{2})?$/.test(host)
        : hosts.some((domain) => isPartOf({ host, domain })),
    );

  if (known) return { id: known.id, name: known.name };
  if (!host || host === siteHost.replace(/^www\./, "")) {
    return { id: "direct", name: "" };
  }
  return { id: "other", name: host };
};

type ZonedMoment = { zone: string; now: Date };

export const minutesIntoDay = ({ zone, now }: ZonedMoment) => {
  const [hours, minutes] = now
    .toLocaleTimeString("en-GB", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
    .split(":")
    .map(Number);
  return hours * 60 + minutes;
};

export const hoursAheadOf = ({
  zone,
  otherZone,
  now,
}: ZonedMoment & { otherZone: string }) => {
  const difference =
    (minutesIntoDay({ zone, now }) - minutesIntoDay({ zone: otherZone, now })) /
    60;
  return ((difference + 36) % 24) - 12;
};

export const sharedHours = (hoursAhead: number) =>
  Math.max(0, WORKDAY_HOURS - Math.abs(hoursAhead));

export const dayPeriod = (moment: ZonedMoment) => {
  const hour = minutesIntoDay(moment) / 60;
  if (hour >= 5 && hour < 12) return "morning";
  return hour >= 12 && hour < 18 ? "afternoon" : "evening";
};

export const formatTime = ({
  zone,
  now,
  isHour12,
}: ZonedMoment & { isHour12: boolean }) =>
  now.toLocaleTimeString(isHour12 ? "en-US" : "en-GB", {
    timeZone: zone,
    hour: "numeric",
    minute: "2-digit",
  });

export const languageOf = (country: string) =>
  `${new Intl.Locale(`und-${country}`).maximize().language}-${country}`;

export const usesHour12 = (languageTag: string) =>
  new Intl.DateTimeFormat(languageTag, { hour: "numeric" }).resolvedOptions()
    .hour12 ?? false;
