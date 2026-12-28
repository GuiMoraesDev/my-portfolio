import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { LINKEDIN_URL } from "@/constants/socialMedia";

const TEAMMATES = [
  { id: "pierre-alexandre", name: "Pierre-Alexandre St-Jean" },
  { id: "emanoel-faria", name: "Emanoel Faria" },
  { id: "antoine-meunier", name: "Antoine Meunier" },
];

export const Teammates = async () => {
  const t = await getTranslations("home.teammates");

  return (
    <section id="teammates" className="flex flex-col gap-7">
      <h2 className="text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
        {t("title")}
      </h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {TEAMMATES.map(({ id, name }) => (
          <li
            key={id}
            className="motion-rise motion-hover-lift rounded-xl border border-[#5c2c4b] bg-[#35182b] p-6 hover:border-border-strong"
          >
            <figure className="flex flex-col gap-5">
              <figcaption className="flex min-h-16 items-center gap-3">
                <Image
                  src={`/teammates/${id}.png`}
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 rounded-full object-cover"
                />
                <span className="flex flex-col">
                  <span className="font-medium">{name}</span>
                  <span className="text-[13px] text-plum-200">
                    {t(`${id}.role`)}
                  </span>
                </span>
              </figcaption>
              <blockquote className="leading-relaxed text-pretty text-plum-50">
                {t(`${id}.quote`)}
              </blockquote>
            </figure>
          </li>
        ))}
      </ul>
      <a
        href={`${LINKEDIN_URL}/details/recommendations/`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-fit text-sm text-plum-200 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
      >
        {t("read-more")}
      </a>
    </section>
  );
};
