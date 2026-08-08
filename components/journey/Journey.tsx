"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  GATE_LENGTH,
  SCENE_LENGTH,
  TRANSITION_LENGTH,
  STOPS,
  type Enter,
} from "@/lib/journey";
import { setActiveStop } from "@/lib/journeyState";
import GateLayer from "./GateLayer";
import Flash from "./Flash";
import SceneLayer from "./SceneLayer";

gsap.registerPlugin(ScrollTrigger);

/** Where a scene waits before it slides in. */
function offscreen(enter: Enter) {
  switch (enter) {
    case "left":
      return { xPercent: -100, yPercent: 0 };
    case "right":
      return { xPercent: 100, yPercent: 0 };
    case "top":
      return { xPercent: 0, yPercent: -100 };
    default:
      return { xPercent: 0, yPercent: 100 };
  }
}

/** Total scroll runway, in viewports. */
const TOTAL = GATE_LENGTH + TRANSITION_LENGTH + STOPS.length * SCENE_LENGTH;

/** Viewports → position on the master timeline. */
const at = (viewports: number) => viewports / TOTAL;

/**
 * The whole site: gate, interstitial and six scenes, all in ONE pinned stage.
 *
 * Everything shares a single sticky viewport and stacks by z-index, each layer
 * sliding over the one before it. Giving the gate and the journey their own
 * sticky sections looked fine in isolation but produced a visible seam at the
 * handoff — you could see the next location arriving underneath while the last
 * one was still leaving. Stacking removes that by construction: a layer is
 * never uncovered, because the next one covers it.
 */
export default function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sceneStart = GATE_LENGTH + TRANSITION_LENGTH;

    const context = gsap.context(() => {
      const q = gsap.utils.selector(element);

      // Which scene is on screen — needed for the nav and the speech bubbles,
      // so this runs whatever the motion preference.
      STOPS.forEach((_, i) => {
        const from = sceneStart + i * SCENE_LENGTH;
        ScrollTrigger.create({
          trigger: element,
          start: () => `top+=${from * window.innerHeight - 1} top`,
          end: () => `top+=${(from + SCENE_LENGTH) * window.innerHeight - 1} top`,
          onToggle: ({ isActive }) => isActive && setActive(i),
        });
      });

      if (reduced) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: element,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
        },
      });

      // ── Stepping through the gate ────────────────────────────────────────
      //
      // Push the camera through the opening, bloom, and clear to find the
      // society already around you. The first scene does NOT slide in: sliding
      // it meant you watched the next location creep up from the bottom edge
      // while still standing at the gate.
      const bloomPeak = GATE_LENGTH + TRANSITION_LENGTH * 0.42;

      timeline.fromTo(
        q("[data-gate-zoom]"),
        { scale: 1 },
        { scale: 1.55, ease: "power2.in", duration: at(TRANSITION_LENGTH * 0.6) },
        at(GATE_LENGTH * 0.9),
      );

      timeline.fromTo(
        q("[data-flash]"),
        { opacity: 0 },
        { opacity: 0.92, ease: "power2.in", duration: at(TRANSITION_LENGTH * 0.42) },
        at(GATE_LENGTH),
      );

      timeline.to(
        q("[data-flash]"),
        { opacity: 0, ease: "power2.out", duration: at(TRANSITION_LENGTH * 0.58) },
        at(bloomPeak),
      );

      STOPS.forEach((stop, i) => {
        const from = sceneStart + i * SCENE_LENGTH;
        const scene = q(`[data-scene="${i}"]`);
        const inner = (sel: string) => q(`[data-scene="${i}"] ${sel}`);

        if (i === 0) {
          // Already in position behind the bloom — it appears, it doesn't
          // arrive. The scale settle is what gives the arrival its punch.
          timeline.fromTo(
            scene,
            { opacity: 0, scale: 1.18 },
            { opacity: 1, ease: "none", duration: at(0.01) },
            at(bloomPeak),
          );
          timeline.to(
            scene,
            { scale: 1, ease: "power2.out", duration: at(SCENE_LENGTH * 0.45) },
            at(bloomPeak),
          );
        } else {
          // Slide in over whatever is beneath.
          timeline.fromTo(
            scene,
            offscreen(stop.enter),
            {
              xPercent: 0,
              yPercent: 0,
              ease: "power2.inOut",
              duration: at(SCENE_LENGTH * 0.42),
            },
            at(from),
          );
        }

        // Slow push for as long as the scene is on screen. Starting
        // over-scaled means an edge can never creep into frame.
        timeline.fromTo(
          inner("[data-backdrop]"),
          { scale: 1.18 },
          { scale: 1.03, ease: "none", duration: at(SCENE_LENGTH) },
          at(from),
        );

        // Foreground travels several times further than the backdrop. That
        // ratio is the depth cue.
        inner("[data-prop]").forEach((prop) => {
          const depth = Number((prop as HTMLElement).dataset.depth ?? 2);
          timeline.fromTo(
            prop,
            { yPercent: -6 * depth, xPercent: -2 * depth },
            {
              yPercent: 6 * depth,
              xPercent: 2 * depth,
              ease: "none",
              duration: at(SCENE_LENGTH),
            },
            at(from),
          );
        });

        timeline.fromTo(
          inner("[data-character]"),
          { yPercent: 16, opacity: 0, scale: 0.96 },
          {
            yPercent: 0,
            opacity: 1,
            scale: 1,
            ease: "power3.out",
            duration: at(SCENE_LENGTH * 0.3),
          },
          at(from + SCENE_LENGTH * 0.28),
        );

        timeline.fromTo(
          inner("[data-caption]"),
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            duration: at(SCENE_LENGTH * 0.25),
          },
          at(from + SCENE_LENGTH * 0.34),
        );
      });
    }, element);

    return () => context.revert();
  }, []);

  useEffect(() => {
    setActiveStop(active);
  }, [active]);

  return (
    <div
      ref={root}
      style={{ height: `${TOTAL * 100}vh` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-gokul-ink">
        <GateLayer rootRef={root} />

        {STOPS.map((stop, i) => (
          <SceneLayer
            key={stop.id}
            stop={stop}
            index={i}
            active={active === i}
            // Above the gate (0).
            z={1 + i}
          />
        ))}

        {/* Above everything — it's the thing you step through. */}
        <Flash />
      </div>
    </div>
  );
}
