"use client";

import { useTranslations } from "next-intl";
import { type RefObject, useEffect, useRef, useState } from "react";

import { type Question, QUESTIONS } from "../utils/questions";

import { IntentQuestion, Menu } from "./Menu";
import { OverlapBars, OverlapText } from "./Overlap";
import { Line, NextLink, Note, QuietButton } from "./parts";
import { SeeHow } from "./SeeHow";
import { TrackingQuestion } from "./TrackingQuestion";

import { type Visitor } from "@/provider/src/VisitorProvider";
import { useStore } from "@/stores/createStore";
import { huntStore, RELICS } from "@/stores/hunt";
import { exciteCria, hushCria, stageStore } from "@/stores/stage";
import {
  type Intent,
  markAsked,
  tellIntent,
  visitorStore,
} from "@/stores/visitor";
import { canAskToTrack, track } from "@/utils/analytics";
import { mailTo } from "@/utils/mailTo";

const dividerClassName = "border-t border-balloon-line";

type CriaBalloonProps = { visitor: Visitor; onClose: () => void };

export const CriaBalloon = ({ visitor, onClose }: CriaBalloonProps) => {
  const t = useTranslations("cria");
  const balloonRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      <div
        ref={balloonRef}
        role="group"
        aria-label={t("label")}
        data-testid="cria-balloon"
        tabIndex={-1}
        className="balloon relative flex max-h-[calc(100dvh-160px)] w-[min(288px,calc(100vw-24px))] flex-col gap-1.5 overflow-y-auto rounded-xl bg-text-primary px-4 pt-3.5 pb-2.5 shadow-2xl outline-none"
      >
        <BalloonContent visitor={visitor} balloonRef={balloonRef} />
        <button
          type="button"
          aria-label={t("close")}
          onClick={onClose}
          className="absolute top-0 right-0 size-11 cursor-pointer text-lg text-balloon-link focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-balloon-link"
        >
          ×
        </button>
      </div>
      <span
        aria-hidden
        className="balloon-tail absolute right-7.5 -bottom-1.5 size-3.5 rotate-45 bg-text-primary"
      />
    </div>
  );
};

type FocusOnChangeOptions = {
  view: string | null;
  balloonRef: RefObject<HTMLDivElement | null>;
};

const useFocusOnChange = ({ view, balloonRef }: FocusOnChangeOptions) => {
  const shownView = useRef(view);

  useEffect(() => {
    if (shownView.current === view) return;
    shownView.current = view;
    balloonRef.current?.focus();
  }, [view, balloonRef]);
};

type BalloonContentProps = Pick<FocusOnChangeOptions, "balloonRef"> & {
  visitor: Visitor;
};

const BalloonContent = ({ visitor, balloonRef }: BalloonContentProps) => {
  const t = useTranslations("cria");
  const { isPeeking, news } = useStore(stageStore);
  const { intent, tracking } = useStore(visitorStore);
  const { relics } = useStore(huntStore);
  const [questionId, setQuestionId] = useState<string | null>(null);
  const [isExplaining, setIsExplaining] = useState(false);

  const isAskingToTrack = canAskToTrack && tracking === null;
  const answeringView = isAskingToTrack ? "tracking" : (questionId ?? intent);
  useFocusOnChange({
    view: isExplaining ? "see-how" : answeringView,
    balloonRef,
  });

  const question =
    intent && QUESTIONS[intent].find(({ id }) => id === questionId);

  const ask = (id: string) => {
    setQuestionId(id);
    markAsked(id);
    track({ event: "cria_question_opened", properties: { question: id } });
    exciteCria({ duration: 1_200 });
  };

  const toggleStandard = () => {
    setQuestionId(null);
    stageStore.set({ isStandard: !visitor.isStandard });
  };

  if (isPeeking) {
    return (
      <>
        <Line>
          <OverlapText visitor={visitor} />
        </Line>
        <OverlapBars visitor={visitor} />
        <Note>{t(visitor.isHour12 ? "click-for-24" : "click-for-12")}</Note>
      </>
    );
  }

  if (news) {
    return (
      <Line>{t(`news.${news}`, { left: RELICS.length - relics.length })}</Line>
    );
  }

  if (isExplaining) {
    return <SeeHow visitor={visitor} onBack={() => setIsExplaining(false)} />;
  }

  if (isAskingToTrack) {
    return <TrackingQuestion onExplain={() => setIsExplaining(true)} />;
  }

  if (intent && question) {
    return (
      <>
        <Answer visitor={visitor} question={question} />
        {intent === "hiring" && <Invitation />}
        <div className={dividerClassName}>
          <QuietButton onClick={() => setQuestionId(null)}>
            {t("other-questions")}
          </QuietButton>
        </div>
      </>
    );
  }

  return (
    <>
      {intent ? (
        <Menu visitor={visitor} intent={intent} onAsk={ask} />
      ) : (
        <IntentQuestion visitor={visitor} />
      )}
      {intent === "hiring" && <Invitation />}
      <div className={`flex flex-wrap gap-x-4 ${dividerClassName}`}>
        <QuietButton onClick={() => setIsExplaining(true)}>
          {t("see-how.open")}
        </QuietButton>
        <QuietButton data-testid="toggle-standard" onClick={toggleStandard}>
          {t(visitor.isStandard ? "show-custom" : "show-standard")}
        </QuietButton>
        {intent && (
          <QuietButton onClick={() => tellIntent(null)}>
            {t("change-answer")}
          </QuietButton>
        )}
      </div>
    </>
  );
};

type AnswerProps = { visitor: Visitor; question: Question };

const Answer = ({ visitor, question: { id, href } }: AnswerProps) => {
  const t = useTranslations("cria");
  const isOverlap = id === "overlap";

  if (isOverlap && !visitor.isStandard) {
    return (
      <>
        <Line>
          <OverlapText visitor={visitor} /> {t("overlap.hours")}
        </Line>
        <OverlapBars visitor={visitor} />
      </>
    );
  }

  const isOnThisPage = href?.startsWith("#");

  return (
    <>
      <Line>{t(`questions.${id}.answer`)}</Line>
      {href && (
        <NextLink
          href={href}
          onClick={isOnThisPage ? hushCria : undefined}
          {...(!isOnThisPage && {
            target: "_blank",
            rel: "noopener noreferrer",
          })}
        >
          {t(`questions.${id}.link`)}
        </NextLink>
      )}
    </>
  );
};

const hasReadAll = ({ intent, asked }: { intent: Intent; asked: string[] }) =>
  QUESTIONS[intent].every(({ id }) => asked.includes(id));

const Invitation = () => {
  const t = useTranslations("cria.invitation");
  const { asked } = useStore(visitorStore);

  return (
    <div className={`pt-2.5 ${dividerClassName}`}>
      <p className="text-sm leading-snug text-balloon-ink">
        {t(hasReadAll({ intent: "hiring", asked }) ? "finished" : "open")}
      </p>
      <NextLink
        href={mailTo({ subject: t("email-subject"), body: t("email-body") })}
      >
        {t("send")}
      </NextLink>
    </div>
  );
};
