"use client";

import { useEffect, useRef, useState, type PropsWithChildren } from "react";

type RaceProps = PropsWithChildren<{ title: string; again: string }>;

export const Race = ({ title, again, children }: RaceProps) => {
  const raceRef = useRef<HTMLDivElement>(null);
  const [lap, setLap] = useState<number | null>(null);

  useEffect(() => {
    if (!raceRef.current) return;
    const observer = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        setLap(isIntersecting ? 1 : 0);
        if (isIntersecting) observer.disconnect();
      },
      { threshold: 0.5 },
    );
    observer.observe(raceRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={raceRef}
      data-testid="race"
      data-lap={lap}
      className="race mt-3 mb-4 flex flex-col gap-4"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="font-medium">{title}</h4>
        <button
          type="button"
          onClick={() => setLap((current) => (current ?? 0) + 1)}
          className="race-note cursor-pointer py-0.5 text-sm text-accent-500 underline-offset-4 focus-ring hover:underline"
        >
          {again}
        </button>
      </div>
      <ul key={lap} className="flex flex-col gap-7">
        {children}
      </ul>
    </div>
  );
};
