import { isTrackingEnabled } from "@/utils/tracking";

const loadSentry = async () => {
  const earlyErrors: unknown[] = [];
  const keepError = ({ error }: ErrorEvent) => earlyErrors.push(error);
  const keepRejection = ({ reason }: PromiseRejectionEvent) =>
    earlyErrors.push(reason);
  window.addEventListener("error", keepError);
  window.addEventListener("unhandledrejection", keepRejection);

  const { captureException } = await import("./sentry.client");

  window.removeEventListener("error", keepError);
  window.removeEventListener("unhandledrejection", keepRejection);
  earlyErrors.forEach((error) => captureException(error));
};

if (isTrackingEnabled()) loadSentry().catch(() => null);
