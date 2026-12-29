import { getTranslations } from "next-intl/server";
import { type CSSProperties } from "react";

import { Race } from "./src/components/Race";

import { NearbyPill } from "@/components/molecules/VisitorPill";

type Job = { id: string; country: "US" | "CH"; tools: string[] };

const JOBS: Job[] = [
  {
    id: "resquared",
    country: "US",
    tools: ["React", "Next.js", "TypeScript", "Playwright", "Sentry", "GKE"],
  },
  {
    id: "globalpassport",
    country: "US",
    tools: ["Next.js", "Tailwind CSS", "Monorepo"],
  },
  { id: "blissbook", country: "US", tools: ["Next.js", "Chromatic"] },
  {
    id: "media-contactless",
    country: "CH",
    tools: ["TypeScript", "styled-components", "Yarn Workspaces"],
  },
];

const ACHIEVEMENTS = [
  { id: "tests", share: 0.03 },
  { id: "clicks", share: 0.36 },
  { id: "cpu", share: 0.055 },
] as const;

const latestIn = (country: Job["country"]) =>
  JOBS.find((job) => job.country === country)?.id;

export const Experience = async () => {
  const t = await getTranslations("home.experience");

  return (
    <ul>
      {JOBS.map(({ id, country, tools }) => (
        <li
          key={id}
          id={id}
          className="motion-rise grid gap-x-8 gap-y-2 border-t border-border-subtle py-7 sm:grid-cols-[8.125rem_1fr]"
        >
          <p className="pt-0.75 font-mono text-sm text-text-muted">
            {t(`${id}.period`)}
          </p>
          <div className="flex min-w-0 flex-col gap-3">
            <div>
              <h3 className="text-lg font-medium">{t(`${id}.title`)}</h3>
              <p className="mt-0.5 text-sm text-text-muted">
                {t(`places.${country}`)}
                {id === latestIn(country) && <NearbyPill country={country} />}
              </p>
            </div>
            <p className="max-w-[62ch] leading-relaxed text-text-secondary">
              {t(`${id}.body`)}
            </p>
            {id === "resquared" && <Achievements />}
            <p className="font-mono text-sm text-text-muted">
              {tools.join(" · ")}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

const Achievements = async () => {
  const t = await getTranslations("home.experience.achievements");

  return (
    <Race title={t("title")} again={t("again")}>
      {ACHIEVEMENTS.map(({ id, share }) => (
        <li key={id} className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="text-text-secondary">{t(`${id}.label`)}</span>
            <span className="font-mono text-text-muted">
              {t(`${id}.before`)} <span aria-hidden>→</span>{" "}
              <span className="font-body text-3xl font-semibold tracking-tight text-accent-500 sm:text-4xl">
                {t(`${id}.after`)}
              </span>
            </span>
          </div>
          <div aria-hidden className="flex flex-col gap-1.5">
            <Lane share={1} className="bg-border-strong" />
            <Lane share={share} className="bg-accent-500" />
          </div>
          {id !== "cpu" && (
            <p className="race-note text-sm text-text-muted">
              {t(`${id}.speed`)}
            </p>
          )}
        </li>
      ))}
    </Race>
  );
};

type LaneProps = { share: number; className: string };

const Lane = ({ share, className }: LaneProps) => (
  <div
    className={`race-lane ${className}`}
    style={{ width: `${share * 100}%`, "--share": share } as CSSProperties}
  />
);
