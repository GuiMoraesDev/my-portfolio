"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";
import { twMerge } from "tailwind-merge";

import type { SlashCommand } from "../hooks/useControlCommandLine";
import { useTerminalInput } from "../hooks/useTerminalInput";

const reveal = (option: HTMLElement | null) =>
  option?.scrollIntoView({ block: "nearest" });

type TerminalInputProps = {
  slashCommands: SlashCommand[];
  history: string[];
  currentHistoryIndex: number;
  onSubmitCommand: (cmd: string) => void;
  onUpdateCurrentHistoryIndex: (index: number) => void;
};

export const TerminalInput = (props: TerminalInputProps) => {
  const t = useTranslations("terminal");
  const {
    input,
    inputRef,
    filteredSuggestions,
    suggestionIndex,
    onSelectSuggestion,
    onKeyDown,
    onInputChange,
  } = useTerminalInput(props);
  const listId = useId();
  const optionId = (index: number) => `${listId}-${index}`;
  const hasSuggestions = filteredSuggestions.length > 0;

  return (
    <>
      {hasSuggestions && (
        <div
          id={listId}
          role="listbox"
          aria-label={t("suggestions-label")}
          className="min-h-0 overflow-y-auto border-t border-border-subtle bg-terminal-surface font-mono"
        >
          {filteredSuggestions.map((cmd, i) => (
            <button
              key={cmd.name}
              ref={i === suggestionIndex ? reveal : undefined}
              id={optionId(i)}
              type="button"
              role="option"
              aria-selected={i === suggestionIndex}
              tabIndex={-1}
              onMouseDown={(e) => {
                e.preventDefault();
                onSelectSuggestion(cmd.name);
              }}
              className={twMerge(
                "flex w-full gap-4 px-4 py-1.5 text-left hover:bg-terminal-hover",
                i === suggestionIndex && "bg-terminal-hover",
              )}
            >
              <span className="text-plum-300">{cmd.name}</span>
              <span className="text-text-muted">{cmd.description}</span>
            </button>
          ))}
        </div>
      )}

      <footer className="flex shrink-0 items-center gap-2 border-t border-border-subtle px-4 py-3 font-mono">
        <span aria-hidden className="text-plum-300 select-none">
          $
        </span>
        <input
          data-testid="terminal-input"
          ref={inputRef}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={hasSuggestions}
          aria-controls={hasSuggestions ? listId : undefined}
          aria-activedescendant={
            suggestionIndex >= 0 ? optionId(suggestionIndex) : undefined
          }
          value={input}
          onChange={onInputChange}
          onKeyDown={onKeyDown}
          className="ph-no-capture min-w-0 flex-1 bg-transparent text-base text-text-primary caret-plum-300 outline-none placeholder:text-text-muted"
          placeholder={t("input-placeholder")}
          aria-label={t("input-label")}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
        />
      </footer>
    </>
  );
};
