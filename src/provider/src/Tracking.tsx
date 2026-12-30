"use client";

import { useEffect } from "react";

import { useVisitor } from "./VisitorProvider";

import { useSectionTimes } from "@/hooks/useSectionTimes";
import { useStore } from "@/stores/createStore";
import { visitorStore } from "@/stores/visitor";
import { applyTracking } from "@/utils/analytics";

export const Tracking = () => {
  const { tracking, intent } = useStore(visitorStore);
  const source = useVisitor()?.source.id;

  useEffect(() => {
    if (!source || !tracking) return;
    applyTracking({ level: tracking, visitor: { intent, source } });
  }, [tracking, intent, source]);

  useSectionTimes(!!source && !!tracking && tracking !== "off");

  return null;
};
