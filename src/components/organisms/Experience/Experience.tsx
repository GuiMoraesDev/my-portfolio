import { getTranslations } from "next-intl/server";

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
  { id: "tests", remaining: "3%" },
  { id: "clicks", remaining: "36%" },
  { id: "cpu", remaining: "5.5%" },
];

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
    <>
      <h4 className="mt-3 font-medium">{t("title")}</h4>
      <ul className="mt-1 mb-4 flex flex-col gap-7">
        {ACHIEVEMENTS.map(({ id, remaining }) => (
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
            <div
              aria-hidden
              className="h-1.5 overflow-clip rounded-xs bg-border-subtle"
            >
              <div
                style={{ width: remaining }}
                className="motion-shrink h-full rounded-xs bg-accent-500"
              />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};
