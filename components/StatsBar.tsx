"use client";

import FadeUp from "./FadeUp";

const stats = [
  { value: "< 30 Days", label: "From design to keys" },
  { value: "100%", label: "Locally-sourced clay" },
  { value: "1000s", label: "Of AI structural simulations per home" }
];

export default function StatsBar() {
  return (
    <section
      aria-label="Key statistics"
      className="bg-limestone border-y border-gold/30"
    >
      <div className="container-mono">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gold/30">
          {stats.map((s, i) => (
            <FadeUp
              key={s.label}
              delay={i * 0.08}
              className="px-2 md:px-10 py-12 md:py-16 flex flex-col items-start md:items-center text-left md:text-center"
            >
              <span className="font-display text-charcoal text-5xl md:text-6xl tracking-tight leading-none">
                {s.value}
              </span>
              <span className="mt-5 font-sans text-[11px] uppercase tracking-widest text-stone">
                {s.label}
              </span>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
