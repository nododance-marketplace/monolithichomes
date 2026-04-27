"use client";

import FadeUp from "./FadeUp";
import StrataColumn from "./StrataColumn";

const STRATA = [
  { name: "Sandstone", note: "warm tan, structural binder", swatch: "#D4A876" },
  { name: "Iron clay", note: "iron-rich red, thermal mass", swatch: "#A0492A" },
  { name: "Coal-rich loam", note: "dark earth, color depth", swatch: "#2D2522" },
  { name: "Burnt clay", note: "fired terracotta, fines", swatch: "#C16A32" },
  { name: "Quartz", note: "white silica, hardness", swatch: "#EFE5D2" },
  { name: "Bluestone", note: "bluestone aggregate", swatch: "#5A5854" }
];

export default function Materials() {
  return (
    <section
      id="material"
      className="relative bg-limestone py-28 md:py-40 overflow-hidden"
    >
      {/* Faint stone grain */}
      <div
        aria-hidden
        className="absolute inset-0 bg-stone-grain opacity-40 mix-blend-multiply pointer-events-none"
      />
      {/* Golden-hour wash from upper-left */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 12% 20%, rgba(232, 198, 130, 0.18) 0%, transparent 45%), linear-gradient(135deg, rgba(255, 248, 230, 0.12) 0%, transparent 60%, rgba(42, 40, 35, 0.05) 100%)"
        }}
      />

      <div className="container-mono relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Stratified column — left */}
          <FadeUp className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-[180px] sm:w-[220px] md:w-[260px]">
              <StrataColumn />
            </div>
          </FadeUp>

          {/* Copy — right */}
          <div className="lg:col-span-7">
            <FadeUp>
              <span className="eyebrow">Our Material</span>
            </FadeUp>
            <FadeUp delay={0.05}>
              <h2 className="mt-5 font-display display-tight text-charcoal text-4xl md:text-5xl lg:text-6xl text-balance">
                Carolina earth, <br className="hidden md:block" />
                stratum by stratum.
              </h2>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="mt-8 max-w-xl font-sans text-base md:text-lg leading-relaxed text-stone">
                Sandstone, iron clay, charcoal-rich loam, burnt earth, white
                quartz, bluestone — extracted within a hundred miles of the
                build site and refined into a single printable composite. The
                land itself becomes the home.
              </p>
            </FadeUp>

            {/* Strata legend */}
            <FadeUp delay={0.18}>
              <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 max-w-xl">
                {STRATA.map((s, i) => (
                  <li
                    key={s.name}
                    className="flex items-center gap-4 border-t border-gold/30 pt-3"
                  >
                    <span className="font-display text-sm text-stone tabular-nums w-6">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden
                      className="block h-5 w-5 rounded-sm shrink-0"
                      style={{
                        backgroundColor: s.swatch,
                        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.08)"
                      }}
                    />
                    <span className="flex-1">
                      <span className="block font-sans text-[13px] uppercase tracking-widest text-charcoal">
                        {s.name}
                      </span>
                      <span className="block font-sans text-xs text-stone mt-0.5">
                        {s.note}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </FadeUp>

            <FadeUp delay={0.26}>
              <div className="mt-12 flex items-center gap-4 text-stone">
                <span className="block h-px w-12 bg-gold" />
                <span className="font-sans text-[11px] uppercase tracking-widest">
                  Sourced within 100 miles
                </span>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
