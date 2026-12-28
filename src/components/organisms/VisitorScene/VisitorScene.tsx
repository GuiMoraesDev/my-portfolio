"use client";

import { useTranslations } from "next-intl";

import { Flag, hasFlag } from "./src/components/Flag";
import { PixelClock } from "./src/components/PixelClock";
import { SOURCE_LOGOS } from "./src/utils/logos";

import { BasedOn } from "@/components/molecules/BasedOn";
import { isPageScrolled, useScrollCheck } from "@/hooks/useScrollCheck";
import { useVisitor } from "@/provider/src/VisitorProvider";

export const VisitorScene = () => {
  const t = useTranslations("visitor");
  const visitor = useVisitor();
  const isDocked = useScrollCheck(isPageScrolled);

  if (!visitor || visitor.isStandard) return null;

  const { country, countryName, source } = visitor;
  const logo = SOURCE_LOGOS[source.id];

  return (
    <div data-testid="visitor-scene" data-docked={isDocked} className="scene">
      {country && hasFlag(country) && (
        <BasedOn
          reason="country"
          role="img"
          aria-label={t("flag", { country: countryName ?? country })}
          className="scene-flag"
        >
          <span aria-hidden className="scene-fog">
            <Flag country={country} />
          </span>
        </BasedOn>
      )}

      <PixelClock visitor={visitor} />

      {logo && (
        <BasedOn
          reason="source"
          role="img"
          aria-label={source.name}
          className="absolute right-[15%] bottom-1/5 w-[11%] leading-none"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="w-full blur-[0.3px]">
            <path d={logo} className="fill-visit" />
          </svg>
        </BasedOn>
      )}
    </div>
  );
};
