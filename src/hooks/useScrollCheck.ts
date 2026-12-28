import { useSyncExternalStore } from "react";

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
};

export const isPageScrolled = () => window.scrollY > 48;

export const useScrollCheck = (check: () => boolean) =>
  useSyncExternalStore(subscribeToScroll, check, () => false);
