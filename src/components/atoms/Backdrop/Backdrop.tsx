const GLOWS = [
  "top-10 -left-[4%] w-[clamp(240px,26vw,420px)] text-cyan-400/15 [animation-duration:11s]",
  "top-15 left-[38%] w-[clamp(220px,24vw,380px)] text-rose-400/30 [animation-duration:14s]",
  "-top-10 -right-[12%] w-[clamp(360px,46vw,720px)] text-plum-350/62 [animation-duration:12s]",
  "top-130 left-[8%] w-[clamp(360px,44vw,700px)] text-plum-400/50 [animation-duration:16s]",
  "top-[38%] -right-[14%] w-[clamp(360px,46vw,720px)] text-plum-400/50 [animation-duration:13s]",
  "top-[58%] -left-[12%] w-[clamp(320px,40vw,620px)] text-cyan-400/8 [animation-duration:15s]",
  "-bottom-30 left-[30%] w-[clamp(400px,56vw,860px)] text-plum-350/55 [animation-duration:14s]",
];

export const Backdrop = () => (
  <div
    aria-hidden
    className="pointer-events-none absolute inset-0 overflow-clip"
  >
    {GLOWS.map((glow) => (
      <div
        key={glow}
        className={`backdrop-glow absolute aspect-square ${glow}`}
      />
    ))}
  </div>
);
