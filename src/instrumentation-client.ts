// This file configures the initialization of Sentry on the client.
// The added config here will be used whenever a user loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

import { isTrackingEnabled, SENTRY_DATA_COLLECTION } from "@/utils/tracking";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  enabled: isTrackingEnabled(),

  dataCollection: SENTRY_DATA_COLLECTION,

  tracesSampleRate: 1,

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
