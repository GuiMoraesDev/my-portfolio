import { Analytics } from "@vercel/analytics/next";
import { headers } from "next/headers";
import { type PropsWithChildren } from "react";

import { LanguageProvider } from "./src/LanguageProvider";
import { VisitorProvider } from "./src/VisitorProvider";

import { isTrackingEnabled } from "@/utils/tracking";

export const AppProvider = async ({ children }: PropsWithChildren) => {
  const country = (await headers()).get("x-vercel-ip-country");

  return (
    <LanguageProvider>
      <VisitorProvider country={country}>{children}</VisitorProvider>
      {isTrackingEnabled() && <Analytics />}
    </LanguageProvider>
  );
};
