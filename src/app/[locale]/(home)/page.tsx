import { getTranslations } from "next-intl/server";

import { Tag } from "@/components/atoms/Tag";
import { Section } from "@/components/molecules/Section";
import { SocialMedia } from "@/components/molecules/SocialMedia";
import {
  HomeTime,
  NewPostPill,
  StartHerePill,
} from "@/components/molecules/VisitorPill";
import { Cria } from "@/components/organisms/Cria";
import { Experience } from "@/components/organisms/Experience";
import { PlumHunt, Relic } from "@/components/organisms/PlumHunt";
import { Teammates } from "@/components/organisms/Teammates";
import { TerminalContact } from "@/components/organisms/TerminalContact";
import { VisitorScene } from "@/components/organisms/VisitorScene";
import { POSTS } from "@/constants/posts";
import { CRIA_URL, RPS_URL, TASKFLOW_URL } from "@/constants/projects";
import { getYearsOfExperience } from "@/utils/yearsOfExperience";

const FOCUS_AREAS = ["architecture", "quality", "ai"] as const;

const TOOLS = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "GraphQL",
  "Node.js",
  "PostgreSQL",
  "Playwright",
  "Jest",
  "GitHub Actions",
  "Sentry",
];

export default async function Home() {
  const t = await getTranslations();

  return (
    <div className="flex flex-col gap-28">
      <section
        id="intro"
        data-testid="presentation"
        className="flex flex-col gap-8 pt-10 md:pt-24"
      >
        <div className="flex flex-col gap-5">
          <p
            data-testid="my-title"
            className="motion-enter font-mono text-sm text-accent-500"
          >
            {t("presentation.title")}
          </p>

          <h1 className="motion-enter motion-enter-delay-1 max-w-[18ch] text-4xl leading-[1.05] font-semibold tracking-tight text-balance md:text-6xl">
            {t("presentation.headline")}
          </h1>

          <p className="motion-enter motion-enter-delay-2 max-w-[58ch] text-lg leading-relaxed text-text-secondary">
            {t("presentation.subtitle", { years: getYearsOfExperience() })}
          </p>

          <p className="motion-enter motion-enter-delay-3 text-[15px] text-text-secondary">
            {t("presentation.based-in")} <HomeTime /> ·{" "}
            {t("presentation.availability")}
          </p>
        </div>

        <SocialMedia className="motion-enter motion-enter-delay-3" />

        <TerminalContact />
      </section>

      <Section id="experience" label={t("home.experience.label")}>
        <Experience />
      </Section>

      <Relic name="mug" className="right-[9%]" />

      <Teammates />

      <SectionPair>
        <Section id="what-i-do" label={t("home.focus.label")}>
          <ul className="grid gap-px overflow-hidden rounded-lg border border-border-subtle bg-border-subtle md:grid-cols-3">
            {FOCUS_AREAS.map((area) => (
              <li
                key={area}
                className="flex flex-col gap-2 bg-bg-canvas p-6 transition hover:bg-bg-elevated"
              >
                <h3 className="font-medium">{t(`home.focus.${area}.title`)}</h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {t(`home.focus.${area}.body`)}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="tools" label={t("home.stack.label")}>
          <ul className="flex flex-wrap gap-2">
            {TOOLS.map((tool) => (
              <Tag key={tool}>{tool}</Tag>
            ))}
          </ul>
        </Section>
      </SectionPair>

      <Relic name="disk" className="left-[38%]" />

      <Section id="writing" label={t("home.writing.label")}>
        <ul>
          {POSTS.map(({ id, href, publishedAt }) => (
            <li key={id} className="motion-rise border-t border-border-subtle">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-6 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
              >
                <span className="flex flex-col gap-1">
                  <span className="font-medium">
                    {t(`home.writing.${id}.title`)}
                    <NewPostPill publishedAt={publishedAt} />
                  </span>
                  <span className="text-sm leading-relaxed text-text-secondary">
                    {t(`home.writing.${id}.body`)}
                  </span>
                </span>
                <CallToAction>{t("home.writing.cta")}</CallToAction>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Relic name="cartridge" className="right-[24%]" />

      <Section id="side-projects" label={t("home.projects.label")}>
        <ul className="flex flex-col gap-3">
          <ProjectCard
            href={TASKFLOW_URL}
            title="taskflow"
            pill={<StartHerePill />}
            description={t("home.projects.taskflow")}
            cta={t("home.projects.cta-code")}
          />
          <ProjectCard
            href={CRIA_URL}
            title="cria-virtual"
            description={t("home.projects.cria-virtual")}
            cta={t("home.projects.cta-code")}
          />
          <ProjectCard
            href={RPS_URL}
            title="Rock Paper Scissors"
            description={t("terminal.commands.games.rps-description")}
            cta={t("home.projects.cta")}
          />
        </ul>
      </Section>

      <VisitorScene />
      <PlumHunt />
      <Cria />
    </div>
  );
}

const SectionPair = ({ children }: { children: React.ReactNode }) => (
  <div className="flex flex-col gap-14">{children}</div>
);

const CallToAction = ({ children }: { children: React.ReactNode }) => (
  <span className="font-mono text-sm whitespace-nowrap text-accent-500">
    {children}{" "}
    <span
      aria-hidden
      className="inline-block transition group-hover:translate-x-1"
    >
      →
    </span>
  </span>
);

type ProjectCardProps = {
  href: string;
  title: string;
  description: string;
  cta: string;
  pill?: React.ReactNode;
};

const ProjectCard = ({
  href,
  title,
  description,
  cta,
  pill,
}: ProjectCardProps) => (
  <li className="motion-rise">
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="motion-hover-lift group flex flex-col gap-3 rounded-lg border border-border-subtle bg-bg-elevated p-6 hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500 has-data-custom:border-visit-edge has-data-custom:shadow-[0_0_48px_rgba(127,240,226,0.14)] md:flex-row md:items-center md:justify-between md:gap-8"
    >
      <div className="flex flex-col gap-2">
        <h3 className="font-medium">
          {title}
          {pill}
        </h3>
        <p className="max-w-[60ch] text-sm leading-relaxed text-text-secondary">
          {description}
        </p>
      </div>
      <CallToAction>{cta}</CallToAction>
    </a>
  </li>
);
