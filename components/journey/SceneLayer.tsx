"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Stop } from "@/lib/journey";
import { SCRIPTS, type Reveal } from "@/lib/dialogue";
import { sizeOf } from "@/lib/assetSizes";
import Dialogue, { SpeechBubble } from "./Dialogue";
import ChalkBoard from "./ChalkBoard";

const SIDE_CLASS: Record<string, string> = {
  left: "left-[3%] sm:left-[8%]",
  right: "right-[3%] sm:right-[8%]",
  center: "left-1/2 -translate-x-1/2",
};

type Props = { stop: Stop; index: number; active: boolean; z: number };

/**
 * One scene. Purely presentational — Journey owns the scroll timeline and
 * drives everything here through `data-` hooks.
 *
 * Absolutely positioned and stacked: scene N+1 has a higher z-index and slides
 * over scene N, so no scene is ever left uncovered.
 */
export default function SceneLayer({ stop, index, active, z }: Props) {
  const layer = useRef<HTMLDivElement>(null);
  const [talking, setTalking] = useState(false);
  const [reveal, setReveal] = useState<Reveal | null>(null);
  const [poked, setPoked] = useState<number | null>(null);
  const script = SCRIPTS[stop.id];

  const onBoard = stop.id === "class" && reveal === "skills";

  // Close the conversation when the visitor walks on. Adjusted during render
  // rather than in an effect — an effect costs an extra pass, so the dialogue
  // of a scene you've already left flashes on screen for a frame.
  const [wasActive, setWasActive] = useState(active);
  if (wasActive !== active) {
    setWasActive(active);
    if (!active) {
      setTalking(false);
      setReveal(null);
    }
  }

  // Pointer parallax, eased on an animation frame rather than by a CSS
  // transition — a transition restarts on every pointer event, so fast
  // movement stutters. Only the scene on screen bothers to run it.
  useEffect(() => {
    const element = layer.current;
    if (!element || !active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      targetX = (event.clientX - rect.left - rect.width / 2) / rect.width;
      targetY = (event.clientY - rect.top - rect.height / 2) / rect.height;
    };

    const tick = () => {
      x += (targetX - x) * 0.07;
      y += (targetY - y) * 0.07;
      element.style.setProperty("--px", x.toFixed(4));
      element.style.setProperty("--py", y.toFixed(4));
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [active]);

  const character = stop.character;
  const quip = poked !== null ? stop.props[poked]?.quip : undefined;
  // The resident reacts to what you poked — the object doesn't talk.
  const pose =
    character && (talking || quip) ? character.active : character?.idle;

  return (
    <div
      ref={layer}
      data-scene={index}
      aria-label={stop.label}
      role="group"
      className="absolute inset-0 overflow-hidden bg-gokul-ink [--px:0] [--py:0]"
      style={{ zIndex: z }}
    >
      <div
        data-backdrop
        className="absolute inset-0 will-change-transform"
        style={{ translate: "calc(var(--px) * -26px) calc(var(--py) * -18px)" }}
      >
        <Image
          src={stop.backdrop}
          alt=""
          fill
          priority={index === 0}
          sizes="100vw"
          className="scale-105 object-cover"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 mix-blend-multiply"
        style={{ backgroundColor: stop.tint, opacity: stop.tintOpacity }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 45%, transparent 42%, rgba(43,33,24,0.5) 100%)",
        }}
      />

      {onBoard ? <ChalkBoard /> : null}

      {stop.props.map((prop, i) => (
        <div
          key={`${stop.id}-prop-${i}`}
          data-prop
          data-depth={prop.depth}
          className={`absolute bottom-0 will-change-transform ${
            prop.side === "left" ? "left-0" : "right-0"
          } ${prop.quip ? "" : "pointer-events-none"}`}
          style={{
            height: `${prop.size}vh`,
            [prop.side === "left" ? "marginLeft" : "marginRight"]: `${prop.inset ?? 0}%`,
            // Closer objects swing further — that ratio is the depth cue.
            translate: `calc(var(--px) * ${-22 * prop.depth}px) calc(var(--py) * ${-13 * prop.depth}px)`,
          }}
          onPointerEnter={prop.quip ? () => setPoked(i) : undefined}
          onPointerLeave={prop.quip ? () => setPoked(null) : undefined}
        >
          <Image
            src={prop.src}
            alt=""
            width={sizeOf(prop.src)[0]}
            height={sizeOf(prop.src)[1]}
            sizes="40vw"
            className={`h-full w-auto drop-shadow-[0_18px_28px_rgba(43,33,24,0.45)] transition-transform duration-300 ${
              prop.quip ? "cursor-help hover:-translate-y-2 hover:scale-[1.04]" : ""
            }`}
          />

        </div>
      ))}

      {character && pose ? (
        <div
          data-character
          className={`absolute bottom-[5%] will-change-transform ${SIDE_CLASS[character.side]}`}
          style={{
            height: `${character.size}vh`,
            translate: "calc(var(--px) * -46px) calc(var(--py) * -24px)",
          }}
        >
          {/* Contact shadow — the sheets are lit in a studio with no ground
              contact, so without this they read as stickers. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-2 mx-auto h-6 w-[70%] rounded-[100%] bg-gokul-ink/45 blur-md"
          />
          <Image
            src={pose}
            alt=""
            width={sizeOf(pose)[0]}
            height={sizeOf(pose)[1]}
            sizes="60vw"
            className="animate-[breathe_5s_ease-in-out_infinite] relative h-full w-auto drop-shadow-[0_26px_36px_rgba(43,33,24,0.5)]"
          />

          {/* Both bubbles hang here — fully ABOVE the character, never across
              them. Anchored to the side, a bubble covered whoever was speaking. */}
          {script && active && !talking ? (
            <div
              className={`absolute bottom-full mb-4 ${
                character.side === "right"
                  ? "right-0"
                  : character.side === "left"
                    ? "left-0"
                    : "left-1/2 -translate-x-1/2"
              }`}
            >
              <AnimatePresence mode="wait">
                {quip ? (
                  <motion.p
                    key={`quip-${poked}`}
                    initial={{ opacity: 0, y: 10, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.26, ease: [0.34, 1.56, 0.64, 1] }}
                    className="relative w-max max-w-[15rem] rounded-2xl bg-gokul-cream px-4 py-3 text-sm leading-snug font-medium text-gokul-ink shadow-[0_12px_28px_rgba(43,33,24,0.45)]"
                  >
                    <span className="font-display block text-[0.55rem] tracking-[0.2em] text-gokul-terracotta uppercase">
                      {script.speaker}
                    </span>
                    {quip}
                    <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-gokul-cream" />
                  </motion.p>
                ) : (
                  <motion.div key="greeting">
                    <SpeechBubble
                      script={script}
                      onOpen={() => setTalking(true)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : null}
        </div>
      ) : null}

      <div
        data-caption
        className="pointer-events-none absolute bottom-[8%] left-[4%] max-w-[min(26rem,74vw)] sm:left-[8%]"
      >
        <div className="rounded-2xl bg-gokul-ink/85 px-6 py-5 backdrop-blur-sm">
          <p className="font-display text-[0.68rem] tracking-[0.28em] text-gokul-mustard uppercase">
            {stop.caption}
          </p>
          <h2 className="font-display mt-1 text-2xl leading-tight font-extrabold text-gokul-cream sm:text-3xl">
            {stop.label}
          </h2>
        </div>
      </div>

      <AnimatePresence>
        {talking && script ? (
          <Dialogue
            script={script}
            onClose={() => setTalking(false)}
            onReveal={setReveal}
            presentedInScene={stop.id === "class"}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
