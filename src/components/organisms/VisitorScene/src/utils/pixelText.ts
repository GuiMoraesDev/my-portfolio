const GLYPHS: Record<string, string[]> = {
  A: ["010", "101", "111", "101", "101"],
  P: ["110", "101", "110", "100", "100"],
  M: ["10001", "11011", "10101", "10001", "10001"],
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00110", "01000", "10000", "11111"],
  "3": ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  ":": ["0", "0", "1", "0", "1", "0", "0"],
};

const TONES = { top: "#d4fbf5", middle: "#7ff0e2", bottom: "#3fa89b" };

const toneAt = (y: number) => {
  if (y < 2) return TONES.top;
  return y < 5 ? TONES.middle : TONES.bottom;
};

const joinGlyphs = (text: string) => {
  const glyphs = [...text].map((letter) => GLYPHS[letter]);
  return glyphs[0].map((_, y) => glyphs.map((glyph) => glyph[y]).join("0"));
};

type PixelTextOptions = { text: string; width: number };

export const pixelText = ({ text, width }: PixelTextOptions) => {
  const rows = joinGlyphs(text);
  const left = width - rows[0].length;
  const cells = rows.flatMap((row, y) =>
    [...row].flatMap((lit, x) => (lit === "1" ? [{ x: left + x, y }] : [])),
  );

  return {
    viewBox: `0 0 ${width} ${rows.length + 1}`,
    cells: cells.map((cell) => ({ ...cell, fill: toneAt(cell.y) })),
  };
};
