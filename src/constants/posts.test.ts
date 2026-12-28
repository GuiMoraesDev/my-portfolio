import { describe, expect, it } from "@jest/globals";

import { isNewPost } from "./posts";

describe("isNewPost", () => {
  it("is new only when published after the last visit", () => {
    const publishedAt = "2026-12-20";
    expect(isNewPost({ publishedAt, since: "2026-12-10" })).toBe(true);
    expect(isNewPost({ publishedAt, since: "2026-12-25" })).toBe(false);
  });

  it("is never new without a date or a previous visit", () => {
    expect(isNewPost({ since: "2026-12-10" })).toBe(false);
    expect(isNewPost({ publishedAt: "2026-12-20", since: null })).toBe(false);
  });
});
