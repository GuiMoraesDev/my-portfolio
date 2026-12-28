import { createStore } from "./createStore";
import { type Relic } from "./hunt";

export type News = "two-pieces" | "all-found" | `found-${Relic}`;

type Stage = {
  isTalking: boolean | null;
  isPeeking: boolean;
  isExcited: boolean;
  isDancing: boolean;
  isCelebrating: boolean;
  shownPieces: number | null;
  isStandard: boolean;
  isHour12: boolean | null;
  news: News | null;
  terminal: { isOpen: boolean; command: string | null } | null;
};

export const stageStore = createStore<Stage>({
  initial: {
    isTalking: null,
    isPeeking: false,
    isExcited: false,
    isDancing: false,
    isCelebrating: false,
    shownPieces: null,
    isStandard: false,
    isHour12: null,
    news: null,
    terminal: null,
  },
});

let calmDown: ReturnType<typeof setTimeout>;

export const exciteCria = ({ duration }: { duration: number }) => {
  clearTimeout(calmDown);
  stageStore.set({ isExcited: true });
  calmDown = setTimeout(() => stageStore.set({ isExcited: false }), duration);
};

const PROGRESS_DURATION = 3_600;

let progressTimer: ReturnType<typeof setTimeout>;

export const hideHuntProgress = () => stageStore.set({ shownPieces: null });

export const showHuntProgress = (pieces: number) => {
  clearTimeout(progressTimer);
  stageStore.set({ shownPieces: pieces });
  if (pieces > 0) {
    progressTimer = setTimeout(hideHuntProgress, PROGRESS_DURATION);
  }
};

export const announce = (news: News) =>
  stageStore.set({ isTalking: true, news });

export const hushCria = () => stageStore.set({ isTalking: false, news: null });

const TERMINAL_MAX_WIDTH = 672;

let opener: HTMLElement | null = null;

export const openTerminal = ({
  from,
  command = null,
}: {
  from: HTMLElement;
  command?: string | null;
}) => {
  opener = from;
  const { left, top, width, height } = (
    from.querySelector("[data-terminal-screen]") ?? from
  ).getBoundingClientRect();
  const launchWidth = Math.min(window.innerWidth * 0.95, TERMINAL_MAX_WIDTH);
  const { style } = document.documentElement;

  style.setProperty(
    "--from-x",
    `${left + width / 2 - window.innerWidth / 2}px`,
  );
  style.setProperty(
    "--from-y",
    `${top + height / 2 - window.innerHeight / 2}px`,
  );
  style.setProperty("--from-scale", String(width / launchWidth));
  stageStore.set({ terminal: { isOpen: true, command } });
};

export const closeTerminal = () =>
  stageStore.set({ terminal: { isOpen: false, command: null } });

export const focusTerminalOpener = () => {
  if (opener?.isConnected) opener.focus({ preventScroll: true });
};
