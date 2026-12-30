"use client";

import { type ComponentProps, type ReactNode } from "react";
import { twMerge } from "tailwind-merge";

import { BasedOn, type Reason } from "@/components/molecules/BasedOn";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-balloon-link";

const markClassName =
  "rounded-sm bg-visit-mark text-visit-ink ring-2 ring-visit-mark";

export const Line = ({ children }: { children: ReactNode }) => (
  <p
    aria-live="polite"
    data-testid="cria-line"
    className="pr-7 text-[15px] leading-snug text-plum-900"
  >
    {children}
  </p>
);

export const Mark = (props: ComponentProps<typeof BasedOn>) => (
  <BasedOn className={markClassName} {...props} />
);

export const markedAs = (reason: Reason) => {
  const MarkedChunk = (chunks: ReactNode) => (
    <Mark reason={reason}>{chunks}</Mark>
  );
  return MarkedChunk;
};

export const LegendMark = (chunks: ReactNode) => (
  <span className={markClassName}>{chunks}</span>
);

export const Note = ({ children }: { children: ReactNode }) => (
  <p className="text-[13px] text-balloon-muted">{children}</p>
);

export const QuietButton = ({
  className,
  ...props
}: ComponentProps<"button">) => (
  <button
    type="button"
    className={twMerge(
      "min-h-11 cursor-pointer text-[13px] text-balloon-muted underline",
      focusRing,
      className,
    )}
    {...props}
  />
);

export const NextLink = ({ children, ...props }: ComponentProps<"a">) => (
  <a
    className={twMerge(
      "group inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-semibold text-balloon-link",
      focusRing,
    )}
    {...props}
  >
    {children}
    <span aria-hidden className="transition group-hover:translate-x-1">
      →
    </span>
  </a>
);

const optionClassName = twMerge(
  "flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-balloon-edge px-3 py-2 text-left text-sm leading-snug font-medium text-balloon-link transition hover:bg-balloon-hover",
  focusRing,
);

type OptionProps = { sign?: ReactNode; because?: Reason };

const Highlight = ({
  because,
  children,
}: {
  because?: Reason;
  children: ReactNode;
}) =>
  because ? (
    <BasedOn
      reason={because}
      isFocusable={false}
      isBeside
      className="block rounded-md bg-visit-mark"
    >
      {children}
    </BasedOn>
  ) : (
    children
  );

export const OptionButton = ({
  sign,
  because,
  children,
  className,
  ...props
}: ComponentProps<"button"> & OptionProps) => (
  <Highlight because={because}>
    <button
      type="button"
      className={twMerge(optionClassName, className)}
      {...props}
    >
      <span>{children}</span>
      {sign}
    </button>
  </Highlight>
);

export const OptionLink = ({
  sign,
  because,
  children,
  ...props
}: ComponentProps<"a"> & OptionProps) => (
  <Highlight because={because}>
    <a className={optionClassName} {...props}>
      <span>{children}</span>
      <span aria-hidden>{sign}</span>
    </a>
  </Highlight>
);
