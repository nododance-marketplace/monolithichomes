"use client";

import FadeUp from "./FadeUp";
import Logo from "./Logo";
import StrataColumn from "./StrataColumn";

/**
 * The brand frontispiece — mirrors the master brand image:
 * stratified earth column on the left, wordmark on the right,
 * golden-hour limestone backdrop. The page exhales here.
 */
export default function BrandMark() {
  return (
    <section
      aria-label="Monolithic Homes brand mark"
      className="relative bg-limestone py-28 md:py-44 overflow-hidden"
    >
      {/* Stone texture */}
      <div
        aria-hidden
        className="absolute inset-0 bg-stone-grain opacity-50 mix-blend-multiply pointer-events-none"
      />

      {/* Golden-hour rake from upper-left, exactly like the brand reference */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 14% 18%, rgba(232, 198, 130, 0.25) 0%, transparent 50%), linear-gradient(135deg, rgba(255, 248, 230, 0.2) 0%, transparent 55%, rgba(42, 40, 35, 0.06) 100%)"
        }}
      />

      <div className="container-mono relative z-10">
        <div className="grid grid-cols-12 gap-8 md:gap-16 items-center">
          {/* Column — left third */}
          <FadeUp className="col-span-4 sm:col-span-3 md:col-span-3 flex justify-center md:justify-start">
            <div className="relative w-[110px] sm:w-[150px] md:w-[200px] lg:w-[230px]">
              <StrataColumn />
            </div>
          </FadeUp>

          {/* Wordmark — right two-thirds */}
          <FadeUp
            delay={0.1}
            className="col-span-8 sm:col-span-9 md:col-span-9"
          >
            <Logo variant="display" />
          </FadeUp>
        </div>

        <FadeUp delay={0.25} className="mt-16 md:mt-24 text-center">
          <p className="font-display italic text-stone text-lg md:text-xl text-balance">
            Homes from the earth. Built to endure.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
