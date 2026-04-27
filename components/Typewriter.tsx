"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  text: string[];
  /** ms per character typed */
  speed?: number;
  /** ms to hold a fully-typed phrase before deleting */
  waitTime?: number;
  /** ms per character deleted */
  deleteSpeed?: number;
  /** character used for the blinking cursor */
  cursorChar?: string;
  /** className applied to the visible typed text */
  className?: string;
  /** className applied to the cursor span */
  cursorClassName?: string;
};

type Phase = "typing" | "holding" | "deleting";

/**
 * Rotates through a list of phrases with a typewriter effect.
 * Drop-in for the requested API:
 *
 *   <Typewriter
 *     text={["eco-friendly", "stronger", ...]}
 *     speed={75}
 *     waitTime={1600}
 *     deleteSpeed={35}
 *     cursorChar="|"
 *   />
 *
 * Reserves vertical line height with the longest phrase so the
 * surrounding layout doesn't jump as it cycles.
 */
export default function Typewriter({
  text,
  speed = 75,
  waitTime = 1600,
  deleteSpeed = 35,
  cursorChar = "|",
  className = "",
  cursorClassName = ""
}: Props) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (text.length === 0) return;
    const phrase = text[phraseIndex] ?? "";

    if (phase === "typing") {
      if (charIndex < phrase.length) {
        timerRef.current = setTimeout(
          () => setCharIndex((c) => c + 1),
          speed
        );
      } else {
        timerRef.current = setTimeout(() => setPhase("deleting"), waitTime);
      }
    } else if (phase === "deleting") {
      if (charIndex > 0) {
        timerRef.current = setTimeout(
          () => setCharIndex((c) => c - 1),
          deleteSpeed
        );
      } else {
        setPhase("typing");
        setPhraseIndex((i) => (i + 1) % text.length);
      }
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [charIndex, phase, phraseIndex, text, speed, deleteSpeed, waitTime]);

  const phrase = text[phraseIndex] ?? "";
  const visible = phrase.slice(0, charIndex);
  const longest = text.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <span className="relative inline-block">
      {/* Reserved width — the longest phrase, invisible — keeps layout stable */}
      <span aria-hidden className="invisible whitespace-pre">
        {longest}
      </span>
      {/* Visible typed text */}
      <span
        aria-live="polite"
        className={`absolute inset-0 whitespace-pre ${className}`}
      >
        {visible}
        <span
          aria-hidden
          className={`cursor-blink ml-[2px] inline-block ${cursorClassName}`}
        >
          {cursorChar}
        </span>
      </span>
    </span>
  );
}
