import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { commandName } from "../utils/commandName";
import { findSuggestion } from "../utils/suggestion";

import {
  advanceHunt,
  hasConsole,
  HUNT_COMMANDS,
  playHunt,
} from "@/components/organisms/PlumHunt/game";
import { RPS_URL } from "@/constants/projects";
import { GITHUB_URL, LINKEDIN_URL } from "@/constants/socialMedia";
import { huntStore } from "@/stores/hunt";
import { exciteCria } from "@/stores/stage";
import { track } from "@/utils/analytics";
import { mailTo } from "@/utils/mailTo";
import { getYearsOfExperience } from "@/utils/yearsOfExperience";

export type TerminalLine = {
  type: "input" | "output" | "error" | "link";
  text: string;
  href?: string;
};

export type SlashCommand = {
  name: string;
  description: string;
};

const PLAIN_COMMAND_NAMES = [
  "whoami",
  "echo",
  "clear",
  "sudo",
  ...HUNT_COMMANDS,
];

const STARTERS = [
  { id: "whoami", command: "whoami" },
  { id: "contact", command: "/contact" },
  { id: "games", command: "/games" },
  { id: "plum", command: "/plum" },
] as const;

type RunCommandResult = { lines: TerminalLine[]; clear?: boolean };

export const useControlCommandLine = () => {
  const t = useTranslations("terminal");
  const tHunt = useTranslations("hunt");
  const tInvitation = useTranslations("cria.invitation");

  const slashCommands = useMemo<SlashCommand[]>(
    () => [
      { name: "/help", description: t("commands.help.description") },
      { name: "/contact", description: t("commands.contact.description") },
      { name: "/games", description: t("commands.games.description") },
      { name: "/plum", description: t("commands.plum.description") },
      {
        name: "/open github",
        description: t("commands.open.github-description"),
      },
      {
        name: "/open linkedin",
        description: t("commands.open.linkedin-description"),
      },
    ],
    [t],
  );

  const slashCommandNames = [
    ...new Set(slashCommands.map((c) => c.name.slice(1).split(" ")[0])),
  ];

  const initialLines: TerminalLine[] = [
    { type: "output", text: t("welcome") },
    ...STARTERS.map(({ id, command }) => ({
      type: "output" as const,
      text: `${command.padEnd(10)}${t(`commands.${id}.description`)}`,
    })),
  ];

  const [lines, setLines] = useState<TerminalLine[]>(initialLines);
  const [history, setHistory] = useState<string[]>([]);
  const [currentHistoryIndex, setCurrentHistoryIndex] = useState(-1);

  const notFoundLines = (
    cmd: string,
    prefix: string,
    candidates: string[],
  ): TerminalLine[] => {
    const suggestion = findSuggestion(cmd, candidates);
    return [
      {
        type: "error",
        text: suggestion
          ? t("errors.not-found-suggestion", { prefix, cmd, suggestion })
          : t("errors.not-found", { prefix, cmd }),
      },
      ...(suggestion
        ? []
        : [
            {
              type: "output" as const,
              text: t("errors.try-help"),
            },
          ]),
    ];
  };

  const runCommand = (raw: string): RunCommandResult => {
    const trimmed = raw.trim();

    if (!trimmed) return { lines: [] };

    const turn = playHunt({
      text: trimmed,
      hunt: huntStore.get(),
      t: tHunt,
      canUseConsole: hasConsole(),
    });

    if (turn) {
      advanceHunt(turn);
      return {
        lines: turn.lines.map((text) => ({ type: "output", text })),
      };
    }

    if (trimmed.startsWith("/")) {
      const [cmd, ...args] = trimmed.slice(1).toLowerCase().split(/\s+/);

      switch (cmd) {
        case "help":
          return {
            lines: [
              { type: "output", text: t("commands.help.lines.whoami") },
              { type: "output", text: t("commands.help.lines.echo") },
              { type: "output", text: t("commands.help.lines.clear") },
              { type: "output", text: t("commands.help.lines.help") },
              { type: "output", text: t("commands.help.lines.contact") },
              { type: "output", text: t("commands.help.lines.games") },
              { type: "output", text: t("commands.help.lines.plum") },
              { type: "output", text: t("commands.help.lines.open-github") },
              {
                type: "output",
                text: t("commands.help.lines.open-linkedin"),
              },
            ],
          };

        case "contact":
          return {
            lines: [
              { type: "link", text: "GitHub", href: GITHUB_URL },
              { type: "link", text: "LinkedIn", href: LINKEDIN_URL },
              { type: "output", text: t("commands.contact.email") },
            ],
          };

        case "games":
          return {
            lines: [
              {
                type: "link",
                text: t("commands.games.rps-title"),
                href: RPS_URL,
              },
              { type: "output", text: t("commands.games.rps-description") },
              { type: "output", text: t("commands.games.plum") },
            ],
          };

        case "open":
          switch (args[0]) {
            case "github":
              window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
              return {
                lines: [
                  { type: "output", text: t("commands.open.opening-github") },
                ],
              };
            case "linkedin":
              window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer");
              return {
                lines: [
                  {
                    type: "output",
                    text: t("commands.open.opening-linkedin"),
                  },
                ],
              };
            default:
              return {
                lines: [
                  {
                    type: "error",
                    text: t("errors.unknown-target"),
                  },
                ],
              };
          }

        default:
          return {
            lines: notFoundLines(cmd, "/", slashCommandNames),
          };
      }
    }

    const [cmd] = trimmed.toLowerCase().split(/\s+/);
    const rawArgs = trimmed.slice(cmd.length).trim();

    switch (cmd) {
      case "whoami": {
        const years = getYearsOfExperience();
        return {
          lines: [
            { type: "output", text: t("commands.whoami.line1") },
            { type: "output", text: t("commands.whoami.line2", { years }) },
            { type: "link", text: "GitHub", href: GITHUB_URL },
            { type: "link", text: "LinkedIn", href: LINKEDIN_URL },
          ],
        };
      }

      case "echo":
        return { lines: rawArgs ? [{ type: "output", text: rawArgs }] : [] };

      case "sudo":
        exciteCria({ duration: 3_000 });
        return {
          lines: [
            { type: "output", text: t("commands.sudo.granted") },
            {
              type: "link",
              text: tInvitation("send"),
              href: mailTo({
                subject: tInvitation("email-subject"),
                body: tInvitation("email-body"),
              }),
            },
          ],
        };

      case "clear":
        return { clear: true, lines: [] };

      default:
        return {
          lines: notFoundLines(cmd, "", PLAIN_COMMAND_NAMES),
        };
    }
  };

  const knownNames = [
    ...PLAIN_COMMAND_NAMES,
    ...slashCommandNames.map((name) => `/${name}`),
  ];

  const onSubmitCommand = (input: string) => {
    const trimmed = input.trim();
    const result = runCommand(trimmed);

    if (trimmed) {
      setHistory((prev) => [trimmed, ...prev]);
      track({
        event: "terminal_command",
        properties: { command: commandName({ text: trimmed, knownNames }) },
      });
    }

    if (result.clear) {
      return setLines(initialLines);
    }

    setLines((prev) => [
      ...prev,
      { type: "input", text: trimmed },
      ...result.lines,
    ]);
  };

  const onUpdateCurrentHistoryIndex = (index: number) => {
    setCurrentHistoryIndex(index);
  };

  return {
    lines,
    history,
    currentHistoryIndex,
    slashCommands,
    onSubmitCommand,
    onUpdateCurrentHistoryIndex,
  };
};
