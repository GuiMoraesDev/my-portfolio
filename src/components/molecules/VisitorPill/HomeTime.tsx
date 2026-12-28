"use client";

import { BasedOn } from "@/components/molecules/BasedOn";
import { useVisitor } from "@/provider/src/VisitorProvider";

export const HomeTime = () => {
  const visitor = useVisitor();

  if (!visitor)
    return <span className="invisible font-mono text-sm">00:00</span>;
  if (visitor.isStandard) {
    return <span className="font-mono text-sm">{visitor.homeTime}</span>;
  }

  return (
    <BasedOn
      reason={visitor.hasPickedFormat ? "format-picked" : "format"}
      className="font-mono text-sm text-text-primary underline decoration-visit decoration-dotted decoration-2 underline-offset-[5px]"
    >
      {visitor.homeTime}
    </BasedOn>
  );
};
