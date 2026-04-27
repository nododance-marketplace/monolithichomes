"use client";

import { ArrowRight } from "lucide-react";
import FadeUp from "./FadeUp";

export default function Investors() {
  return (
    <section id="investors" className="bg-cream py-28 md:py-36">
      <div className="container-mono">
        <div className="mx-auto max-w-3xl text-center">
          <FadeUp>
            <span className="eyebrow">For Investors</span>
          </FadeUp>
          <FadeUp delay={0.05}>
            <h2 className="mt-6 font-display display-tight text-charcoal text-4xl md:text-5xl lg:text-6xl text-balance">
              We&rsquo;re not just building homes. <br className="hidden md:block" />
              We&rsquo;re solving a crisis.
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="mt-8 font-sans text-base md:text-lg leading-relaxed text-stone">
              America needs millions of homes. We can build them faster,
              stronger, and more sustainably than anyone has before.
              We&rsquo;re bringing on partners as we scale across the
              Southeast.
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <a
              href="#"
              className="mt-10 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-charcoal border-b border-gold pb-1 hover:text-goldDeep hover:border-goldDeep transition-colors duration-300"
            >
              Request Investor Materials
              <ArrowRight size={14} strokeWidth={1.5} />
            </a>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
