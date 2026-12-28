"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { PALETTE, paletteLines } from "../utils/palette";

import { DialogClose } from "@/components/atoms/Dialog";

const MESSAGE_DURATION = 2_000;

const focusClassName =
  "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-balloon-link";
const actionClassName = `${focusClassName} min-h-11 rounded-md px-3.5 text-sm font-medium`;

export const PalettePrize = () => {
  const t = useTranslations("hunt.victory");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!message) return;
    const reset = setTimeout(() => setMessage(null), MESSAGE_DURATION);
    return () => clearTimeout(reset);
  }, [message]);

  const copy = async ({ text, success }: { text: string; success: string }) => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage(success);
    } catch {
      setMessage(t("copy-failed"));
    }
  };

  return (
    <div className="mt-3 flex flex-col gap-2 font-body">
      <div className="flex border-4 border-balloon-link">
        {Object.entries(PALETTE).map(([name, hex]) => (
          <button
            key={name}
            type="button"
            data-testid="palette-color"
            title={hex}
            aria-label={t("copy-color", { hex })}
            onClick={() => copy({ text: hex, success: t("copied", { hex }) })}
            className={`${focusClassName} h-9 flex-1 transition-transform hover:-translate-y-1 focus-visible:z-10 sm:h-10`}
            style={{ backgroundColor: hex }}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          data-testid="copy-palette"
          aria-live="polite"
          onClick={() =>
            copy({
              text: paletteLines().join("\n"),
              success: t("copied-all"),
            })
          }
          className={`${actionClassName} bg-balloon-link text-text-primary`}
        >
          {message ?? t("copy-all")}
        </button>
        <DialogClose className={`${actionClassName} text-balloon-muted`}>
          {t("close")}
        </DialogClose>
      </div>
    </div>
  );
};
