"use client";

import { Leaf, Shield, Key } from "lucide-react";
import FadeUp from "./FadeUp";

const features = [
  {
    Icon: Leaf,
    title: "Eco-Friendly by Nature",
    body:
      "Sediment-rich clay extracted from the local terrain becomes the filament. No shipped concrete. No imported lumber. The land itself builds the home."
  },
  {
    Icon: Shield,
    title: "Resilient Strength",
    body:
      "Sediment-based clay creates walls denser, more thermally stable, and more structurally sound than traditional framing. Built to outlast the century."
  },
  {
    Icon: Key,
    title: "Turn-Key Delivery",
    body:
      "Plumbing. Electrical. Design. Engineering. Every system handled in-house. You pick the design. We hand you the keys."
  }
];

export default function WhyMonolithic() {
  return (
    <section id="why" className="bg-limestone py-28 md:py-40">
      <div className="container-mono">
        <FadeUp>
          <span className="eyebrow">Why Monolithic</span>
          <h2 className="mt-5 max-w-3xl font-display display-tight text-charcoal text-4xl md:text-6xl text-balance">
            A home should be of the place it stands.
          </h2>
        </FadeUp>

        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {features.map(({ Icon, title, body }, i) => (
            <FadeUp
              key={title}
              delay={i * 0.1}
              className="bg-cream rounded-sm relative pt-12 px-9 pb-12 border-t-2 border-gold"
            >
              <Icon className="text-gold" size={28} strokeWidth={1.4} />
              <h3 className="mt-9 font-display text-2xl md:text-[28px] text-charcoal leading-snug">
                {title}
              </h3>
              <p className="mt-5 font-sans text-[15px] leading-relaxed text-stone">
                {body}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
