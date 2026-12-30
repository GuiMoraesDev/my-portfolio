import { beforeEach, describe, expect, it, jest } from "@jest/globals";

const posthog = {
  init: jest.fn(),
  opt_in_capturing: jest.fn(),
  opt_out_capturing: jest.fn(),
  capture: jest.fn(),
};

const EVENT = { event: "terminal_command", properties: { command: "whoami" } };
const VISITOR = { intent: "hiring", source: "linkedin" };

const loadAnalytics = async ({ isEnabled = true } = {}) => {
  jest.resetModules();
  jest.doMock("posthog-js", () => ({ __esModule: true, default: posthog }));
  jest.doMock("./tracking", () => ({ isTrackingEnabled: () => isEnabled }));
  return import("./analytics");
};

describe("analytics", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_POSTHOG_KEY = "test";
    jest.clearAllMocks();
  });

  it("loads and sends nothing before the visitor answers, or when off", async () => {
    const { applyTracking, track } = await loadAnalytics();
    await track(EVENT);
    applyTracking({ level: "off", visitor: VISITOR });
    await track(EVENT);
    expect(posthog.init).not.toHaveBeenCalled();
    expect(posthog.capture).not.toHaveBeenCalled();
  });

  it("opts in only when everything is allowed", async () => {
    const { applyTracking, track } = await loadAnalytics();
    applyTracking({ level: "anonymous", visitor: VISITOR });
    await track(EVENT);
    expect(posthog.opt_out_capturing).toHaveBeenCalledTimes(1);
    expect(posthog.opt_in_capturing).not.toHaveBeenCalled();

    applyTracking({ level: "all", visitor: VISITOR });
    await track(EVENT);
    expect(posthog.opt_in_capturing).toHaveBeenCalledTimes(1);
    expect(posthog.init).toHaveBeenCalledTimes(1);
    expect(posthog.capture).toHaveBeenCalledTimes(2);
  });

  it("adds the visitor to every event, and drops them all once turned off", async () => {
    const { applyTracking, track } = await loadAnalytics();
    applyTracking({ level: "all", visitor: VISITOR });
    await track(EVENT);
    const [, options] = posthog.init.mock.calls[0] as unknown as [
      string,
      { before_send: (event: object) => object | null },
    ];
    const firstPageView = {
      event: "$pageview",
      properties: { source: "direct", $host: "www.guimoraes.dev" },
    };
    expect(options.before_send(firstPageView)).toEqual({
      event: "$pageview",
      properties: { ...VISITOR, $host: "www.guimoraes.dev" },
    });

    applyTracking({ level: "off", visitor: VISITOR });
    expect(options.before_send(EVENT)).toBeNull();
  });

  it("stays off outside production, or without a project key", async () => {
    const preview = await loadAnalytics({ isEnabled: false });
    preview.applyTracking({ level: "all", visitor: VISITOR });

    delete process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const withoutKey = await loadAnalytics();
    withoutKey.applyTracking({ level: "all", visitor: VISITOR });
    await withoutKey.track(EVENT);

    expect(posthog.init).not.toHaveBeenCalled();
  });
});
