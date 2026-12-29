"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import { CriaBalloon } from "./src/components/CriaBalloon";
import { CriaSprite } from "./src/components/CriaSprite";
import { useFoldAtFooter } from "./src/hooks/useFoldAtFooter";

import { isPageScrolled, useScrollCheck } from "@/hooks/useScrollCheck";
import { useVisitor } from "@/provider/src/VisitorProvider";
import { useStore } from "@/stores/createStore";
import { hushCria, stageStore } from "@/stores/stage";
import { countVisit } from "@/stores/visitor";

const canGreetRightAway = () => window.innerWidth > 700;

export const Cria = () => {
  const t = useTranslations("cria");
  const visitor = useVisitor();
  const criaRef = useRef<HTMLButtonElement>(null);
  const { isTalking, isPeeking, isDancing, news } = useStore(stageStore);
  const { isFolded, unfold } = useFoldAtFooter({
    isReady: !!visitor,
    criaRef,
  });

  const isScrolled = useScrollCheck(isPageScrolled);

  useEffect(countVisit, []);

  if (!visitor) return null;

  const isGreeting = !isFolded && (isTalking ?? canGreetRightAway());
  const isOpen = isPeeking || !!news || isGreeting;
  const isTeasing =
    !isOpen && !isScrolled && isTalking === null && !visitor.isStandard;

  const toggle = () => {
    if (isOpen) return hushCria();
    unfold();
    stageStore.set({ isTalking: true });
  };

  const close = () => {
    hushCria();
    criaRef.current?.focus();
  };

  return (
    <aside
      aria-label={t("label")}
      className="fixed right-[clamp(12px,2.5vw,32px)] bottom-5 z-10 flex flex-col items-end gap-3"
    >
      {isOpen && <CriaBalloon visitor={visitor} onClose={close} />}

      <button
        ref={criaRef}
        type="button"
        data-testid="cria"
        data-dancing={isDancing}
        aria-expanded={isOpen}
        onClick={toggle}
        className="cria relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-500"
      >
        <span className="sr-only">{t("talk")}</span>
        <CriaSprite isAsking={isOpen && !isPeeking} />
        {!isOpen && (
          <span
            aria-hidden
            className="absolute -top-1 -right-1 size-2.5 rounded-full bg-accent-500"
          />
        )}
        {isTeasing && (
          <span className="absolute right-18.5 bottom-1 rounded-lg bg-text-primary px-2.5 py-1 text-[13px] font-medium whitespace-nowrap text-plum-900">
            {t("tease")}
          </span>
        )}
      </button>
    </aside>
  );
};
