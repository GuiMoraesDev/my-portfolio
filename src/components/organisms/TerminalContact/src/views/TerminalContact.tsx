"use client";

import loadDynamic from "next/dynamic";

import { TerminalTrigger } from "../components/TerminalTrigger";

import { useStore } from "@/stores/createStore";
import { stageStore } from "@/stores/stage";

const TerminalDialog = loadDynamic(
  () => import("./TerminalDialog").then((module) => module.TerminalDialog),
  { ssr: false },
);

export const TerminalContact = () => {
  const { terminal } = useStore(stageStore);

  return (
    <>
      <TerminalTrigger />
      {terminal && <TerminalDialog />}
    </>
  );
};
