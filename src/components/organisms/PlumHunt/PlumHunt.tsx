"use client";

import { useEffect } from "react";

import { HuntIntro } from "./src/components/HuntIntro";
import { HuntProgress } from "./src/components/HuntProgress";
import { VictoryDialog } from "./src/components/VictoryDialog";
import { useConsoleQuestions } from "./src/hooks/useConsoleQuestions";

import { useStore } from "@/stores/createStore";
import { huntStore } from "@/stores/hunt";

export const PlumHunt = () => {
  const { isPlum } = useStore(huntStore);
  useConsoleQuestions();

  useEffect(() => {
    document.documentElement.toggleAttribute("data-plum", isPlum);
  }, [isPlum]);

  return (
    <>
      <HuntIntro />
      <HuntProgress />
      <VictoryDialog />
    </>
  );
};
