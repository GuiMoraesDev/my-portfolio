import { describe, expect, it } from "@jest/globals";

import {
  dayPeriod,
  findSource,
  formatTime,
  HOME_ZONE,
  hoursAheadOf,
  languageOf,
  sharedHours,
  usesHour12,
} from "./visitor";

const now = new Date("2026-12-28T15:30:00Z");
const siteHost = "www.guimoraes.dev";

describe("findSource", () => {
  it.each([
    ["linkedin", "", "linkedin"],
    ["unknown", "https://github.com/GuiMoraesDev", "github"],
    [null, "https://www.linkedin.com/feed/", "linkedin"],
    [null, "https://lnkd.in/abc", "linkedin"],
    [null, "https://www.google.com.br/", "google"],
    [null, "https://notgithub.com/", "other"],
    [null, "https://google.example.com.evil.dev/", "other"],
    [null, "https://guimoraes.dev/", "direct"],
    [null, "", "direct"],
  ])("reads from=%s and referrer=%s as %s", (from, referrer, id) => {
    expect(findSource({ from, referrer, siteHost }).id).toBe(id);
  });
});

describe("hoursAheadOf", () => {
  it.each([
    ["America/New_York", -2],
    ["Europe/Berlin", 4],
    ["America/Sao_Paulo", 0],
    ["Asia/Kolkata", 8.5],
  ])("puts %s %d hours from Brazil", (zone, hours) => {
    expect(hoursAheadOf({ zone, otherZone: HOME_ZONE, now })).toBe(hours);
  });
});

describe("sharedHours", () => {
  it("never goes below zero", () => {
    expect(sharedHours(-2)).toBe(7);
    expect(sharedHours(11)).toBe(0);
  });
});

describe("dayPeriod", () => {
  it.each([
    ["America/Los_Angeles", "morning"],
    ["Europe/Berlin", "afternoon"],
    ["Asia/Tokyo", "evening"],
  ])("calls it the right thing in %s", (zone, period) => {
    expect(dayPeriod({ zone, now })).toBe(period);
  });
});

describe("formatTime", () => {
  it("supports both formats", () => {
    const zone = "Europe/Berlin";
    expect(formatTime({ zone, now, isHour12: false })).toBe("16:30");
    expect(formatTime({ zone, now, isHour12: true })).toMatch(/^4:30\sPM$/);
  });
});

describe("usesHour12", () => {
  it.each([
    ["US", true],
    ["BR", false],
    ["DE", false],
    ["GB", false],
  ])("follows the habit of %s", (country, isHour12) => {
    expect(usesHour12(languageOf(country))).toBe(isHour12);
  });
});
