import { captureException, init } from "@sentry/nextjs";

import { SENTRY_DATA_COLLECTION } from "@/utils/tracking";

init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  dataCollection: SENTRY_DATA_COLLECTION,
  tracesSampleRate: 1,
  beforeSend: (event) =>
    event.exception?.values?.some(({ value }) =>
      value?.includes("Suspense Exception"),
    )
      ? null
      : event,
});

export { captureException };
