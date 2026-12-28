import { useEffect } from "react";

import { track } from "@/utils/analytics";

const SHORTEST_READ = 2;
const MIDDLE_OF_SCREEN = "-25% 0px -25% 0px";

export const useSectionTimes = (isActive: boolean) =>
  useEffect(() => {
    if (!isActive) return;
    const startedAt = new Map<Element, number>();

    const finish = (section: Element) => {
      const start = startedAt.get(section);
      if (start === undefined) return;
      startedAt.delete(section);
      const seconds = Math.round((performance.now() - start) / 1000);
      if (seconds < SHORTEST_READ) return;
      track({
        event: "section_read",
        properties: { section: section.id, seconds },
      });
    };

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) startedAt.set(target, performance.now());
          else finish(target);
        }),
      { rootMargin: MIDDLE_OF_SCREEN },
    );

    const watch = () =>
      document
        .querySelectorAll("main section[id], footer[id]")
        .forEach((section) => observer.observe(section));

    const pause = () => {
      observer.disconnect();
      [...startedAt.keys()].forEach(finish);
    };

    const followTab = () => (document.hidden ? pause() : watch());

    watch();
    document.addEventListener("visibilitychange", followTab);
    return () => {
      document.removeEventListener("visibilitychange", followTab);
      pause();
    };
  }, [isActive]);
