"use client";

/**
 * The moment of stepping through the gate.
 *
 * A warm bloom that spikes as the camera pushes through the opening and clears
 * to reveal the society already around you. Replaces an "Entering Gokuldham"
 * title card, which announced the arrival instead of letting you feel it — and
 * left the next scene visibly creeping up from underneath.
 *
 * Driven by the scrubbed master timeline, so it is paced by the visitor's own
 * scrolling. It never strobes, and reduced motion skips it entirely.
 */
export default function Flash() {
  return (
    <div
      data-flash
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-0"
      style={{
        zIndex: 50,
        background:
          "radial-gradient(circle at 50% 52%, #FDF6E9 0%, #F3E2C0 45%, #E8A93A 100%)",
      }}
    />
  );
}
