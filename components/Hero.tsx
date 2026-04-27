"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion
} from "framer-motion";
import Typewriter from "./Typewriter";

const ROTATING_PHRASES = [
  "eco-friendly",
  "AI-engineered",
  "stronger",
  "more resilient",
  "more affordable",
  "built in 30 days",
  "carved from the earth",
  "built to endure"
];

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const [videoReady, setVideoReady] = useState(false);

  // Parallax: video drifts up + scales as the page scrolls past the hero.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55, 0.9], [1, 1, 0]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || reduceMotion) return;
    const tryPlay = () => v.play().catch(() => {});
    if (v.readyState >= 2) tryPlay();
    else v.addEventListener("loadeddata", tryPlay, { once: true });
  }, [reduceMotion]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative min-h-screen flex items-center bg-coal overflow-hidden"
    >
      {/* ───── Background video — parallaxes as page scrolls ───── */}
      <motion.div
        aria-hidden
        style={{ y: videoY, scale: videoScale }}
        className="absolute inset-0 will-change-transform"
      >
        <video
          ref={videoRef}
          src="/video/hero.mp4"
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
      </motion.div>

      {/* ───── Legibility & brand-tint stack ─────
          1. Charcoal multiply — darkens the video globally so cream type pops.
          2. Warm gold/amber wash from upper-right — keeps brand palette.
          3. Left-anchored content scrim — guarantees headline legibility.
          4. Bottom fade to limestone — clean handoff to the Stats Bar.
          5. Faint stone grain — texture continuity. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-charcoal/55 pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 88% 18%, rgba(184, 146, 74, 0.30) 0%, transparent 45%), radial-gradient(circle at 12% 82%, rgba(42, 40, 35, 0.55) 0%, transparent 55%)"
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(42, 40, 35, 0.65) 0%, rgba(42, 40, 35, 0.45) 35%, rgba(42, 40, 35, 0.15) 65%, rgba(42, 40, 35, 0.05) 100%)"
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-48 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(232, 225, 212, 0) 0%, rgba(232, 225, 212, 0.4) 55%, rgba(232, 225, 212, 0.98) 100%)"
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-stone-grain opacity-25 mix-blend-multiply pointer-events-none"
      />

      {/* Thin gold hairline framing — horizontal */}
      <div className="absolute inset-x-6 top-24 h-px bg-gold/50 md:inset-x-12 z-10" />
      <div className="absolute inset-x-6 bottom-10 h-px bg-gold/50 md:inset-x-12 z-10" />

      {/* Brass-spine vertical hairlines — recurring brand motif */}
      <div
        aria-hidden
        className="hidden md:block absolute top-24 bottom-10 left-12 w-px z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(184,146,74,0) 0%, rgba(184,146,74,0.65) 12%, rgba(184,146,74,0.65) 88%, rgba(184,146,74,0) 100%)"
        }}
      />
      <div
        aria-hidden
        className="hidden md:block absolute top-24 bottom-10 right-12 w-px z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(184,146,74,0) 0%, rgba(184,146,74,0.65) 12%, rgba(184,146,74,0.65) 88%, rgba(184,146,74,0) 100%)"
        }}
      />

      {/* ───── Content ───── */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-mono relative z-10 pt-36 pb-32 md:pt-44 md:pb-40"
      >
        <motion.span
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="block font-sans text-[11px] uppercase tracking-widest text-gold"
        >
          First in the Carolinas
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="font-display display-tight text-limestone mt-6 text-[44px] sm:text-6xl md:text-7xl lg:text-[88px] leading-[0.98]"
          style={{
            textShadow:
              "0 1px 0 rgba(0,0,0,0.45), 0 6px 36px rgba(0,0,0,0.55)"
          }}
        >
          <span className="block">Homes that are</span>
          <span className="block mt-2 md:mt-3">
            <Typewriter
              text={ROTATING_PHRASES}
              speed={75}
              waitTime={1600}
              deleteSpeed={35}
              cursorChar="|"
              className="font-display italic font-medium text-gold"
              cursorClassName="text-gold/80 font-light not-italic"
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
          className="mt-6 font-display italic text-limestone/75 text-base md:text-lg"
        >
          One material. One machine. One monolithic home.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.32 }}
          className="mt-8 max-w-2xl font-sans text-base md:text-lg leading-relaxed text-limestone/85"
          style={{ textShadow: "0 1px 12px rgba(0,0,0,0.45)" }}
        >
          3D-printed homes built from North Carolina clay, designed by AI,
          delivered turn-key in under 30 days.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.42 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a href="#reserve" className="btn-gold">
            Design Now &amp; Pre-Order
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center border border-gold px-7 py-4 font-sans text-xs uppercase tracking-widest text-limestone backdrop-blur-sm bg-charcoal/30 transition-colors duration-300 hover:bg-gold/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded-sm"
          >
            See How It Works
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="mt-14 inline-flex items-center gap-3"
        >
          <span className="block h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="font-sans text-[11px] uppercase tracking-widest text-limestone/75">
            Now accepting pre-orders &middot; North Carolina
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
