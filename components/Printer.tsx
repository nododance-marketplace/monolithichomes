"use client";

import Image from "next/image";
import FadeUp from "./FadeUp";

export default function Printer() {
  return (
    <section
      id="how-it-works"
      className="bg-limestone py-28 md:py-40 border-t border-gold/30"
    >
      <div className="container-mono">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <FadeUp className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-limestoneDark">
              <Image
                src="https://picsum.photos/seed/printer-gantry/1200/1500"
                alt="Gantry-class construction 3D printer extruding North Carolina clay onto a curing wall, similar in design to a MaxiPrinter Spider"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover grayscale-[10%]"
                priority={false}
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-gold/30 pointer-events-none" />
            </div>
          </FadeUp>

          <div className="lg:col-span-6 lg:pl-6">
            <FadeUp>
              <span className="eyebrow">Industrial Precision</span>
            </FadeUp>
            <FadeUp delay={0.05}>
              <h2 className="mt-5 font-display display-tight text-charcoal text-4xl md:text-5xl lg:text-6xl text-balance">
                One machine. <br className="hidden md:block" />
                One continuous pour.
              </h2>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="mt-8 max-w-xl font-sans text-base md:text-lg leading-relaxed text-stone">
                We deploy gantry-class construction printers — the same proven
                machinery used on builds across Europe. Layer by layer, North
                Carolina clay becomes a single, monolithic structure. No seams.
                No joints. No weak points.
              </p>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div className="mt-10 flex items-center gap-4 text-stone">
                <span className="block h-px w-12 bg-gold" />
                <span className="font-sans text-[11px] uppercase tracking-widest">
                  Gantry-class construction printer
                </span>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
