import { readFileSync } from "node:fs";

import { describe, expect, it } from "@jest/globals";

import { PALETTE, paletteLines } from "./palette";

describe("PALETTE", () => {
  it.each(Object.values(PALETTE))("uses %s from the site's theme", (hex) => {
    expect(readFileSync("src/styles/globals.css", "utf8")).toContain(hex);
  });

  it("is written as CSS variables", () => {
    expect(paletteLines()).toContain("  --color-plum: #ce8bb3;");
  });
});
