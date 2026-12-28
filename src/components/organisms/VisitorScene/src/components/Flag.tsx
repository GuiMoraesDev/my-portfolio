type Stripes = { isVertical?: boolean; colors: string[] };

const STRIPES: Record<string, Stripes> = {
  AT: { colors: ["#c8102e", "#ffffff", "#c8102e"] },
  BE: { isVertical: true, colors: ["#4a4048", "#fdda24", "#ef3340"] },
  DE: { colors: ["#7d6b78", "#dd0000", "#ffce00"] },
  ES: { colors: ["#aa151b", "#f1bf00", "#f1bf00", "#aa151b"] },
  FR: { isVertical: true, colors: ["#0055a4", "#ffffff", "#ef4135"] },
  IE: { isVertical: true, colors: ["#169b62", "#ffffff", "#ff883e"] },
  IT: { isVertical: true, colors: ["#009246", "#ffffff", "#ce2b37"] },
  LU: { colors: ["#ed2939", "#ffffff", "#00a1de"] },
  NL: { colors: ["#ae1c28", "#ffffff", "#21468b"] },
  PL: { colors: ["#ffffff", "#dc143c"] },
  PT: {
    isVertical: true,
    colors: ["#046a38", "#046a38", "#da291c", "#da291c", "#da291c"],
  },
  RO: { isVertical: true, colors: ["#002b7f", "#fcd116", "#ce1126"] },
};

type NordicCross = { field: string; cross: string; inner?: string };

const NORDIC_CROSSES: Record<string, NordicCross> = {
  DK: { field: "#c8102e", cross: "#ffffff" },
  FI: { field: "#ffffff", cross: "#002f6c" },
  NO: { field: "#ba0c2f", cross: "#ffffff", inner: "#00205b" },
  SE: { field: "#006aa7", cross: "#fecc00" },
};

const range = (length: number) => Array.from({ length }, (_, index) => index);

const SPECIAL_FLAGS: Record<string, React.ReactNode> = {
  BR: (
    <>
      <rect width="60" height="40" fill="#009c3b" />
      <path d="M30 5L55 20L30 35L5 20z" fill="#ffdf00" />
      <circle cx="30" cy="20" r="8.5" fill="#002776" />
    </>
  ),
  CH: (
    <>
      <rect width="60" height="40" fill="#da291c" />
      <path d="M26 8h8v8h8v8h-8v8h-8v-8h-8v-8h8z" fill="#ffffff" />
    </>
  ),
  GB: (
    <>
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0L60 40M60 0L0 40" stroke="#ffffff" strokeWidth="8" />
      <path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" strokeWidth="3" />
      <path d="M30 0V40M0 20H60" stroke="#ffffff" strokeWidth="13" />
      <path d="M30 0V40M0 20H60" stroke="#c8102e" strokeWidth="8" />
    </>
  ),
  US: (
    <>
      <rect width="60" height="40" fill="#ffffff" />
      {range(7).map((stripe) => (
        <rect
          key={stripe}
          y={stripe * 6.15}
          width="60"
          height="3.08"
          fill="#b22234"
        />
      ))}
      <rect width="25" height="21.5" fill="#3c3b6e" />
      {range(20).map((star) => (
        <circle
          key={star}
          cx={3 + (star % 5) * 4.8}
          cy={3 + Math.floor(star / 5) * 5.1}
          r="0.9"
          fill="#ffffff"
        />
      ))}
    </>
  ),
};

const StripedFlag = ({ isVertical, colors }: Stripes) =>
  colors.map((color, index) => {
    const size = (isVertical ? 60 : 40) / colors.length;
    return (
      <rect
        key={index}
        x={isVertical ? index * size : 0}
        y={isVertical ? 0 : index * size}
        width={isVertical ? size + 0.1 : 60}
        height={isVertical ? 40 : size + 0.1}
        fill={color}
      />
    );
  });

const NordicFlag = ({ field, cross, inner }: NordicCross) => (
  <>
    <rect width="60" height="40" fill={field} />
    <path d="M21 0V40M0 20H60" stroke={cross} strokeWidth="9" />
    {inner && <path d="M21 0V40M0 20H60" stroke={inner} strokeWidth="4.5" />}
  </>
);

export const hasFlag = (country: string) =>
  [SPECIAL_FLAGS, STRIPES, NORDIC_CROSSES].some((flags) => country in flags);

export const Flag = ({ country }: { country: string }) => (
  <svg aria-hidden viewBox="0 0 60 40" className="block w-full">
    {SPECIAL_FLAGS[country]}
    {country in STRIPES && <StripedFlag {...STRIPES[country]} />}
    {country in NORDIC_CROSSES && <NordicFlag {...NORDIC_CROSSES[country]} />}
  </svg>
);
