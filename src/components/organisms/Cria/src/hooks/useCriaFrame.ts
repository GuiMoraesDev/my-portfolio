import { useEffect, useState } from "react";

import { frameFor, type Gaze, isAnimated, type Mood } from "../utils/frames";

import { useStore } from "@/stores/createStore";
import { stageStore } from "@/stores/stage";

const FRAME_DURATION = 150;
const FRAMES_BETWEEN_BLINKS = 36;
const SETTLE_DELAY = 700;
const NAP_DELAY = 20_000;

const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const useAttention = () => {
  const [isReading, setIsReading] = useState(false);
  const [isAsleep, setIsAsleep] = useState(false);
  const [gaze, setGaze] = useState<Gaze>({ isRight: false, isLow: true });

  useEffect(() => {
    let nap: ReturnType<typeof setTimeout>;
    let settle: ReturnType<typeof setTimeout>;

    const stayAwake = () => {
      setIsAsleep(false);
      clearTimeout(nap);
      nap = setTimeout(() => setIsAsleep(true), NAP_DELAY);
    };

    const onScroll = () => {
      stayAwake();
      setIsReading(true);
      clearTimeout(settle);
      settle = setTimeout(() => setIsReading(false), SETTLE_DELAY);
    };

    const onMouseMove = ({ clientX, clientY }: MouseEvent) => {
      stayAwake();
      const isRight = clientX > window.innerWidth - 70;
      const isLow = clientY > window.innerHeight - 48;
      setGaze((current) =>
        current.isRight === isRight && current.isLow === isLow
          ? current
          : { isRight, isLow },
      );
    };

    nap = setTimeout(() => setIsAsleep(true), NAP_DELAY);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove);
    return () => {
      clearTimeout(nap);
      clearTimeout(settle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return { isReading, isAsleep, gaze };
};

export const useCriaFrame = ({ isAsking }: { isAsking: boolean }) => {
  const { isExcited, isPeeking, isMotionPaused } = useStore(stageStore);
  const { isReading, isAsleep, gaze } = useAttention();
  const [step, setStep] = useState(0);
  const isStill = isMotionPaused || prefersStill();

  const findMood = (): Mood => {
    if (isPeeking) return "idle";
    if (isExcited) return "done";
    if (isReading) return "working";
    if (isAsking) return "asking";
    return isAsleep ? "asleep" : "idle";
  };
  const mood = findMood();

  useEffect(() => {
    if (isStill || mood === "asleep") return;
    const animation = setInterval(
      () => setStep((current) => current + 1),
      FRAME_DURATION,
    );
    return () => clearInterval(animation);
  }, [isStill, mood]);

  return frameFor({
    mood,
    step,
    isStill,
    isBlinking:
      !isStill && !isAnimated(mood) && step % FRAMES_BETWEEN_BLINKS === 35,
    gaze,
  });
};
