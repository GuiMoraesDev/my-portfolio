"use client";

import { useTranslations } from "next-intl";

import { useScrollCheck } from "@/hooks/useScrollCheck";
import { useStore } from "@/stores/createStore";
import { openTerminal, stageStore } from "@/stores/stage";

const SLOT_ID = "terminal-slot";
const WIDE_LAYOUT = 1200;
const HEADER_HEIGHT = 64;

const isTerminalDocked = () => {
  if (window.innerWidth >= WIDE_LAYOUT) return window.scrollY > 48;
  const slot = document.getElementById(SLOT_ID);
  return !!slot && slot.getBoundingClientRect().bottom < HEADER_HEIGHT;
};

export const TerminalTrigger = () => {
  const t = useTranslations("terminal");
  const isDocked = useScrollCheck(isTerminalDocked);
  const { terminal } = useStore(stageStore);

  return (
    <div id={SLOT_ID} className="terminal-slot">
      <button
        type="button"
        data-testid="terminal-open-button"
        aria-label={t("open-label")}
        data-docked={isDocked}
        data-open={!!terminal?.isOpen}
        onClick={({ currentTarget }) => openTerminal({ from: currentTarget })}
        className="terminal-preview"
      >
        <span
          aria-hidden
          data-terminal-screen
          className="terminal-screen font-mono"
        >
          <span className="flex gap-1.5 border-b border-border-subtle px-3 py-2.5">
            <span className="size-2.5 rounded-full bg-terminal-close" />
            <span className="size-2.5 rounded-full bg-terminal-minimize" />
            <span className="size-2.5 rounded-full bg-terminal-maximize" />
          </span>
          <span className="terminal-prompt absolute inset-x-0 top-8.5 bottom-0 items-center gap-5.5 pl-8.5 text-[88px] leading-none text-plum-300">
            $
            <span className="h-19.5 w-11 animate-terminal-caret bg-accent-500" />
          </span>
          <span className="terminal-lines flex flex-col gap-1 p-3.5 pb-5 text-xs leading-relaxed text-text-secondary">
            <Prompt>whoami</Prompt>
            <span>{t("commands.whoami.line1")}</span>
            <Prompt>/help</Prompt>
            <span>{t("preview")}</span>
            <Prompt>
              <span className="inline-block h-3.25 w-1.75 animate-terminal-caret bg-accent-500 align-[-2px]" />
            </Prompt>
          </span>
        </span>
      </button>
    </div>
  );
};

const Prompt = ({ children }: { children: React.ReactNode }) => (
  <span>
    <span className="text-plum-300">$</span> {children}
  </span>
);
