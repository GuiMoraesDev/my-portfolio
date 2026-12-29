import { getTranslations } from "next-intl/server";
import { type ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

import { Icon } from "@/components/atoms/Icon";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_PATH,
} from "@/constants/socialMedia";

const PROFILES = [
  { id: "github", href: GITHUB_URL },
  { id: "linkedin", href: LINKEDIN_URL },
];

const baseLink =
  "inline-flex h-11 items-center justify-center gap-2 rounded-md text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500";

export const SocialMedia = async ({
  className,
  ...props
}: ComponentProps<"div">) => {
  const t = await getTranslations("presentation");

  return (
    <div
      className={twMerge("flex flex-wrap items-center gap-3", className)}
      {...props}
    >
      <a
        href={RESUME_PATH}
        target="_blank"
        rel="noopener noreferrer"
        className={twMerge(
          baseLink,
          "group bg-text-primary px-4 text-bg-canvas hover:bg-white",
        )}
      >
        <Icon
          name="Download"
          size="sm"
          className="group-hover:animate-download"
        />
        {t("my-resume")}
      </a>

      <a
        href={`mailto:${EMAIL}`}
        className={twMerge(
          baseLink,
          "border border-border-strong px-4 hover:bg-bg-elevated",
        )}
      >
        {t("email-me")}
      </a>

      <div className="flex gap-3 max-sm:-ml-2.5">
        {PROFILES.map(({ id, href }) => (
          <a
            key={id}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={twMerge(
              baseLink,
              "px-2.5 text-text-secondary hover:text-text-primary",
            )}
          >
            {t(`my-${id}`)}
          </a>
        ))}
      </div>
    </div>
  );
};
