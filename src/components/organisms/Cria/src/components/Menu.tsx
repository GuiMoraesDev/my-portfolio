"use client";

import { useTranslations } from "next-intl";
import { type MouseEvent } from "react";

import { QUESTIONS } from "../utils/questions";

import { Greeting } from "./Greeting";
import {
  LegendMark,
  Line,
  markedAs,
  Note,
  OptionButton,
  OptionLink,
} from "./parts";

import { countNewPosts } from "@/constants/posts";
import { RPS_URL } from "@/constants/projects";
import { type Visitor } from "@/provider/src/VisitorProvider";
import { useStore } from "@/stores/createStore";
import { huntStore, RELICS } from "@/stores/hunt";
import { exciteCria, hushCria, openTerminal } from "@/stores/stage";
import {
  type Intent,
  INTENTS,
  tellIntent,
  visitorStore,
} from "@/stores/visitor";
import { track } from "@/utils/analytics";

const Legend = () => {
  const t = useTranslations("cria");
  return <Note>{t.rich("legend", { mark: LegendMark })}</Note>;
};

const INTENT_GUESSES: Record<string, Intent> = {
  linkedin: "hiring",
  github: "engineering",
  google: "looking",
};

export const IntentQuestion = ({ visitor }: { visitor: Visitor }) => {
  const t = useTranslations("cria");
  const guess = visitor.isStandard
    ? undefined
    : INTENT_GUESSES[visitor.source.id];
  const intents = [...INTENTS].sort(
    (a, b) => Number(b === guess) - Number(a === guess),
  );

  const pick = (intent: Intent) => {
    tellIntent(intent);
    track({ event: "cria_intent_told", properties: { answer: intent } });
    exciteCria({ duration: 1_600 });
  };

  return (
    <>
      <Line>
        <Greeting visitor={visitor} /> {t("what-brings-you")}
      </Line>
      {!visitor.isStandard && <Legend />}
      <div className="flex flex-wrap gap-2 pt-1 pb-1.5">
        {intents.map((intent) => (
          <div key={intent}>
            <OptionButton
              because={intent === guess ? "source" : undefined}
              onClick={() => pick(intent)}
            >
              {t(`intents.${intent}`)}
            </OptionButton>
          </div>
        ))}
      </div>
    </>
  );
};

type MenuProps = {
  visitor: Visitor;
  intent: Intent;
  onAsk: (question: string) => void;
};

export const Menu = ({ visitor, intent, onAsk }: MenuProps) => {
  const t = useTranslations("cria");
  const { asked, previousVisitAt } = useStore(visitorStore);
  const questions = QUESTIONS[intent];
  const isRead = (id: string) => asked.includes(id);
  const { isReturning } = visitor;
  const unread = questions.filter(({ id }) => !isRead(id)).length;
  const newPosts = isReturning ? countNewPosts(previousVisitAt) : 0;

  return (
    <>
      <Line>
        {isReturning ? (
          <>
            <Greeting visitor={visitor} />{" "}
            {newPosts > 0 &&
              t.rich("new-posts", {
                count: newPosts,
                visits: markedAs("visits"),
              })}{" "}
            {unread > 0 &&
              t.rich("unread", { count: unread, unread: markedAs("unread") })}
          </>
        ) : (
          t.rich(`openers.${intent}`, {
            told: visitor.isStandard ? (chunks) => chunks : markedAs("told"),
          })
        )}
      </Line>
      {!visitor.isStandard && <Legend />}

      <div className="flex flex-col gap-1.5 pt-1 pb-1.5">
        {newPosts > 0 && (
          <OptionLink
            href="#writing"
            because="visits"
            sign="→"
            onClick={hushCria}
          >
            {t("read-new-post")}
          </OptionLink>
        )}

        {questions.map(({ id }) => (
          <OptionButton
            key={id}
            because={isReturning && !isRead(id) ? "unread" : undefined}
            sign={isRead(id) && <span aria-label={t("opened")}>✓</span>}
            className={isRead(id) ? "text-balloon-muted" : undefined}
            onClick={() => onAsk(id)}
          >
            {t(`questions.${id}.label`)}
          </OptionButton>
        ))}

        {intent === "looking" && <PlayOptions />}
      </div>
    </>
  );
};

const PlayOptions = () => {
  const t = useTranslations("cria.play");
  const { pieces } = useStore(huntStore);

  const startHunt = ({ currentTarget }: MouseEvent<HTMLElement>) =>
    openTerminal({ from: currentTarget, command: "/plum" });

  return (
    <>
      <OptionButton
        data-testid="start-hunt"
        sign={`${pieces}/${RELICS.length}`}
        onClick={startHunt}
      >
        {t("hunt")}
      </OptionButton>
      <OptionButton
        sign="$"
        onClick={({ currentTarget }) => openTerminal({ from: currentTarget })}
      >
        {t("terminal")}
      </OptionButton>
      <OptionLink
        href={RPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        sign="↗"
      >
        Rock Paper Scissors
      </OptionLink>
    </>
  );
};
