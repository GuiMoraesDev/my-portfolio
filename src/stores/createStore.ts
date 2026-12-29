import { useSyncExternalStore } from "react";

type StoreOptions<State> = { initial: State; storageKey?: string };

const readSaved = <State>(storageKey: string): Partial<State> => {
  try {
    return JSON.parse(localStorage.getItem(storageKey) ?? "{}");
  } catch {
    return {};
  }
};

const save = ({
  storageKey,
  state,
}: {
  storageKey: string;
  state: unknown;
}) => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    return;
  }
};

export const createStore = <State extends object>({
  initial,
  storageKey,
}: StoreOptions<State>) => {
  const listeners = new Set<() => void>();
  let state = initial;
  let isLoaded = !storageKey;

  const get = () => {
    if (!isLoaded && storageKey && typeof window !== "undefined") {
      isLoaded = true;
      state = { ...initial, ...readSaved<State>(storageKey) };
    }
    return state;
  };

  const set = (changes: Partial<State>) => {
    state = { ...get(), ...changes };
    if (storageKey) save({ storageKey, state });
    listeners.forEach((notify) => notify());
  };

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  return { initial, get, set, subscribe };
};

export const useStore = <State extends object>({
  subscribe,
  get,
  initial,
}: ReturnType<typeof createStore<State>>) =>
  useSyncExternalStore(subscribe, get, () => initial);
