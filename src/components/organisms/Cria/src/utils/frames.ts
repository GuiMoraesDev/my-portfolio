const FRAMES = [
  ".......AA.../...BBBBBBBSS/...WWWWWWWSS/...WKYWKTWSS/...WYYWTTWSS/...WWWWWWWSS",
  ".......AA.../...BBBBBBBSS/...WWWWWWWSS/...WKYWKTWSS/...WYYWTTWSS/.Y.WWWWWWWSS",
  ".......AA.../...BBBBBBBSS/...WWWWWWWSS/.Y.WYKWTKWSS/...WYYWTTWSS/.Y.WWWWWWWSS",
  ".......AA.../...BBBBBBBSS/..YWWWWWWWSS/.Y.WYKWTKWSS/...WYYWTTWSS/.Y.WWWWWWWSS",
  ".......AA.../..YBBBBBBBSS/..YWWWWWWWSS/.Y.WKYWKTWSS/...WYYWTTWSS/.Y.WWWWWWWSS",
  ".Y.....AA.../..YBBBBBBBSS/..YWWWWWWWSS/.Y.WKYWKTWSS/...WYYWTTWSS/.Y.WWWWWWWSS",
  ".Y.....AA.../Y.YBBBBBBBSS/..YWWWWWWWSS/.Y.WYKWTKWSS/...WYYWTTWSS/.Y.WWWWWWWSS",
  ".......AA.../...BBBBBBBSS/...WWWWWWWSS/...WYKWTKWSS/...WYYWTTWSS/...WWWWWWWSS",
  ".......AA.../...BBBBBBBSS/...WWWWWWWSS/...WWWWWWWSS/...WDDWDDWSS/...WWWWWWWSS",
  ".......GG.../...BBBBBBBSS/...WWWWWWWSS/...WWWWWWWSS/...WDDWDDWSS/...WWWWWWWSS",
  ".......AA.../...BBBBBBBSS/...WWWWWWWSS/...WGGWGGWSS/...WGGWGGWSS/...WWWWWWWSS",
  ".......GG.../...BBBBBBBSS/...WWWWWWWSS/...WGGWGGWSS/...WGGWGGWSS/...WWWWWWWSS",
  ".......AA.../...BBBBBBBSS/...WWTYWWWSS/...WNWWEWWSS/...WEWWEWWSS/...WWEEWWWSS",
  ".......AA.../...BBBBBBBSS/...WWNTWWWSS/...WEWWYWWSS/...WEWWEWWSS/...WWEEWWWSS",
  ".......AA.../...BBBBBBBSS/...WWENWWWSS/...WEWWTWWSS/...WEWWYWWSS/...WWEEWWWSS",
  ".......AA.../...BBBBBBBSS/...WWEEWWWSS/...WEWWNWWSS/...WEWWTWWSS/...WWEYWWWSS",
  ".......AA.../...BBBBBBBSS/...WWEEWWWSS/...WEWWEWWSS/...WEWWNWWSS/...WWYTWWWSS",
  ".......AA.../...BBBBBBBSS/...WWEEWWWSS/...WEWWEWWSS/...WYWWEWWSS/...WWTNWWWSS",
  ".......AA.../...BBBBBBBSS/...WWEEWWWSS/...WYWWEWWSS/...WTWWEWWSS/...WWNEWWWSS",
  ".......AA.../...BBBBBBBSS/...WWYEWWWSS/...WTWWEWWSS/...WNWWEWWSS/...WWEEWWWSS",
  ".......AA.../...BBBBBBBSS/...WWWWWWWSS/...WKKKKWWSS/...WWWWWWWSS/...WWWWWWWSS",
  ".......AA.../...BBBBBBBSS/...WWWWWWWSS/...WKKKKWWSS/...WWWWWWWSS/...WKWWWWWSS",
  ".......AA.../...BBBBBBBSS/...WWWWWWWSS/...WKKKKWWSS/...WWWWWWWSS/...WKKWWWWSS",
  ".......AA.../...BBBBBBBSS/...WWWWWWWSS/...WKKKKWWSS/...WWWWWWWSS/...WKKKWWWSS",
  ".......AA.../...BBBBBBBSS/...WWWWWWWSS/...WKKKKWWSS/...WWWWWWWSS/...WKKKKWWSS",
  ".......AA.../...BBBBBBBSS/...WKKKKWWSS/...WWWWWWWSS/...WKKKKWWSS/...WWWWWWWSS",
].map((frame) => frame.split("/"));

export type Mood =
  "asking" | "done" | "loading" | "working" | "idle" | "asleep";

const MOODS: Partial<Record<Mood, number[]>> = {
  asking: [
    0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 6, 6, 0, 0, 0, 0, 7, 7, 7, 7,
  ],
  done: [8, 8, 9, 9, 8, 8, 9, 9, 10, 10, 10, 10, 11, 11, 11, 11],
  loading: [12, 13, 14, 15, 16, 17, 18, 19],
  working: [20, 20, 21, 22, 23, 24, 25, 25],
};

const REST = [".......AA...", "...BBBBBBBSS", "...WWWWWWWSS"];
const CHIN = "...WWWWWWWSS";
const CLOSED_EYES = [CHIN, "...WDDWDDWSS"];

export type Gaze = { isRight: boolean; isLow: boolean };

const openEyes = ({ isRight, isLow }: Gaze) => {
  const pupils = isRight ? "...WYKWTKWSS" : "...WKYWKTWSS";
  const whites = "...WYYWTTWSS";
  return isLow ? [whites, pupils] : [pupils, whites];
};

export const isAnimated = (mood: Mood) => mood in MOODS;

type FrameOptions = {
  mood: Mood;
  step: number;
  isStill: boolean;
  isBlinking: boolean;
  gaze: Gaze;
};

export const frameFor = ({
  mood,
  step,
  isStill,
  isBlinking,
  gaze,
}: FrameOptions) => {
  const frames = MOODS[mood];
  if (frames) {
    return FRAMES[
      isStill ? frames[frames.length - 1] : frames[step % frames.length]
    ];
  }
  const eyes = mood === "asleep" || isBlinking ? CLOSED_EYES : openEyes(gaze);
  return [...REST, ...eyes, CHIN];
};

export const CRIA_COLORS: Record<string, string> = {
  A: "#00b4d8",
  B: "#00b7bc",
  D: "#1b3137",
  E: "#d5dfe0",
  G: "#00bd74",
  K: "#11191c",
  N: "#91513c",
  S: "#1f6d75",
  T: "#c6966d",
  W: "#ffffff",
  Y: "#ffbf36",
};
