"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skills } from "@/lib/content";

/**
 * Skills written on Bhide's blackboard in chalk, rather than listed in a panel.
 *
 * The scene already contains the right surface — using it is the difference
 * between a themed site and a site where the theme does the work.
 *
 * Positioned as a percentage of the stage. These four numbers are the ones to
 * nudge if the board sits differently at your aspect ratio: the backdrop is
 * `object-cover`, so the crop shifts with the viewport.
 */
const BOARD = { left: "23%", top: "3%", width: "52%", height: "52%" };

/** Chalk is never perfectly level. */
const TILT = [-0.5, 0.4, -0.3, 0.6, -0.4, 0.3];

export default function ChalkBoard() {
  const reduced = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute z-20"
      style={BOARD}
      aria-hidden="true"
    >
      <div className="flex h-full flex-col justify-center gap-[3.2%] px-[5%]">
        {skills.map((group, i) => (
          <motion.div
            key={group.category}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.15 + i * 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ rotate: `${TILT[i % TILT.length]}deg` }}
          >
            <p
              className="font-display text-[clamp(0.55rem,0.95vw,1.05rem)] leading-none tracking-[0.12em] text-[#EDE7D6]/60 uppercase"
              style={{ textShadow: "0 0 6px rgba(237,231,214,0.25)" }}
            >
              {group.category}
            </p>
            <p
              className="font-display mt-[0.4em] text-[clamp(0.8rem,1.6vw,1.85rem)] leading-tight font-bold text-[#F6F2E4]"
              style={{ textShadow: "0 0 9px rgba(246,242,228,0.4)" }}
            >
              {group.items.join("  ·  ")}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Chalk dust — sells that this was written, not printed. */}
      <div
        className="absolute inset-0 opacity-[0.07] mix-blend-screen"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, white 0.5px, transparent 1px), radial-gradient(circle at 70% 65%, white 0.5px, transparent 1px)",
          backgroundSize: "7px 7px, 11px 11px",
        }}
      />
    </div>
  );
}
