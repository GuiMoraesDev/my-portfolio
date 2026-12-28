import { getTranslations } from "next-intl/server";

import { Tag } from "@/components/atoms/Tag";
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

export const Experience = async () => {
  const t = await getTranslations("home.experience");

  return (
    <ul>
      {JOBS.map(({ id, country, tools }) => (
        <li
          key={id}
          id={id}
          className="motion-rise group grid gap-x-8 gap-y-2 border-t border-border-subtle py-7 sm:grid-cols-[8.125rem_1fr]"
        >
          <p className="pt-0.75 font-mono text-[13px] text-text-muted transition group-hover:text-accent-500">
            {t(`${id}.period`)}
          </p>
          <div className="flex min-w-0 flex-col gap-3">
            <div>
              <h3 className="text-lg font-medium">{t(`${id}.title`)}</h3>
              <p className="mt-0.5 text-sm text-text-muted">
                {t(`places.${country}`)}
                <NearbyPill country={country} />
              </p>
            </div>
            <p className="max-w-[62ch] text-[15px] leading-relaxed text-text-secondary">
              {t(`${id}.body`)}
            </p>
            {id === "resquared" && <Achievements />}
            <ul className="flex flex-wrap gap-2">
              {tools.map((tool) => (
                <Tag key={tool}>{tool}</Tag>
              ))}
            </ul>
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
      <h4 className="mt-3 text-[15px] font-medium text-accent-500">
        {t("title")}
      </h4>
      <ul className="mt-1 mb-2 flex flex-col gap-4.5">
        {ACHIEVEMENTS.map(({ id, remaining }) => (
          <li key={id} className="flex flex-col gap-2">
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 text-sm">
              <span className="text-text-secondary">{t(`${id}.label`)}</span>
              <span className="font-mono text-[13px] text-text-muted">
                {t(`${id}.before`)} <span aria-hidden>→</span>{" "}
                <span className="font-medium text-accent-500">
                  {t(`${id}.after`)}
                </span>
              </span>
            </div>
            <div
              aria-hidden
              className="h-1 overflow-clip rounded-xs bg-border-subtle"
            >
              <div
                style={{ width: remaining }}
                className="motion-shrink h-full rounded-xs bg-linear-to-r from-plum-300 to-accent-500"
              />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};
