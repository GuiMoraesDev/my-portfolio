import { type PostHog } from "posthog-js";

import { isTrackingEnabled } from "./tracking";

const PROJECT_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;

export const canAskToTrack = !!PROJECT_KEY;

export const TRACKING_LEVELS = ["all", "anonymous", "off"] as const;

export type TrackingLevel = (typeof TRACKING_LEVELS)[number];

let level: TrackingLevel = "off";
let visitorProperties: TrackingOptions["visitor"] = {};
let client: Promise<PostHog | null> | null = null;

const load = async (projectKey: string) => {
  const { default: posthog } = await import("posthog-js");
  posthog.init(projectKey, {
    api_host: "https://eu.i.posthog.com",
    defaults: "2026-08-30",
    persistence: "localStorage",
    cookieless_mode: "on_reject",
    before_send: (event) =>
      event && level !== "off"
        ? {
            ...event,
            properties: { ...event.properties, ...visitorProperties },
          }
        : null,
    disable_surveys: true,
  });
  return posthog;
};

type TrackingOptions = {
  level: TrackingLevel;
  visitor: Record<string, string | null>;
};

export const applyTracking = ({
  level: nextLevel,
  visitor,
}: TrackingOptions) => {
  if (!PROJECT_KEY || !isTrackingEnabled()) return;
  level = nextLevel;
  visitorProperties = visitor;
  if (level !== "off") client ??= load(PROJECT_KEY).catch(() => null);
  client?.then((posthog) => {
    if (nextLevel === "all") {
      posthog?.opt_in_capturing({ captureEventName: false });
    } else posthog?.opt_out_capturing();
  });
};

type TrackOptions = {
  event: string;
  properties: Record<string, string | number>;
};

export const track = ({ event, properties }: TrackOptions) =>
  client?.then((posthog) =>
    posthog?.capture(event, properties, {
      send_instantly: true,
      transport: "sendBeacon",
    }),
  );
