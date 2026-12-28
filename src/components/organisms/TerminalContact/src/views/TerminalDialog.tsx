"use client";

import { useEffect, useEffectEvent } from "react";

import { TerminalWindow } from "../components/TerminalWindow";
import { useControlCommandLine } from "../hooks/useControlCommandLine";

import {
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
} from "@/components/atoms/Dialog";
import { useStore } from "@/stores/createStore";
import { closeTerminal, focusTerminalOpener, stageStore } from "@/stores/stage";

const LAUNCH_DURATION = 700;

const focusInput = (event: Event) => {
  event.preventDefault();
  (event.currentTarget as HTMLElement)
    .querySelector("input")
    ?.focus({ preventScroll: true });
};

const returnFocus = (event: Event) => {
  event.preventDefault();
  focusTerminalOpener();
};

export const TerminalDialog = () => {
  const { terminal } = useStore(stageStore);
  const commandLine = useControlCommandLine();
  const command = terminal?.command;

  const runFirstCommand = useEffectEvent((text: string) =>
    commandLine.onSubmitCommand(text),
  );

  useEffect(() => {
    if (!command) return;
    const launch = setTimeout(() => runFirstCommand(command), LAUNCH_DURATION);
    return () => clearTimeout(launch);
  }, [command]);

  return (
    <DialogRoot
      open={!!terminal?.isOpen}
      onOpenChange={(isOpen) => !isOpen && closeTerminal()}
    >
      <DialogPortal>
        <DialogOverlay className="veil fixed inset-0 z-100 grid place-items-center bg-plum-900/72">
          <DialogContent
            data-testid="terminal-dialog"
            onOpenAutoFocus={focusInput}
            onCloseAutoFocus={returnFocus}
            className="terminal-window"
          >
            <TerminalWindow {...commandLine} />
          </DialogContent>
        </DialogOverlay>
      </DialogPortal>
    </DialogRoot>
  );
};
