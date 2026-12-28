"use client";

import { useEffect, useRef } from "react";

import {
  advanceSky,
  drawSky,
  launchRocket,
  type Sky,
} from "../utils/fireworks";

import { stageStore } from "@/stores/stage";

const PIXEL_SIZE = 4;
const FRAME_DURATION = 1000 / 30;
const FRAMES_BETWEEN_ROCKETS = 14;
const LOCK_TIME = 2_600;

export const Fireworks = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const prefersStill =
      stageStore.get().isMotionPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canvas || !context || prefersStill) return;

    let sky: Sky = { rockets: [], sparks: [] };
    let frame = 0;
    let animation: ReturnType<typeof setInterval>;

    const fitScreen = () => {
      canvas.width = Math.ceil(window.innerWidth / PIXEL_SIZE);
      canvas.height = Math.ceil(window.innerHeight / PIXEL_SIZE);
    };

    const playFrame = () => {
      if (document.hidden) return;
      if (frame % FRAMES_BETWEEN_ROCKETS === 0) {
        sky.rockets.push(launchRocket(canvas));
      }
      sky = advanceSky(sky);
      drawSky({ context, sky });
      frame += 1;
    };

    fitScreen();
    window.addEventListener("resize", fitScreen);
    const start = setTimeout(() => {
      animation = setInterval(playFrame, FRAME_DURATION);
    }, LOCK_TIME);

    return () => {
      window.removeEventListener("resize", fitScreen);
      clearTimeout(start);
      clearInterval(animation);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      data-testid="fireworks"
      className="pointer-events-none fixed inset-0 size-full [image-rendering:pixelated]"
    />
  );
};
