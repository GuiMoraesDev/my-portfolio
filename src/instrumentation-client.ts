// This file configures the initialization of Sentry on the client.
// The added config here will be used whenever a user loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import { replayIntegration } from "@sentry/browser";
import * as Sentry from "@sentry/nextjs";

import { isTrackingEnabled } from "@/utils/tracking";

const NETWORK_IDENTIFIERS = {
  deny: ["forwarded", "-ip", "remote-", "via", "-user"],
};

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  enabled: isTrackingEnabled(),

  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: NETWORK_IDENTIFIERS,
    httpBodies: [],
    urlQueryParams: NETWORK_IDENTIFIERS,
  },

  // Add optional integrations for additional features
  integrations: [replayIntegration()],

  tracesSampleRate: 1,

  // Define how likely Replay events are sampled.
  // This sets the sample rate to be 10%. You may want this to be 100% while
  // in development and sample at a lower rate in production
  replaysSessionSampleRate: 1.0,

  // Define how likely Replay events are sampled when an error occurs.
  replaysOnErrorSampleRate: 1.0,

  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,

  // Drop Suspense Exception events
  beforeSend(event) {
    if (
      event.exception?.values?.some((ex) =>
        ex.value?.includes("Suspense Exception"),
      )
    ) {
      return null;
    }
    return event;
  },
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
