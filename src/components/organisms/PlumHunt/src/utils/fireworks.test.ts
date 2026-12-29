import { describe, expect, it } from "@jest/globals";

import { advanceSky, launchRocket, type Sky } from "./fireworks";

const advanceFrames = ({ sky, frames }: { sky: Sky; frames: number }) =>
  Array.from({ length: frames }).reduce<Sky>(advanceSky, sky);

describe("advanceSky", () => {
  const rocket = launchRocket({ width: 100, height: 60 });
  const sky = { rockets: [rocket], sparks: [] };

  it("raises the rocket before it bursts", () => {
    const next = advanceSky(sky);
    expect(next.rockets[0].y).toBeLessThan(rocket.y);
    expect(next.sparks).toHaveLength(0);
  });

  it("bursts into sparks that burn out", () => {
    const burst = advanceFrames({ sky, frames: 20 });
    expect(burst.rockets).toHaveLength(0);
    expect(burst.sparks.length).toBeGreaterThan(0);
    expect(advanceFrames({ sky: burst, frames: 60 }).sparks).toHaveLength(0);
  });
});
