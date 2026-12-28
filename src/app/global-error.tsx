"use client";

import Error from "next/error";
import { useEffect } from "react";

import { isTrackingEnabled } from "@/utils/tracking";

type Props = {
  error: Error & { digest?: string };
};

export default function GlobalError({ error }: Props) {
  useEffect(() => {
    if (!isTrackingEnabled()) return;
    import("@/sentry.client")
      .then(({ captureException }) => captureException(error))
      .catch(() => null);
  }, [error]);

  return (
    <html>
      <body>
        <Error statusCode={500} />
      </body>
    </html>
  );
}
