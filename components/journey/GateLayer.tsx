"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GATE_LENGTH } from "@/lib/journey";
import { profile } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 60;
const frameSrc = (i: number) =>
  `/frames/gate/frame_${String(i).padStart(4, "0")}.webp`;

/**
 * The gate, as the bottom layer of the journey stage.
 *
 * Scroll down and it swings open frame by frame; scroll back up and it closes.
 * That reversibility is free — a scrubbed timeline is bidirectional by nature —
 * and it's what makes the gate feel like an object you're pushing rather than a
 * video that plays at you.
 *
 * Reuses the 60-frame sequence from Phase 2, the one asset that survived the 3D
 * detour.
 */
export default function GateLayer({
  rootRef,
}: {
  rootRef: RefObject<HTMLDivElement | null>;
}) {
  const image = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(0);

  // Preload every frame before wiring the scrub. Scrubbing a half-loaded
  // sequence flickers, and this is the first thing anyone sees.
  useEffect(() => {
    let cancelled = false;
    let done = 0;

    const images = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const img = new window.Image();
      let counted = false;

      const tick = () => {
        if (cancelled || counted) return;
        counted = true;
        done += 1;
        setLoaded(done);
        if (done === FRAME_COUNT) setReady(true);
      };

      // Handlers BEFORE src: a cached frame fires `load` before we're
      // listening, and the counter never reaches 60 on a second visit.
      // `complete` covers a synchronous resolve.
      img.onload = tick;
      img.onerror = tick;
      img.src = frameSrc(i + 1);
      if (img.complete) tick();

      return img;
    });

    return () => {
      cancelled = true;
      images.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const element = rootRef.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (image.current) image.current.src = frameSrc(FRAME_COUNT);
      return;
    }

    const context = gsap.context(() => {
      const state = { frame: 1 };

      // Swap the src straight on the element rather than through state — this
      // updates on nearly every scroll frame, and React would re-render the
      // whole tree each time.
      gsap.to(state, {
        frame: FRAME_COUNT,
        ease: "none",
        snap: { frame: 1 },
        scrollTrigger: {
          trigger: element,
          start: "top top",
          end: () => `top+=${GATE_LENGTH * window.innerHeight} top`,
          scrub: 0.4,
        },
        onUpdate: () => {
          if (image.current) image.current.src = frameSrc(Math.round(state.frame));
        },
      });

      // Title clears out as the gate opens, so it never fights the courtyard.
      gsap.to("[data-gate-title]", {
        opacity: 0,
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top top",
          end: () => `top+=${GATE_LENGTH * 0.62 * window.innerHeight} top`,
          scrub: 0.4,
        },
      });
    }, element);

    return () => context.revert();
  }, [ready, rootRef]);

  const progress = Math.round((loaded / FRAME_COUNT) * 100);

  return (
    <div className="absolute inset-0" style={{ zIndex: 0 }}>
      {/* Wrapper exists so the master timeline can push the camera through the
          opening once the gate is wide — the zoom is what makes the arrival
          feel like walking in rather than cutting to a new picture. */}
      <div data-gate-zoom className="absolute inset-0 will-change-transform">
        {/* Plain img: the src changes on nearly every scroll frame, and
            next/image would add an optimiser round trip per frame. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={image}
          src={frameSrc(1)}
          alt="The gates of Gokuldham Society"
          className="absolute inset-0 h-full w-full scale-105 object-cover"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-gokul-ink via-transparent to-gokul-ink/55"
      />

      {!ready ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gokul-ink/85">
          <p className="font-display text-sm tracking-[0.3em] text-gokul-cream/70 uppercase">
            Reaching the gate…
          </p>
          <div className="h-1 w-48 overflow-hidden rounded-full bg-gokul-cream/15">
            <div
              className="h-full rounded-full bg-gokul-mustard transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      ) : null}

      <div
        data-gate-title
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <p className="font-display text-xs tracking-[0.36em] text-gokul-mustard uppercase sm:text-sm">
          Gokuldham Society
        </p>

        <h1 className="font-display mt-3 text-5xl leading-[0.95] font-extrabold tracking-tight text-gokul-cream drop-shadow-[0_6px_24px_rgba(43,33,24,0.85)] sm:text-7xl lg:text-8xl">
          {profile.name}
        </h1>

        <p className="mt-4 max-w-md text-sm text-gokul-cream/80 sm:text-base">
          {profile.role} — {profile.location}
        </p>

        <p className="font-display mt-10 animate-[breathe_3s_ease-in-out_infinite] text-[0.7rem] tracking-[0.28em] text-gokul-cream/60 uppercase">
          Scroll to open the gate ↓
        </p>
      </div>
    </div>
  );
}
