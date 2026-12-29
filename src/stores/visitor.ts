import { createStore } from "./createStore";

import { type TrackingLevel } from "@/utils/analytics";

export const INTENTS = ["hiring", "engineering", "looking"] as const;

export type Intent = (typeof INTENTS)[number];

type SavedVisitor = {
  visits: number;
  lastVisitAt: string | null;
  previousVisitAt: string | null;
  intent: Intent | null;
  toldOnVisit: number;
  asked: string[];
  tracking: TrackingLevel | null;
};

export const visitorStore = createStore<SavedVisitor>({
  initial: {
    visits: 0,
    lastVisitAt: null,
    previousVisitAt: null,
    intent: null,
    toldOnVisit: 0,
    asked: [],
    tracking: null,
  },
  storageKey: "visitor",
});

const COUNTED_KEY = "visit-counted";

export const countVisit = () => {
  try {
    if (sessionStorage.getItem(COUNTED_KEY)) return;
    sessionStorage.setItem(COUNTED_KEY, "true");
  } catch {
    return;
  }

  const { visits, lastVisitAt } = visitorStore.get();
  visitorStore.set({
    visits: visits + 1,
    previousVisitAt: lastVisitAt,
    lastVisitAt: new Date().toISOString(),
  });
};

export const tellIntent = (intent: Intent | null) =>
  visitorStore.set({
    intent,
    toldOnVisit: visitorStore.get().visits,
    asked: [],
  });

export const markAsked = (question: string) =>
  visitorStore.set({
    asked: [...new Set([...visitorStore.get().asked, question])],
  });
