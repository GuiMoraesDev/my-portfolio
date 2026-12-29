import { TASKFLOW_URL } from "@/constants/projects";
import { type Intent } from "@/stores/visitor";

export type Question = { id: string; href?: string };

export const QUESTIONS: Record<Intent, Question[]> = {
  hiring: [
    { id: "overlap" },
    { id: "led", href: "#experience" },
    { id: "abroad", href: "#teammates" },
  ],
  engineering: [
    { id: "tests", href: "#resquared" },
    { id: "lists", href: "#resquared" },
    { id: "ai", href: TASKFLOW_URL },
  ],
  looking: [],
};
