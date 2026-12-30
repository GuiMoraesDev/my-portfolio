import { type RefObject, useEffect, useState } from "react";

import { stageStore } from "@/stores/stage";

type UseFoldAtFooterOptions = {
  isReady: boolean;
  criaRef: RefObject<HTMLButtonElement | null>;
};

export const useFoldAtFooter = ({
  isReady,
  criaRef,
}: UseFoldAtFooterOptions) => {
  const [isFolded, setIsFolded] = useState(false);

  useEffect(() => {
    const footer = document.getElementById("contact");
    if (!isReady || !footer) return;

    const fold = () => {
      const cria = criaRef.current;
      if (cria?.parentElement?.contains(document.activeElement)) {
        cria.focus({ preventScroll: true });
      }
      stageStore.set({ news: null });
      setIsFolded(true);
    };

    const observer = new IntersectionObserver(([{ isIntersecting }]) =>
      isIntersecting ? fold() : setIsFolded(false),
    );
    observer.observe(footer);
    footer.addEventListener("focusin", fold);

    return () => {
      observer.disconnect();
      footer.removeEventListener("focusin", fold);
    };
  }, [isReady, criaRef]);

  return { isFolded, unfold: () => setIsFolded(false) };
};
