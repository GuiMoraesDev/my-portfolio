"use client";

import { useTranslations } from "next-intl";
import {
  type ComponentProps,
  type SyntheticEvent,
  useEffect,
  useId,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { twMerge } from "tailwind-merge";

export type Reason =
  | "zone"
  | "country"
  | "source"
  | "visits"
  | "told"
  | "told-before"
  | "unread"
  | "format"
  | "format-picked";

const HALF_TOOLTIP_WIDTH = 126;
const ROOM_BESIDE = 250;
const ROOM_ABOVE = 90;

type BasedOnProps = ComponentProps<"span"> & {
  reason: Reason;
  isFocusable?: boolean;
  isBeside?: boolean;
};

export const BasedOn = ({
  reason,
  isFocusable = true,
  isBeside = false,
  children,
  ...props
}: BasedOnProps) => {
  const tooltipId = useId();
  const [target, setTarget] = useState<HTMLElement | null>(null);

  const show = (event: SyntheticEvent<HTMLElement>) =>
    setTarget(event.currentTarget);
  const hide = () => setTarget(null);

  return (
    <span
      tabIndex={isFocusable ? 0 : undefined}
      aria-describedby={target ? tooltipId : undefined}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      {...props}
    >
      {children}
      {target && (
        <Tooltip
          id={tooltipId}
          reason={reason}
          target={target}
          isBeside={isBeside}
          onLeave={hide}
        />
      )}
    </span>
  );
};

export const Pill = ({
  className,
  ...props
}: ComponentProps<typeof BasedOn>) => (
  <BasedOn
    data-custom
    className={twMerge(
      "ml-2.5 inline-flex items-center rounded-full bg-visit-soft px-2.5 py-px align-middle text-xs leading-relaxed font-medium text-visit",
      className,
    )}
    {...props}
  />
);

type TooltipProps = {
  id: string;
  reason: Reason;
  target: HTMLElement;
  isBeside: boolean;
  onLeave: () => void;
};

type PlaceOptions = { box: DOMRect; isBeside: boolean };

const placeTooltip = ({ box, isBeside }: PlaceOptions) => {
  if (isBeside && box.left > ROOM_BESIDE) {
    return {
      style: { left: box.left, top: box.top + box.height / 2 },
      className: "-translate-x-full -translate-y-1/2 pr-2",
    };
  }

  const left = Math.min(
    Math.max(box.left + box.width / 2, HALF_TOOLTIP_WIDTH),
    window.innerWidth - HALF_TOOLTIP_WIDTH,
  );
  return box.top < ROOM_ABOVE
    ? { style: { left, top: box.bottom }, className: "-translate-x-1/2 pt-2" }
    : {
        style: { left, top: box.top },
        className: "-translate-x-1/2 -translate-y-full pb-2",
      };
};

const Tooltip = ({ id, reason, target, isBeside, onLeave }: TooltipProps) => {
  const t = useTranslations("visitor");
  const [box, setBox] = useState(() => target.getBoundingClientRect());

  useEffect(() => {
    const follow = () => {
      const next = target.getBoundingClientRect();
      const isVisible = next.bottom > 0 && next.top < window.innerHeight;
      if (isVisible) setBox(next);
      else onLeave();
    };
    const dismiss = ({ key }: KeyboardEvent) => key === "Escape" && onLeave();
    window.addEventListener("scroll", follow, { passive: true, capture: true });
    window.addEventListener("keydown", dismiss);
    return () => {
      window.removeEventListener("scroll", follow, { capture: true });
      window.removeEventListener("keydown", dismiss);
    };
  }, [target, onLeave]);

  const { style, className } = placeTooltip({ box, isBeside });

  return createPortal(
    <span
      id={id}
      role="tooltip"
      style={style}
      className={twMerge("fixed z-50 w-max max-w-58", className)}
    >
      <span className="block rounded-lg border border-visit-edge bg-visit-deep px-3 py-2 text-[13px] leading-snug text-visit-pale shadow-xl">
        {t(`because.${reason}`)}
      </span>
    </span>,
    document.body,
  );
};
