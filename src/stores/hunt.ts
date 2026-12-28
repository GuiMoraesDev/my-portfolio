import { createStore } from "./createStore";

export const RELICS = ["mug", "disk", "cartridge"] as const;

export type Relic = (typeof RELICS)[number];

export type Hunt = {
  isPlaying: boolean;
  pieces: number;
  question: number;
  relics: Relic[];
  isPlum: boolean;
};

export const NEW_HUNT: Hunt = {
  isPlaying: false,
  pieces: 0,
  question: 0,
  relics: [],
  isPlum: false,
};

export const huntStore = createStore<Hunt>({
  initial: NEW_HUNT,
  storageKey: "plum-hunt",
});
