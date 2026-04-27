type Variant = "nav" | "footer" | "display";
type Tone = "dark" | "light";

type LogoProps = {
  variant?: Variant;
  /** Override the wordmark color. Defaults to dark for nav/display, light for footer. */
  tone?: Tone;
  href?: string;
  className?: string;
};

/**
 * Wordmark for Monolithic Homes — the typography IS the logo.
 *
 * "MONOLITHIC" is set in Fraunces (a modern serif with subtle wedge
 * serifs, geometric proportions, even-weight strokes — closest free
 * approximation of the actual brand wordmark).
 * "HOMES" sits beneath in Inter, gold, with wide tracking.
 *
 * No carved-stone inlay treatment — the wordmark stands on its own
 * weight, as in the brand reference.
 */
export default function Logo({
  variant = "nav",
  tone,
  href,
  className = ""
}: LogoProps) {
  const isFooter = variant === "footer";
  const resolvedTone: Tone = tone ?? (isFooter ? "light" : "dark");

  // Sizing per variant
  const sizing =
    variant === "display"
      ? {
          word:
            "text-[56px] sm:text-[88px] md:text-[120px] lg:text-[144px] leading-[0.9]",
          sub: "text-[12px] md:text-base",
          gap: "mt-3 md:mt-6",
          tracking: "tracking-[0.04em] md:tracking-[0.05em]",
          subTracking: "tracking-[0.5em] md:tracking-[0.65em]"
        }
      : variant === "footer"
      ? {
          word: "text-3xl md:text-4xl leading-none",
          sub: "text-[10px]",
          gap: "mt-2",
          tracking: "tracking-[0.02em]",
          subTracking: "tracking-[0.42em]"
        }
      : {
          word: "text-2xl md:text-[28px] leading-none",
          sub: "text-[10px]",
          gap: "mt-1.5",
          tracking: "tracking-[0.02em]",
          subTracking: "tracking-[0.42em]"
        };

  const wordColor =
    resolvedTone === "light" ? "text-limestone" : "text-charcoal";

  const inner = (
    <span className="block">
      <span
        className={`block font-display font-medium transition-colors duration-500 ${sizing.word} ${sizing.tracking} ${wordColor}`}
        style={{
          fontVariationSettings: '"opsz" 144, "SOFT" 50, "WONK" 0'
        }}
      >
        MONOLITHIC
      </span>
      <span
        className={`block font-sans font-medium uppercase text-gold ${sizing.gap} ${sizing.sub} ${sizing.subTracking}`}
      >
        Homes
      </span>
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        aria-label="Monolithic Homes — home"
        className={`block ${className}`}
      >
        {inner}
      </a>
    );
  }
  return <div className={className}>{inner}</div>;
}
