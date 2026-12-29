import { describe, expect, it } from "@jest/globals";

import en from "./en.json";
import pt from "./pt.json";

const keysOf = (messages: object, path = ""): string[] =>
  Object.entries(messages).flatMap(([key, value]) =>
    typeof value === "string"
      ? `${path}${key}`
      : keysOf(value, `${path}${key}.`),
  );

describe("translations", () => {
  it("cover the same keys in both languages", () => {
    expect(keysOf(pt).sort()).toEqual(keysOf(en).sort());
  });
});
