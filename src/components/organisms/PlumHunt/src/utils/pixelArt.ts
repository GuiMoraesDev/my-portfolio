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

const TONES_PER_SHARD = 4;
const FIRST_LETTER = "a".charCodeAt(0);

const rowsOfShard = (shard: number) =>
  GEM_ROWS.map((row) =>
    row.replace(/[a-l]/g, (letter) => {
      const tone = letter.charCodeAt(0) - FIRST_LETTER;
      return Math.floor(tone / TONES_PER_SHARD) === shard
        ? String(tone % TONES_PER_SHARD)
        : ".";
    }),
  );

export const EMPTY_SHARD_COLORS = ["#7a4568", "#3f1c31", "#1f0a1b", "#1f0a1b"];

export const GEM_SHARDS = [
  {
    offsetX: 0,
    offsetY: -9,
    rows: rowsOfShard(0),
    colors: ["#5c1f49", "#fbeaf4", "#f2c4e0", "#dfa3c9"],
  },
  {
    offsetX: 9,
    offsetY: 6,
    rows: rowsOfShard(1),
    colors: ["#4d1a40", "#f2c4e0", "#ce8bb3", "#b56f9b"],
  },
  {
    offsetX: -9,
    offsetY: 6,
    rows: rowsOfShard(2),
    colors: ["#35102b", "#ce8bb3", "#9a4f80", "#7a3a65"],
  },
];
