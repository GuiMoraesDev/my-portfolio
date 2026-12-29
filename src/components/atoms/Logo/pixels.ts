export const MARK = [
  "..oooooooooooo..",
  ".ohhhhhhhhhhhho.",
  "ohhppppppppppppo",
  "ohpppppppppppppo",
  "ohpppwwwwwppppso",
  "ohppwwwwwwwpppso",
  "ohppwwkkkkkkppso",
  "ohppwwkpppppppso",
  "ohppwwkwwwwpppso",
  "ohppwwkwwwwkppso",
  "ohppwwkkkwwkppso",
  "ohppwwwwwwwkggso",
  "ohpppwwwwwkkggso",
  "oppppskkkkkssddo",
  ".osssssssssssso.",
  "..oooooooooooo..",
];

export const MARK_COLORS: Record<string, string> = {
  o: "#35102b",
  h: "#f2c4e0",
  p: "#b56f9b",
  s: "#7a3a65",
  w: "#fbf5f9",
  k: "#5c1f49",
  g: "#ebb220",
  d: "#8a5a10",
};

const LETTERS: Record<string, string[]> = {
  a: ["", "", ".###.", "....#", ".####", "#...#", ".####"],
  d: ["....#", "....#", ".####", "#...#", "#...#", "#...#", ".####"],
  e: ["", "", ".###.", "#...#", "#####", "#....", ".###."],
  g: ["", "", ".####", "#...#", "#...#", "#...#", ".####", "....#", ".###."],
  i: ["#", "", "#", "#", "#", "#", "#"],
  m: ["", "", "####.", "#.#.#", "#.#.#", "#.#.#", "#.#.#"],
  o: ["", "", ".###.", "#...#", "#...#", "#...#", ".###."],
  r: ["", "", "#.##", "##..", "#...", "#...", "#..."],
  s: ["", "", ".####", "#....", ".###.", "....#", "####."],
  u: ["", "", "#...#", "#...#", "#...#", "#...#", ".####"],
  v: ["", "", "#...#", "#...#", "#...#", ".#.#.", "..#.."],
  ".": ["", "", "", "", "", "", "#"],
};

const TEXT_HEIGHT = 9;

export const writePixels = (text: string) =>
  Array.from({ length: TEXT_HEIGHT }, (_, y) =>
    [...text]
      .map((letter) => {
        const rows = LETTERS[letter];
        const width = Math.max(...rows.map((row) => row.length));
        return (rows[y] ?? "").padEnd(width, ".");
      })
      .join("."),
  );
