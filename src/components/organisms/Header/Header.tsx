"use client";

import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useTransition } from "react";
import { twMerge } from "tailwind-merge";

import { LogoMark, LogoWordmark } from "@/components/atoms/Logo";
import { SITE_NAME } from "@/constants/site";
import { isPageScrolled, useScrollCheck } from "@/hooks/useScrollCheck";
import { useStore } from "@/stores/createStore";
import { stageStore } from "@/stores/stage";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500";

const linkClassName = twMerge(
  "rounded-sm py-3 text-sm transition hover:text-text-primary",
  focusRing,
);

export const Header = () => {
  const t = useTranslations("links");
  const isDocked = useScrollCheck(isPageScrolled);
  const { isStandard } = useStore(stageStore);
  const isSharingRoom = isDocked && !isStandard;

  return (
    <header
      data-testid="header"
      className={twMerge(
        "sticky top-0 z-3 w-full border-b border-plum-100/12 transition-colors duration-400",
        isDocked && "bg-bg-canvas/88 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex min-h-16 w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-4 md:px-8">
        <a
          href="#top"
          className={twMerge("flex items-center gap-2.5 rounded-sm", focusRing)}
        >
          <LogoMark className="size-8" />
          <LogoWordmark className="hidden h-4.5 sm:block" />
          <span className="sr-only">{SITE_NAME}</span>
        </a>

        <nav className="ml-auto flex flex-wrap items-center justify-end gap-x-2 min-[380px]:gap-x-4">
          <a
            href="#top"
            className={twMerge(
              linkClassName,
              isSharingRoom && "max-[699px]:hidden",
            )}
          >
            {t("home")}
          </a>
          <a
            href="#contact"
            className={twMerge(linkClassName, "text-text-secondary")}
          >
            {t("contact")}
          </a>
          <LanguageSwitcher
            className={isSharingRoom ? "max-[389px]:hidden" : undefined}
          />
        </nav>
      </div>
    </header>
  );
};

let scrollBeforeSwitch: number | null = null;

const LanguageSwitcher = ({ className }: { className?: string }) => {
  const locale = useLocale();
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (scrollBeforeSwitch === null) return;
    window.scrollTo({ top: scrollBeforeSwitch, behavior: "instant" });
    scrollBeforeSwitch = null;
  }, [locale]);

  const handleLanguageChange = () => {
    const nextLocale = locale === "en" ? "pt" : "en";
    scrollBeforeSwitch = window.scrollY;
    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; SameSite=Lax`;
    startTransition(() => router.refresh());
  };

  return (
    <button
      disabled={isPending}
      type="button"
      data-testid="language-switcher"
      aria-label={
        locale === "en"
          ? "Switch language to Portuguese"
          : "Switch language to English"
      }
      onClick={handleLanguageChange}
      className={twMerge(
        "inline-flex h-7 w-fit cursor-pointer items-center rounded-md border border-border-subtle p-0.5 font-mono text-[11px] tracking-wide uppercase transition disabled:cursor-wait disabled:opacity-60",
        focusRing,
        className,
      )}
    >
      {(["pt", "en"] as const).map((option) => (
        <span
          key={option}
          className={twMerge(
            "rounded-sm px-2 py-0.5 transition",
            locale === option
              ? "bg-text-primary text-bg-canvas"
              : "text-text-muted hover:text-text-primary",
          )}
        >
          {option === "pt" ? "PT-BR" : "EN"}
        </span>
      ))}
    </button>
  );
};
