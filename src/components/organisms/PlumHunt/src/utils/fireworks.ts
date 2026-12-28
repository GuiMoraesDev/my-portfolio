import { PALETTE } from "./palette";

type Point = { x: number; y: number };
type Rocket = Point & { burstAt: number; color: string };
type Spark = Point & {
  speedX: number;
  speedY: number;
  age: number;
  lifetime: number;
  color: string;
};

export type Sky = { rockets: Rocket[]; sparks: Spark[] };

const COLORS = [
  PALETTE.plum,
  PALETTE.blush,
  PALETTE.gold,
  PALETTE.teal,
  PALETTE.light,
];
const ROCKET_SPEED = 3;
const RINGS = [
  { sparks: 28, speed: 1.7 },
  { sparks: 16, speed: 1 },
  { sparks: 8, speed: 0.4 },
];
const GRAVITY = 0.03;
const DRAG = 0.96;
const LIFETIME = 34;
const TWINKLE_AGE = 22;

const between = (min: number, max: number) => min + Math.random() * (max - min);

const randomColor = () => COLORS[Math.floor(Math.random() * COLORS.length)];

export const launchRocket = ({
  width,
  height,
}: {
  width: number;
  height: number;
}): Rocket => ({
  x: between(width * 0.08, width * 0.92),
  y: height,
  burstAt: between(height * 0.08, height * 0.38),
  color: randomColor(),
});

const burst = ({ x, y, color }: Rocket): Spark[] => {
  const innerColor = randomColor();

  return RINGS.flatMap(({ sparks, speed }, ring) =>
    Array.from({ length: sparks }, (_, index) => {
      const angle = (index / sparks) * Math.PI * 2;
      return {
        x,
        y,
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed,
        age: 0,
        lifetime: LIFETIME + between(-6, 6),
        color: ring === 0 ? color : innerColor,
      };
    }),
  );
};

const moveSpark = (spark: Spark): Spark => ({
  ...spark,
  x: spark.x + spark.speedX,
  y: spark.y + spark.speedY,
  speedX: spark.speedX * DRAG,
  speedY: spark.speedY * DRAG + GRAVITY,
  age: spark.age + 1,
});

export const advanceSky = ({ rockets, sparks }: Sky): Sky => {
  const moved = rockets.map((rocket) => ({
    ...rocket,
    y: rocket.y - ROCKET_SPEED,
  }));

  return {
    rockets: moved.filter(({ y, burstAt }) => y > burstAt),
    sparks: [
      ...sparks.map(moveSpark).filter(({ age, lifetime }) => age < lifetime),
      ...moved.filter(({ y, burstAt }) => y <= burstAt).flatMap(burst),
    ],
  };
};

export const drawSky = ({
  context,
  sky,
}: {
  context: CanvasRenderingContext2D;
  sky: Sky;
}) => {
  const drawPixel = ({
    x,
    y,
    color,
    height = 1,
  }: Point & { color: string; height?: number }) => {
    context.fillStyle = color;
    context.fillRect(Math.round(x), Math.round(y), 1, height);
  };

  context.clearRect(0, 0, context.canvas.width, context.canvas.height);
  sky.rockets.forEach((rocket) => drawPixel({ ...rocket, height: 4 }));
  sky.sparks
    .filter(({ age }) => age < TWINKLE_AGE || age % 4 < 2)
    .forEach((spark) =>
      drawPixel(
        spark.age < TWINKLE_AGE ? spark : { ...spark, color: PALETTE.mauve },
      ),
    );
};
