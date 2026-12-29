"use client";

import { motion, useDragControls } from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import { type useControlCommandLine } from "../hooks/useControlCommandLine";

import { TerminalInput } from "./TerminalInput";

import {
  DialogClose,
  DialogDescription,
  DialogTitle,
} from "@/components/atoms/Dialog";
import { Icon } from "@/components/atoms/Icon";
import { useStore } from "@/stores/createStore";
import { huntStore, RELICS } from "@/stores/hunt";

const CHIPS = ["whoami", "/help", "/contact", "/games", "/plum"];
const HUNT_CHIPS = ["ls", "hint", "/plum", "/help"];

type TerminalWindowProps = ReturnType<typeof useControlCommandLine>;

export const TerminalWindow = ({
  lines,
  history,
  currentHistoryIndex,
  slashCommands,
  onSubmitCommand,
  onUpdateCurrentHistoryIndex,
}: TerminalWindowProps) => {
  const t = useTranslations("terminal");
  const dragControls = useDragControls();
  const { isPlaying, pieces } = useStore(huntStore);
  const chips = isPlaying && pieces < RELICS.length ? HUNT_CHIPS : CHIPS;

  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);

  return (
    <motion.div
      drag
      dragControls={dragControls}
      dragListener={false}
      dragElastic={0}
      dragMomentum={false}
      className="z-100 flex h-[min(30rem,85dvh)] w-[95dvw] max-w-2xl flex-col overflow-hidden rounded border border-border-strong bg-terminal-surface shadow-[0_16px_48px_rgba(0,0,0,0.7)]"
    >
      <DialogTitle>
        <header
          data-testid="terminal-drag-handle"
          onPointerDown={(e) => dragControls.start(e)}
          className="flex shrink-0 cursor-grab items-center gap-2 border-b border-border-subtle bg-terminal-titlebar px-4 py-2.5 active:cursor-grabbing"
        >
          <DialogClose
            aria-label={t("close-label")}
            data-testid="terminal-close-button"
            className="group relative h-3.5 w-3.5 cursor-pointer rounded-full bg-terminal-close focus-ring before:absolute before:-inset-1.5"
          >
            <Icon
              name="Cross"
              className="absolute top-1/2 left-1/2 flex size-3.5! -translate-1/2 items-center justify-center stroke-2 font-medium text-black opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 pointer-coarse:opacity-100"
            />
          </DialogClose>
          <span className="h-3.5 w-3.5 rounded-full bg-terminal-minimize" />
          <span className="h-3.5 w-3.5 rounded-full bg-terminal-maximize" />
        </header>

        <div className="flex shrink-0 items-center gap-3 border-b border-border-subtle bg-terminal-surface px-4 py-3">
          <div className="font-mono text-xs leading-5">
            <p>
              <span className="font-bold text-text-primary">guimoraes.dev</span>
              <span className="text-text-muted"> · portfolio</span>
            </p>
            <p className="text-text-muted">{t("tagline")}</p>
          </div>
        </div>
      </DialogTitle>
      <DialogDescription className="sr-only">
        {t("description")}
      </DialogDescription>

      <div
        role="log"
        aria-label={t("output-label")}
        tabIndex={0}
        className="flex-1 overflow-y-auto p-4 font-mono text-sm leading-relaxed wrap-anywhere focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-500"
      >
        <ul className="flex flex-col gap-1">
          {lines.map((line, index) => (
            <li key={index} className="flex flex-col">
              {line.type === "input" && (
                <div
                  data-testid="terminal-line-input"
                  className="ph-no-capture flex gap-2"
                >
                  <span className="text-plum-300 select-none">$</span>
                  <span className="text-text-primary">{line.text}</span>
                </div>
              )}
              {line.type === "link" && (
                <div className="pl-4">
                  <a
                    data-testid="terminal-line-link"
                    href={line.href}
                    target={
                      line.href?.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel="noopener noreferrer"
                    className="text-plum-300 underline hover:opacity-80"
                  >
                    {line.text}
                  </a>
                </div>
              )}
              {line.type === "error" && (
                <div
                  data-testid="terminal-line-error"
                  className="ph-no-capture pl-4 text-red-400"
                >
                  {line.text}
                </div>
              )}
              {line.type === "output" && (
                <div
                  data-testid="terminal-line-output"
                  className="ph-no-capture pl-4 whitespace-pre-wrap text-text-secondary"
                >
                  {line.text}
                </div>
              )}
            </li>
          ))}
        </ul>
        <div ref={bottomRef} />
      </div>

      <div className="flex shrink-0 flex-wrap gap-2 px-4 pb-3">
        {chips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => onSubmitCommand(chip)}
            className="h-8 cursor-pointer rounded-md border border-border-subtle px-3 font-mono text-xs text-text-muted focus-ring transition hover:border-plum-300 hover:text-text-primary"
          >
            {chip}
          </button>
        ))}
      </div>

      <TerminalInput
        slashCommands={slashCommands}
        history={history}
        currentHistoryIndex={currentHistoryIndex}
        onSubmitCommand={onSubmitCommand}
        onUpdateCurrentHistoryIndex={onUpdateCurrentHistoryIndex}
      />
    </motion.div>
  );
};
