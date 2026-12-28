"use client";

import { useEffect } from "react";

import { HuntScene } from "./src/components/HuntScene";
import { VictoryDialog } from "./src/components/VictoryDialog";
import { useConsoleQuestions } from "./src/hooks/useConsoleQuestions";
import { finishHunt } from "./src/utils/advanceHunt";

import { useStore } from "@/stores/createStore";
import { huntStore } from "@/stores/hunt";

export const PlumHunt = () => {
  const { isPlum } = useStore(huntStore);
  useConsoleQuestions();

  useEffect(finishHunt, []);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-plum", isPlum);
  }, [isPlum]);

  return (
    <>
      <HuntScene />
      <VictoryDialog />
    </>
  );
};
