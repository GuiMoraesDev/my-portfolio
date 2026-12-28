import { describe, expect, it } from "@jest/globals";

import { commandName } from "./commandName";

const knownNames = ["echo", "/open"];

describe("commandName", () => {
  it("keeps only the name of a known command", () => {
    expect(commandName({ text: "ECHO my secret", knownNames })).toBe("echo");
    expect(commandName({ text: "/open github", knownNames })).toBe("/open");
  });

  it("hides anything else the visitor typed", () => {
    expect(commandName({ text: "my secret", knownNames })).toBe("unknown");
    expect(commandName({ text: "xopen", knownNames })).toBe("unknown");
  });
});
