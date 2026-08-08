import { useSyncExternalStore } from "react";

/** Which scene is currently on screen. Changes rarely, so plain subscription. */

type Listener = () => void;
const listeners = new Set<Listener>();

let activeStop = 0;

export function setActiveStop(index: number) {
  if (index === activeStop) return;
  activeStop = index;
  listeners.forEach((l) => l());
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => activeStop;
const getServerSnapshot = () => 0;

export function useActiveStop() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
