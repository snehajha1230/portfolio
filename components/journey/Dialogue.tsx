"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Reveal, Script } from "@/lib/dialogue";
import ContentPanel from "./ContentPanel";

const TYPE_MS = 22;

/** Reveals text a character at a time; click anywhere to jump to the end. */
function useTypewriter(text: string, enabled: boolean) {
  const [count, setCount] = useState(0);
  const [seen, setSeen] = useState(text);

  // Reset during render when the line changes — the sanctioned way to adjust
  // state from props. Doing it in an effect costs an extra render pass and
  // flashes the previous line's tail.
  if (seen !== text) {
    setSeen(text);
    setCount(0);
  }

  useEffect(() => {
    if (!enabled) return;
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          window.clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, TYPE_MS);
    return () => window.clearInterval(id);
  }, [text, enabled]);

  const shown = enabled ? text.slice(0, count) : text;
  return [shown, () => setCount(text.length)] as const;
}

type Props = {
  script: Script;
  onClose: () => void;
  /** Lets the scene react — the classroom writes skills on its own board. */
  onReveal?: (reveal: Reveal | null) => void;
  presentedInScene?: boolean;
};

export default function Dialogue({
  script,
  onClose,
  onReveal,
  presentedInScene,
}: Props) {
  const reduced = useReducedMotion();
  const [nodeId, setNodeId] = useState(script.start);
  const node = script.nodes[nodeId];
  const [shown, finish] = useTypewriter(node.text, !reduced);
  const panel = useRef<HTMLDivElement>(null);
  const done = shown.length >= node.text.length;

  const reveal = node.reveal ?? null;
  useEffect(() => {
    onReveal?.(reveal);
  }, [reveal, onReveal]);

  // Esc closes, and focus moves in so the conversation is keyboard-operable.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    panel.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="pointer-events-auto fixed inset-x-0 bottom-0 z-50 flex justify-center p-4 sm:p-6"
      initial={reduced ? false : { y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={reduced ? undefined : { y: 40, opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-label={`Conversation with ${script.speaker}`}
        onClick={finish}
        className="max-h-[70vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-gokul-ink/95 p-6 shadow-[0_-20px_60px_rgba(43,33,24,0.5)] ring-1 ring-gokul-cream/10 backdrop-blur-md focus:outline-none sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="font-display text-sm tracking-[0.2em] text-gokul-mustard uppercase">
            {script.speaker}
          </p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="rounded-full px-2 py-0.5 text-xs text-gokul-cream/60 transition-colors hover:text-gokul-cream focus-visible:outline-2 focus-visible:outline-gokul-mustard"
          >
            Close · Esc
          </button>
        </div>

        {/* Announced as one unit once typing settles, not character by character. */}
        <p
          aria-live="polite"
          className="mt-3 text-base leading-relaxed text-gokul-cream sm:text-lg"
        >
          {shown}
          {!done ? (
            <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-gokul-mustard align-middle" />
          ) : null}
        </p>

        {node.reveal && done ? (
          <ContentPanel
            reveal={node.reveal}
            presentedInScene={presentedInScene}
          />
        ) : null}

        {done ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {node.choices?.length ? (
              node.choices.map((choice) => (
                <button
                  key={choice.label}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setNodeId(choice.to);
                  }}
                  className="font-display rounded-full bg-gokul-cream/10 px-4 py-2 text-sm text-gokul-cream transition-colors hover:bg-gokul-mustard hover:text-gokul-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gokul-mustard"
                >
                  {choice.label}
                </button>
              ))
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className="font-display rounded-full bg-gokul-mustard px-4 py-2 text-sm font-bold text-gokul-ink"
              >
                Keep walking →
              </button>
            )}
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}

/** Floating prompt above a character, before you engage. */
export function SpeechBubble({
  script,
  onOpen,
}: {
  script: Script;
  onOpen: () => void;
}) {
  const reduced = useReducedMotion();

  return (
    <AnimatePresence>
      <motion.button
        type="button"
        onClick={onOpen}
        initial={reduced ? false : { y: 12, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1], delay: 0.5 }}
        className="pointer-events-auto group relative max-w-[16rem] rounded-2xl rounded-bl-sm bg-gokul-cream px-4 py-3 text-left shadow-[0_12px_28px_rgba(43,33,24,0.45)] transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gokul-mustard"
      >
        <span className="font-display block text-[0.6rem] tracking-[0.2em] text-gokul-terracotta uppercase">
          {script.speaker}
        </span>
        <span className="mt-1 block text-sm leading-snug font-medium text-gokul-ink">
          {script.greeting}
        </span>
        <span className="font-display mt-2 inline-block text-xs font-bold text-gokul-terracotta">
          {script.cue} →
        </span>
        {/* Tail, pointing down at whoever is speaking. */}
        <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-gokul-cream" />
      </motion.button>
    </AnimatePresence>
  );
}
