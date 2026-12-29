"use client";

import { useTranslations } from "next-intl";

import { markedAs } from "./parts";

import { type Visitor } from "@/provider/src/VisitorProvider";
import { minutesIntoDay, sharedHours } from "@/utils/visitor";

const differenceKey = (hoursAhead: number) => {
  if (hoursAhead === 0) return "same";
  return hoursAhead < 0 ? "ahead" : "behind";
};

export const OverlapText = ({ visitor }: { visitor: Visitor }) => {
  const t = useTranslations("cria.overlap");
  const hours = sharedHours(visitor.hoursAhead);

  return (
    <>
      {t.rich(differenceKey(visitor.hoursAhead), {
        hours: Math.abs(visitor.hoursAhead),
        zone: markedAs("zone"),
      })}{" "}
      {hours > 0
        ? t.rich("shared", { hours, zone: markedAs("zone") })
        : t("none")}
    </>
  );
};

const DAY_HOURS = 24;
const WORKDAY_START = 9;

const asPercentage = (hours: number) => `${(hours / DAY_HOURS) * 100}%`;

export const OverlapBars = ({ visitor }: { visitor: Visitor }) => {
  const t = useTranslations("cria.overlap");
  const now = asPercentage(minutesIntoDay(visitor) / 60);

  return (
    <div className="flex flex-col gap-1.5 pt-1.5 pb-2">
      <WorkdayBar
        label={t("you")}
        time={visitor.time}
        start={WORKDAY_START}
        now={now}
        className="bg-balloon-visitor"
      />
      <WorkdayBar
        label="Guilherme"
        time={visitor.homeTime}
        start={WORKDAY_START + visitor.hoursAhead}
        now={now}
        className="bg-balloon-host"
      />
    </div>
  );
};

type WorkdayBarProps = {
  label: string;
  time: string;
  start: number;
  now: string;
  className: string;
};

const WorkdayBar = ({
  label,
  time,
  start,
  now,
  className,
}: WorkdayBarProps) => (
  <>
    <div className="flex justify-between text-[13px] text-balloon-muted">
      <span>{label}</span>
      <span>{time}</span>
    </div>
    <div aria-hidden className="relative h-2">
      <div className="absolute inset-0 overflow-hidden rounded-sm bg-balloon-line">
        <div
          style={{ left: asPercentage(start) }}
          className={`absolute inset-y-0 w-[37.5%] rounded-sm ${className}`}
        />
      </div>
      <div
        style={{ left: now }}
        className="absolute -inset-y-0.75 w-0.5 bg-plum-900"
      />
    </div>
  </>
);
