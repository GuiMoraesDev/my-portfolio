export const PIXEL_COLORS: Record<string, string> = {
  w: "#f2e2ec",
  l: "#ce8bb3",
  m: "#8f4a78",
  d: "#4d1a40",
  y: "#ebb220",
};

export const RELIC_PIXELS = {
  mug: [
    "...w..w.....",
    "....w..w....",
    "...w..w.....",
    "............",
    ".wwwwwwwww..",
    ".lllllllmmm.",
    ".llllllmm.m.",
    ".llllllmm.m.",
    ".lllllmmmmm.",
    ".lllllmmm...",
    "..lllmmm....",
    "ddddddddddd.",
  ],
  disk: [
    "llmwwwwwmll.",
    "llmwwwdwmlll",
    "llmwwwdwmlll",
    "llmwwwwwmlll",
    "llllllllllll",
    "lyyyyyyyyyyl",
    "lwwwwwwwwwwl",
    "lwddddddddwl",
    "lwwwwwwwwwwl",
    "lwddddddwwwl",
    "lwwwwwwwwwwl",
    "mmmmmmmmmmmm",
  ],
  cartridge: [
    "..mmmmmmmm..",
    ".mllllllllm.",
    "mllllllllllm",
    "mlwwwwwwwwlm",
    "mlwyywwwwwlm",
    "mlwyywddwwlm",
    "mlwwwddddwlm",
    "mlwwwwwwwwlm",
    "mllllllllllm",
    "mmmmmmmmmmmm",
    "..mdmdmdmd..",
    "..mdmdmdmd..",
  ],
};

const GEM_ROWS = [
  "....................................",
  "................aaaa................",
  "...............aacdaa...............",
  ".............aacccdddaa.............",
  "...........aacccccdddddaa...........",
  ".........aaaccccccddddddaaa.........",
  "........aaccccccccddddddddaa........",
  "......aaccccccccccddddddddddaa......",
  "....aaccccccccccccddddddddddddaa....",
  "..aaacccccccccccccdddddddddddddaaa..",
  "...bbcccccccccccccddddddddddddddd...",
  ".i...bbcccccccccccddddddddddddd...e.",
  ".ill..bbbcccccccccdddddddddddd..ffe.",
  ".illl...bbbcccccccdddddddddd...ffge.",
  ".illlll...bbccccccdddddddd...ffggge.",
  ".illlllll...bbccccdddddd...fffgggge.",
  ".illlllllll..bbbccddddd..fffgggggge.",
  ".illllllllll...bbcddd...ffgggggggge.",
  ".illllllllllll...bd...ffgggggggggge.",
  ".illllllllllllll....fffggggggggggge.",
  ".illlllllllllllll..ffggggggggggggge.",
  ".illlllllllllllkj..hhggggggggggggge.",
  ".illllllllllllkkj..hhhgggggggggggge.",
  ".illllllllllkkkkj..hhhhhgggggggggge.",
  ".illllllllkkkkkkj..hhhhhhhgggggggge.",
  ".illllllkkkkkkkkj..hhhhhhhhhgggggge.",
  ".illlllkkkkkkkkkj..hhhhhhhhhhggggge.",
  ".illlkkkkkkkkkkkj..hhhhhhhhhhhhggge.",
  ".ilkkkkkkkkkkkkkj..hhhhhhhhhhhhhhge.",
  ".iikkkkkkkkkkkkkj..hhhhhhhhhhhhhhee.",
  "..iiikkkkkkkkkkkj..hhhhhhhhhhhheee..",
  "....iikkkkkkkkkkj..hhhhhhhhhhhee....",
  "......iikkkkkkkkj..hhhhhhhhhee......",
  "........iikkkkkkj..hhhhhhhee........",
  ".........iiikkkkj..hhhhheee.........",
  "...........iikkkj..hhhhee...........",
  ".............iikj..hhee.............",
  "...............ii..ee...............",
  "................i..e................",
  "....................................",
];

const onlyLetters = (letters: string) =>
  GEM_ROWS.map((row) => row.replace(new RegExp(`[^${letters}]`, "g"), "."));

export const GEM_SHARDS = [
  {
    offsetX: 0,
    offsetY: -9,
    rows: onlyLetters("abcd"),
    colors: { a: "#5c1f49", b: "#fbeaf4", c: "#f2c4e0", d: "#dfa3c9" },
  },
  {
    offsetX: 9,
    offsetY: 6,
    rows: onlyLetters("efgh"),
    colors: { e: "#4d1a40", f: "#f2c4e0", g: "#ce8bb3", h: "#b56f9b" },
  },
  {
    offsetX: -9,
    offsetY: 6,
    rows: onlyLetters("ijkl"),
    colors: { i: "#35102b", j: "#ce8bb3", k: "#9a4f80", l: "#7a3a65" },
  },
] satisfies {
  offsetX: number;
  offsetY: number;
  rows: string[];
  colors: Record<string, string>;
}[];
