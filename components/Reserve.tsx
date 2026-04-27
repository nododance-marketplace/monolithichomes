"use client";

import FadeUp from "./FadeUp";

export default function Reserve() {
  return (
    <section
      id="reserve"
      className="relative bg-charcoal text-limestone py-28 md:py-40 overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-stone-grain opacity-30 pointer-events-none"
      />
      <div className="absolute inset-x-6 top-10 h-px bg-gold/40 md:inset-x-12" />
      <div className="absolute inset-x-6 bottom-10 h-px bg-gold/40 md:inset-x-12" />

      <div className="container-mono relative z-10 text-center">
        <FadeUp>
          <span className="font-sans text-[11px] uppercase tracking-widest text-gold">
            Reserve Your Home
          </span>
        </FadeUp>
        <FadeUp delay={0.05}>
          <h2 className="mt-6 font-display display-tight text-limestone text-4xl md:text-6xl lg:text-7xl text-balance mx-auto max-w-4xl">
            Design your home. Reserve your spot.
          </h2>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="mt-8 mx-auto max-w-2xl font-sans text-base md:text-lg leading-relaxed text-limestone/80">
            We&rsquo;re taking early pre-orders as we scale across North
            Carolina. Lock in your build window and start the design process
            today.
          </p>
        </FadeUp>
        <FadeUp delay={0.18}>
          <div className="mt-12">
            <a
              href="#"
              className="inline-flex items-center justify-center bg-gold px-10 py-5 font-sans text-xs uppercase tracking-widest text-charcoal transition-colors duration-300 hover:bg-goldDeep rounded-sm"
            >
              Design Now &amp; Pre-Order
            </a>
          </div>
        </FadeUp>
        <FadeUp delay={0.22}>
          <p className="mt-6 font-sans text-[11px] uppercase tracking-widest text-limestone/50">
            Limited early-access slots.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
