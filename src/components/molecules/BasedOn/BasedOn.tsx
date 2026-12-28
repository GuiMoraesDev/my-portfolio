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
const ROOM_ABOVE = 90;

type BasedOnProps = ComponentProps<"span"> & {
  reason: Reason;
  isFocusable?: boolean;
};

export const BasedOn = ({
  reason,
  isFocusable = true,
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
  onLeave: () => void;
};

const Tooltip = ({ id, reason, target, onLeave }: TooltipProps) => {
  const t = useTranslations("visitor");
  const [box, setBox] = useState(() => target.getBoundingClientRect());

  useEffect(() => {
    const follow = () => {
      const next = target.getBoundingClientRect();
      const isVisible = next.bottom > 0 && next.top < window.innerHeight;
      if (isVisible) setBox(next);
      else onLeave();
    };
    window.addEventListener("scroll", follow, { passive: true, capture: true });
    return () =>
      window.removeEventListener("scroll", follow, { capture: true });
  }, [target, onLeave]);

  const isBelow = box.top < ROOM_ABOVE;
  const center = Math.min(
    Math.max(box.left + box.width / 2, HALF_TOOLTIP_WIDTH),
    window.innerWidth - HALF_TOOLTIP_WIDTH,
  );

  return createPortal(
    <span
      id={id}
      role="tooltip"
      style={{ left: center, top: isBelow ? box.bottom + 8 : box.top - 8 }}
      className={twMerge(
        "pointer-events-none fixed z-50 w-max max-w-58 -translate-x-1/2 rounded-lg border border-visit-edge bg-visit-deep px-3 py-2 text-[13px] leading-snug text-visit-pale shadow-xl",
        !isBelow && "-translate-y-full",
      )}
    >
      {t(`because.${reason}`)}
    </span>,
    document.body,
  );
};
