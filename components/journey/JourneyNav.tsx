"use client";

import {
  STOPS,
  SCENE_LENGTH,
  GATE_LENGTH,
  TRANSITION_LENGTH,
} from "@/lib/journey";
import { useActiveStop } from "@/lib/journeyState";

/**
 * Scene indicator and jump-to. Real navigation, not a dev readout — a visitor
 * who wants the projects should never have to walk the whole society.
 */
export default function JourneyNav() {
  const active = useActiveStop();

  const goTo = (index: number) => {
    // Past the gate and the interstitial, then just inside the scene so its
    // entrance has finished playing.
    const viewports =
      GATE_LENGTH + TRANSITION_LENGTH + index * SCENE_LENGTH + 0.55;
    window.scrollTo({ top: viewports * window.innerHeight, behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Journey"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 md:block"
    >
      <ul className="flex flex-col gap-3">
        {STOPS.map((stop, i) => (
          <li key={stop.id}>
            <button
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === active ? "true" : undefined}
              className="group flex items-center gap-3 focus:outline-none"
            >
              <span className="font-display rounded-full bg-gokul-ink/80 px-3 py-1 text-xs text-gokul-cream opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {stop.label}
              </span>
              <span
                className={`block h-2.5 w-2.5 rounded-full ring-2 transition-all ${
                  i === active
                    ? "scale-125 bg-gokul-mustard ring-gokul-mustard/40"
                    : "bg-gokul-cream/40 ring-transparent group-hover:bg-gokul-cream/80 group-focus-visible:ring-gokul-cream"
                }`}
              />
              <span className="sr-only">{stop.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
