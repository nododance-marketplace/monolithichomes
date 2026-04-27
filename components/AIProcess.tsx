"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ───────────────────────────────────────────────────────────
   Geometry & data
   ─────────────────────────────────────────────────────────── */

const VB_W = 800;
const VB_H = 600;
const CX = VB_W / 2;
const CY = 300;
const RADIUS = 180;

const NODES: { label: string; angle: number }[] = [
  { label: "Structural", angle: -90 },
  { label: "Plumbing", angle: -60 },
  { label: "Electrical", angle: -30 },
  { label: "Thermal", angle: 0 },
  { label: "Load", angle: 30 },
  { label: "Foundation", angle: 60 },
  { label: "Roof", angle: 90 },
  { label: "HVAC", angle: 120 },
  { label: "Drainage", angle: 150 },
  { label: "Wind", angle: 180 },
  { label: "Seismic", angle: 210 },
  { label: "Code", angle: 240 }
];

const NODE_POS = NODES.map(({ angle }) => {
  const r = (angle * Math.PI) / 180;
  return { x: CX + Math.cos(r) * RADIUS, y: CY + Math.sin(r) * RADIUS };
});

// Connection edges between node indices — ring + hub spokes + a few chords.
const EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6],
  [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 0],
  [0, 3], [0, 6], [0, 9], [3, 6], [3, 9], [6, 9],
  [1, 4], [2, 5], [7, 10], [8, 11]
];

/* ───────────────────────────────────────────────────────────
   Component
   ─────────────────────────────────────────────────────────── */

export default function AIProcess() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [activeAct, setActiveAct] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapRef.current || !stageRef.current) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (reduce || !isDesktop) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const stage = stageRef.current!;

      // === Initial state: hide everything that the timeline will reveal ===
      gsap.set(
        [
          stage.querySelectorAll("[data-act='1']"),
          stage.querySelectorAll("[data-act='2']"),
          stage.querySelectorAll("[data-act='3']"),
          stage.querySelectorAll("[data-caption]")
        ],
        { autoAlpha: 0 }
      );
      gsap.set(stage.querySelectorAll(".node"), { transformOrigin: "center", scale: 0.85 });
      gsap.set(stage.querySelectorAll(".edge, .draw"), { strokeDashoffset: 1 });

      // === Slow ambient pulse on the agent nodes (independent of scrub) ===
      gsap.to(stage.querySelectorAll(".node-glow"), {
        opacity: 0.55,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: { each: 0.12, from: "random" }
      });

      // === Looping pulse waves for Act 2 (visibility gated by act fade) ===
      const pulseRings = stage.querySelectorAll(".pulse-ring");
      pulseRings.forEach((ring, i) => {
        gsap.fromTo(
          ring,
          { attr: { r: 30 }, opacity: 0.6 },
          {
            attr: { r: 280 },
            opacity: 0,
            duration: 2.4,
            repeat: -1,
            delay: i * 0.6,
            ease: "power1.out"
          }
        );
      });

      // === Master timeline scrubbed across the 300vh wrapper ===
      // Timeline length normalized to 3 — Act 1 = [0,1], Act 2 = [1,2], Act 3 = [2,3]
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          onUpdate(self) {
            const p = self.progress;
            if (p < 0.34) setActiveAct(0);
            else if (p < 0.67) setActiveAct(1);
            else setActiveAct(2);
          }
        }
      });

      /* ─── ACT 1 — agent swarm (timeline 0 → 1) ─── */
      tl.to("[data-caption='1']", { autoAlpha: 1, duration: 0.15 }, 0)
        .to("[data-act='1']", { autoAlpha: 1, duration: 0.05 }, 0)
        .to(".node", {
          autoAlpha: 1,
          scale: 1,
          stagger: 0.04,
          duration: 0.4,
          ease: "power2.out"
        }, 0.05)
        .to(".edge", {
          strokeDashoffset: 0,
          stagger: 0.018,
          duration: 0.45,
          ease: "power2.out"
        }, 0.32)
        .to(".node-label", {
          autoAlpha: 1,
          stagger: 0.025,
          duration: 0.3
        }, 0.45)
        .to("[data-caption='1']", { autoAlpha: 0, duration: 0.18 }, 0.85)
        .to("[data-act='1']", { autoAlpha: 0, duration: 0.18 }, 0.9);

      /* ─── ACT 2 — simulations (timeline 1 → 2) ─── */
      tl.to("[data-act='2']", { autoAlpha: 1, duration: 0.05 }, 0.95)
        .to("[data-caption='2']", { autoAlpha: 1, duration: 0.18 }, 1.05)
        .to(".house-stroke", {
          strokeDashoffset: 0,
          stagger: 0.05,
          duration: 0.5,
          ease: "power2.out"
        }, 1.05)
        .to(
          { val: 0 },
          {
            val: 247391,
            duration: 0.85,
            ease: "power2.out",
            onUpdate() {
              if (counterRef.current) {
                const target = this.targets()[0] as { val: number };
                counterRef.current.innerText = Math.floor(target.val).toLocaleString();
              }
            }
          },
          1.15
        )
        // Validation highlights flash through the house structure
        .to(".house-validate", {
          stroke: "#8B6F35",
          strokeWidth: 2.4,
          repeat: 3,
          yoyo: true,
          duration: 0.18,
          stagger: { each: 0.06, from: "random" }
        }, 1.25)
        .to("[data-caption='2']", { autoAlpha: 0, duration: 0.18 }, 1.85)
        .to("[data-act='2']", { autoAlpha: 0, duration: 0.18 }, 1.92);

      /* ─── ACT 3 — CAD file (timeline 2 → 3) ─── */
      tl.to("[data-act='3']", { autoAlpha: 1, duration: 0.05 }, 1.98)
        .to("[data-caption='3']", { autoAlpha: 1, duration: 0.18 }, 2.05)
        .to(".structural-line", {
          strokeDashoffset: 0,
          stagger: 0.03,
          duration: 0.4,
          ease: "power2.out"
        }, 2.05)
        .to(".plumbing-line", {
          strokeDashoffset: 0,
          stagger: 0.03,
          duration: 0.4,
          ease: "power2.out"
        }, 2.3)
        .to(".electrical-line", {
          strokeDashoffset: 0,
          stagger: 0.03,
          duration: 0.4,
          ease: "power2.out"
        }, 2.55)
        .to(".build-ready-badge", {
          autoAlpha: 1,
          scale: 1,
          duration: 0.35,
          ease: "back.out(1.4)"
        }, 2.78);

      // Refresh once fonts/layouts settle
      ScrollTrigger.refresh();
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="the-ai" className="relative bg-limestone">
      {/* Desktop pinned story — 300vh wrapper. display:none on mobile removes it from layout. */}
      <div
        ref={wrapRef}
        className="hidden md:block relative"
        style={{ height: "300vh" }}
      >
        {/* Faint stone grain */}
        <div
          aria-hidden
          className="absolute inset-0 bg-stone-grain opacity-30 pointer-events-none"
        />

        {/* Pinned stage (sticky) */}
        <div
          ref={stageRef}
          className="sticky top-0 h-screen overflow-hidden grain-overlay"
        >
        {/* Heading — top left */}
        <div className="absolute top-28 left-6 md:left-12 z-10 max-w-xl">
          <span className="eyebrow">The AI Process</span>
          <h2 className="mt-5 font-display display-tight text-charcoal text-3xl md:text-5xl lg:text-6xl text-balance">
            Designed by intelligence. <br />
            Engineered for permanence.
          </h2>
        </div>

        {/* Central SVG canvas */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            className="w-[min(90vw,900px)] h-auto"
            aria-hidden
          >
            <defs>
              <marker id="dot" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="6" markerHeight="6">
                <circle cx="3" cy="3" r="2" fill="#B8924A" />
              </marker>
            </defs>

            {/* ───── ACT 1 — Agent swarm ───── */}
            <g data-act="1">
              {/* Edges first (under nodes) */}
              <g className="edges" stroke="#B8924A" strokeWidth="0.9" opacity="0.6">
                {EDGES.map(([a, b], i) => {
                  const p1 = NODE_POS[a];
                  const p2 = NODE_POS[b];
                  return (
                    <line
                      key={`e-${i}`}
                      className="edge"
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      pathLength={1}
                      strokeDasharray="1 1"
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>

              {/* Center anchor */}
              <circle cx={CX} cy={CY} r="3" fill="#B8924A" />

              {/* Nodes */}
              {NODE_POS.map((p, i) => {
                const labelDistance = 36;
                const a = NODES[i].angle;
                const r = (a * Math.PI) / 180;
                const lx = CX + Math.cos(r) * (RADIUS + labelDistance);
                const ly = CY + Math.sin(r) * (RADIUS + labelDistance);
                const anchor =
                  Math.cos(r) > 0.3 ? "start" : Math.cos(r) < -0.3 ? "end" : "middle";
                return (
                  <g key={`n-${i}`}>
                    <circle
                      className="node-glow"
                      cx={p.x}
                      cy={p.y}
                      r="14"
                      fill="#B8924A"
                      opacity="0.18"
                    />
                    <circle
                      className="node"
                      cx={p.x}
                      cy={p.y}
                      r="8"
                      fill="#F5F0E6"
                      stroke="#B8924A"
                      strokeWidth="1.5"
                    />
                    <text
                      className="node-label"
                      x={lx}
                      y={ly + 3}
                      textAnchor={anchor}
                      fill="#2A2823"
                      fontFamily="var(--font-sans)"
                      fontSize="9"
                      letterSpacing="2"
                      style={{ textTransform: "uppercase" }}
                    >
                      {NODES[i].label.toUpperCase()}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* ───── ACT 2 — Simulations ───── */}
            <g data-act="2">
              {/* Pulse rings emanating from house center */}
              <g opacity="0.7">
                <circle className="pulse-ring" cx={CX} cy={CY + 30} r="30" fill="none" stroke="#B8924A" strokeWidth="1" />
                <circle className="pulse-ring" cx={CX} cy={CY + 30} r="30" fill="none" stroke="#B8924A" strokeWidth="1" />
                <circle className="pulse-ring" cx={CX} cy={CY + 30} r="30" fill="none" stroke="#B8924A" strokeWidth="1" />
                <circle className="pulse-ring" cx={CX} cy={CY + 30} r="30" fill="none" stroke="#B8924A" strokeWidth="1" />
              </g>

              {/* House elevation — gold strokes on limestone, blueprint feel */}
              <g
                stroke="#B8924A"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              >
                {/* Roof */}
                <polyline
                  className="house-stroke house-validate draw"
                  points="285,250 400,170 515,250"
                  pathLength={1}
                  strokeDasharray="1 1"
                />
                {/* Walls */}
                <polyline
                  className="house-stroke house-validate draw"
                  points="300,250 300,460 500,460 500,250"
                  pathLength={1}
                  strokeDasharray="1 1"
                />
                {/* Floor */}
                <line
                  className="house-stroke draw"
                  x1="280"
                  y1="460"
                  x2="520"
                  y2="460"
                  pathLength={1}
                  strokeDasharray="1 1"
                />
                {/* Door */}
                <rect
                  className="house-stroke house-validate draw"
                  x="378"
                  y="370"
                  width="44"
                  height="90"
                  pathLength={1}
                  strokeDasharray="1 1"
                />
                {/* Windows */}
                <rect
                  className="house-stroke house-validate draw"
                  x="320"
                  y="295"
                  width="46"
                  height="46"
                  pathLength={1}
                  strokeDasharray="1 1"
                />
                <rect
                  className="house-stroke house-validate draw"
                  x="434"
                  y="295"
                  width="46"
                  height="46"
                  pathLength={1}
                  strokeDasharray="1 1"
                />
                {/* Window mullions */}
                <line
                  className="house-stroke draw"
                  x1="343"
                  y1="295"
                  x2="343"
                  y2="341"
                  pathLength={1}
                  strokeDasharray="1 1"
                />
                <line
                  className="house-stroke draw"
                  x1="320"
                  y1="318"
                  x2="366"
                  y2="318"
                  pathLength={1}
                  strokeDasharray="1 1"
                />
                <line
                  className="house-stroke draw"
                  x1="457"
                  y1="295"
                  x2="457"
                  y2="341"
                  pathLength={1}
                  strokeDasharray="1 1"
                />
                <line
                  className="house-stroke draw"
                  x1="434"
                  y1="318"
                  x2="480"
                  y2="318"
                  pathLength={1}
                  strokeDasharray="1 1"
                />
              </g>
            </g>

            {/* ───── ACT 3 — Isometric CAD ───── */}
            <g data-act="3">
              {/* Structural skeleton — charcoal */}
              <g
                className="structural"
                stroke="#2A2823"
                strokeWidth="1.4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Bottom rectangle: A B C D */}
                <line className="structural-line draw" x1="400" y1="300" x2="573" y2="400" pathLength={1} strokeDasharray="1 1" />
                <line className="structural-line draw" x1="573" y1="400" x2="443" y2="475" pathLength={1} strokeDasharray="1 1" />
                <line className="structural-line draw" x1="443" y1="475" x2="270" y2="375" pathLength={1} strokeDasharray="1 1" />
                <line className="structural-line draw" x1="270" y1="375" x2="400" y2="300" pathLength={1} strokeDasharray="1 1" />
                {/* Top rectangle: E F G H */}
                <line className="structural-line draw" x1="400" y1="170" x2="573" y2="270" pathLength={1} strokeDasharray="1 1" />
                <line className="structural-line draw" x1="573" y1="270" x2="443" y2="345" pathLength={1} strokeDasharray="1 1" />
                <line className="structural-line draw" x1="443" y1="345" x2="270" y2="245" pathLength={1} strokeDasharray="1 1" />
                <line className="structural-line draw" x1="270" y1="245" x2="400" y2="170" pathLength={1} strokeDasharray="1 1" />
                {/* Vertical edges */}
                <line className="structural-line draw" x1="400" y1="300" x2="400" y2="170" pathLength={1} strokeDasharray="1 1" />
                <line className="structural-line draw" x1="573" y1="400" x2="573" y2="270" pathLength={1} strokeDasharray="1 1" />
                <line className="structural-line draw" x1="443" y1="475" x2="443" y2="345" pathLength={1} strokeDasharray="1 1" />
                <line className="structural-line draw" x1="270" y1="375" x2="270" y2="245" pathLength={1} strokeDasharray="1 1" />
                {/* Roof — peak at (422, 100) */}
                <line className="structural-line draw" x1="400" y1="170" x2="422" y2="100" pathLength={1} strokeDasharray="1 1" />
                <line className="structural-line draw" x1="573" y1="270" x2="422" y2="100" pathLength={1} strokeDasharray="1 1" />
                <line className="structural-line draw" x1="443" y1="345" x2="422" y2="100" pathLength={1} strokeDasharray="1 1" />
                <line className="structural-line draw" x1="270" y1="245" x2="422" y2="100" pathLength={1} strokeDasharray="1 1" />
              </g>

              {/* Plumbing — slate blue, vertical risers + horizontal runs */}
              <g
                className="plumbing"
                stroke="#516676"
                strokeWidth="1"
                fill="none"
                opacity="0.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line className="plumbing-line draw" x1="430" y1="450" x2="430" y2="200" pathLength={1} strokeDasharray="1 1" />
                <line className="plumbing-line draw" x1="430" y1="450" x2="500" y2="410" pathLength={1} strokeDasharray="1 1" />
                <line className="plumbing-line draw" x1="430" y1="380" x2="380" y2="408" pathLength={1} strokeDasharray="1 1" />
                <line className="plumbing-line draw" x1="430" y1="320" x2="510" y2="365" pathLength={1} strokeDasharray="1 1" />
                <line className="plumbing-line draw" x1="430" y1="260" x2="500" y2="300" pathLength={1} strokeDasharray="1 1" />
                <line className="plumbing-line draw" x1="430" y1="260" x2="350" y2="305" pathLength={1} strokeDasharray="1 1" />
                <circle cx="430" cy="450" r="2.5" fill="#516676" />
                <circle cx="430" cy="200" r="2.5" fill="#516676" />
              </g>

              {/* Electrical — gold thin lines */}
              <g
                className="electrical"
                stroke="#B8924A"
                strokeWidth="0.9"
                fill="none"
                opacity="0.95"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line className="electrical-line draw" x1="380" y1="430" x2="380" y2="240" pathLength={1} strokeDasharray="1 1" />
                <line className="electrical-line draw" x1="380" y1="240" x2="520" y2="320" pathLength={1} strokeDasharray="1 1" />
                <line className="electrical-line draw" x1="380" y1="320" x2="290" y2="270" pathLength={1} strokeDasharray="1 1" />
                <line className="electrical-line draw" x1="380" y1="380" x2="475" y2="430" pathLength={1} strokeDasharray="1 1" />
                <line className="electrical-line draw" x1="380" y1="280" x2="320" y2="245" pathLength={1} strokeDasharray="1 1" />
                <circle cx="380" cy="430" r="2" fill="#B8924A" />
                <circle cx="520" cy="320" r="2" fill="#B8924A" />
                <circle cx="290" cy="270" r="2" fill="#B8924A" />
                <circle cx="475" cy="430" r="2" fill="#B8924A" />
              </g>
            </g>
          </svg>
        </div>

        {/* Counter overlay — top right (Act 2) */}
        <div
          data-act="2"
          className="absolute top-32 right-6 md:right-12 text-right"
          style={{ opacity: 0 }}
        >
          <div className="font-display text-charcoal text-5xl md:text-6xl tabular-nums leading-none">
            <span ref={counterRef}>0</span>
            <span className="text-gold">+</span>
          </div>
          <div className="mt-3 font-sans text-[10px] uppercase tracking-widest text-stone">
            Simulations Complete
          </div>
        </div>

        {/* Build-ready badge — Act 3 */}
        <div
          data-act="3"
          className="absolute top-32 right-6 md:right-12 text-right"
          style={{ opacity: 0 }}
        >
          <div
            className="build-ready-badge inline-flex items-center gap-2 border border-gold rounded-sm px-4 py-2 bg-cream"
            style={{ opacity: 0, transform: "scale(0.9)" }}
          >
            <span className="block h-1.5 w-1.5 rounded-full bg-gold" />
            <span className="font-sans text-[10px] uppercase tracking-widest text-charcoal">
              Build-Ready
            </span>
          </div>
        </div>

        {/* Captions — bottom center */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6 text-center">
          <p
            data-caption="1"
            className="absolute inset-x-0 font-display italic text-charcoal text-lg md:text-xl leading-snug"
          >
            A swarm of engineering agents collaborates on your design —
            structural, plumbing, electrical, thermal — each a specialist.
          </p>
          <p
            data-caption="2"
            className="absolute inset-x-0 font-display italic text-charcoal text-lg md:text-xl leading-snug"
          >
            Hundreds of thousands of simulations validate every wall,
            every load, every joint — before a single layer is printed.
          </p>
          <p
            data-caption="3"
            className="absolute inset-x-0 font-display italic text-charcoal text-lg md:text-xl leading-snug"
          >
            The result: a complete, build-ready CAD file — every system,
            every joint — handed directly to the printer.
          </p>
        </div>

        {/* Progress dots — bottom right */}
        <div className="absolute bottom-10 right-6 md:right-12 flex items-center gap-3">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              aria-hidden
              className={`block h-2.5 w-2.5 rounded-full transition-colors duration-500 ${
                activeAct === i
                  ? "bg-gold"
                  : "bg-cream border border-gold"
              }`}
            />
          ))}
        </div>

        {/* Bottom hairline */}
        <div className="absolute bottom-0 inset-x-0 h-px bg-gold/30" />
        </div>
      </div>

      {/* Mobile / reduced-motion fallback */}
      <MobileFallback />
    </section>
  );
}

/* ───────────────────────────────────────────────────────────
   Mobile / reduced-motion fallback — three stacked panels
   ─────────────────────────────────────────────────────────── */

function MobileFallback() {
  const acts = [
    {
      eyebrow: "Act I",
      caption:
        "A swarm of engineering agents collaborates on your design — structural, plumbing, electrical, thermal — each a specialist.",
      svg: (
        <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="w-full h-auto">
          <g stroke="#B8924A" strokeWidth="0.9" opacity="0.5">
            {EDGES.map(([a, b], i) => {
              const p1 = NODE_POS[a];
              const p2 = NODE_POS[b];
              return <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} />;
            })}
          </g>
          {NODE_POS.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="8" fill="#F5F0E6" stroke="#B8924A" strokeWidth="1.5" />
          ))}
        </svg>
      )
    },
    {
      eyebrow: "Act II",
      caption:
        "Hundreds of thousands of simulations validate every wall, every load, every joint — before a single layer is printed.",
      svg: (
        <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="w-full h-auto">
          <g stroke="#B8924A" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="285,250 400,170 515,250" />
            <polyline points="300,250 300,460 500,460 500,250" />
            <rect x="378" y="370" width="44" height="90" />
            <rect x="320" y="295" width="46" height="46" />
            <rect x="434" y="295" width="46" height="46" />
          </g>
          <text x="400" y="540" textAnchor="middle" fill="#2A2823" fontFamily="var(--font-display)" fontSize="36">
            247,391+
          </text>
        </svg>
      )
    },
    {
      eyebrow: "Act III",
      caption:
        "The result: a complete, build-ready CAD file — every system, every joint — handed directly to the printer.",
      svg: (
        <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="w-full h-auto">
          <g stroke="#2A2823" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="400,300 573,400 443,475 270,375" />
            <polygon points="400,170 573,270 443,345 270,245" />
            <line x1="400" y1="300" x2="400" y2="170" />
            <line x1="573" y1="400" x2="573" y2="270" />
            <line x1="443" y1="475" x2="443" y2="345" />
            <line x1="270" y1="375" x2="270" y2="245" />
            <polyline points="400,170 422,100 573,270" />
            <polyline points="270,245 422,100 443,345" />
          </g>
        </svg>
      )
    }
  ];

  return (
    <div className="md:hidden block bg-limestone py-20 px-6">
      <div className="container-mono">
        <span className="eyebrow">The AI Process</span>
        <h2 className="mt-5 font-display display-tight text-charcoal text-3xl text-balance">
          Designed by intelligence. Engineered for permanence.
        </h2>

        <div className="mt-12 space-y-16">
          {acts.map((a) => (
            <div key={a.eyebrow}>
              <div className="font-sans text-[11px] uppercase tracking-widest text-gold">
                {a.eyebrow}
              </div>
              <div className="mt-6 bg-cream rounded-sm p-6 border-t-2 border-gold">
                {a.svg}
              </div>
              <p className="mt-6 font-display italic text-charcoal text-lg leading-snug">
                {a.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
