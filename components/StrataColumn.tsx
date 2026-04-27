"use client";

/**
 * Stratified earth column — the brand visual.
 *
 * Six layers of native Carolina geology, separated by softly irregular
 * bedding planes, with a brass spine running floor-to-ceiling and a
 * pivot medallion at the midpoint.
 *
 * Pure SVG so it scales crisply at any size. A turbulence filter adds
 * a faint stone grain to each strata.
 */
export default function StrataColumn({ className = "" }: { className?: string }) {
  // viewBox proportions roughly match the reference brand image
  const W = 240;
  const H = 960;

  // Layer heights (sum to ~960). Slight variance for natural feel.
  // Each layer ends with a softly irregular bedding-plane path.
  const STRATA = [
    { fill: "#D4A876", label: "Sandstone" },     // warm tan
    { fill: "#A0492A", label: "Iron clay" },     // deep red iron-rich clay
    { fill: "#2D2522", label: "Coal-rich loam" }, // dark earth
    { fill: "#C16A32", label: "Burnt clay" },    // burnt orange
    { fill: "#EFE5D2", label: "Quartz" },        // warm white
    { fill: "#5A5854", label: "Bluestone" }      // gray bluestone
  ];

  // Pre-computed bedding-plane offsets — slightly irregular tops/bottoms
  // so each layer doesn't read as a perfect rectangle.
  // Each entry is the y-position of the top of that strata, with a wavy
  // horizon line. Bottom of one strata = top of the next.
  const horizons = [
    0,
    180,
    330,
    480,
    640,
    790,
    H
  ];

  // Generate a gentle, irregular horizontal path between two points
  function bedding(y: number, seed: number) {
    // Two control points across the width with small vertical variance
    const dy1 = ((seed * 13) % 11) - 5;
    const dy2 = ((seed * 17) % 9) - 4;
    return `M 0 ${y + dy1} C ${W * 0.33} ${y - 6 + dy2}, ${W * 0.66} ${y + 8 - dy1}, ${W} ${y + dy2}`;
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`block h-auto w-full ${className}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="A vertical column of layered Carolina earth — sandstone, iron clay, coal-rich loam, burnt clay, quartz, and bluestone — bound by a brass spine."
    >
      <defs>
        {/* Subtle stone grain texture applied to all strata */}
        <filter id="stoneGrain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.18 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>

        {/* Vertical light gradient — golden-hour rake on the column */}
        <linearGradient id="rakeLight" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.18" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.12" />
        </linearGradient>

        {/* Brushed brass gradient for the spine */}
        <linearGradient id="brassSpine" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D4B26B" />
          <stop offset="50%" stopColor="#B8924A" />
          <stop offset="100%" stopColor="#8B6F35" />
        </linearGradient>

        {/* Clip the strata to a rectangle so the irregular bedding paths
            stay within the column bounds */}
        <clipPath id="columnClip">
          <rect x="0" y="0" width={W} height={H} />
        </clipPath>
      </defs>

      {/* Drop shadow on the column */}
      <rect
        x="-4"
        y="6"
        width={W + 8}
        height={H}
        fill="#000"
        opacity="0.08"
        rx="0"
      />

      <g clipPath="url(#columnClip)">
        {/* Each strata is a rectangle reaching up beyond its top horizon,
            then masked at the next stratum's bedding line. We layer them
            from bottom to top so each higher stratum's bedding plane
            visually defines its bottom edge. */}
        {STRATA.map((s, i) => {
          const top = horizons[i];
          const bottom = horizons[i + 1];
          // Slightly wavy bottom edge (will be hidden by next layer's top)
          // and a wavy top edge for the visible boundary.
          const seed = i + 2;
          const dy1 = ((seed * 13) % 11) - 5;
          const dy2 = ((seed * 17) % 9) - 4;
          // Build a polygon with wavy top, straight sides, wavy bottom
          const path = `
            M 0 ${top + dy1}
            C ${W * 0.33} ${top - 6 + dy2}, ${W * 0.66} ${top + 8 - dy1}, ${W} ${top + dy2}
            L ${W} ${bottom}
            L 0 ${bottom}
            Z
          `;
          return (
            <g key={s.label}>
              <path d={path} fill={s.fill} />
              <path
                d={path}
                fill={s.fill}
                filter="url(#stoneGrain)"
                opacity="0.9"
              />
            </g>
          );
        })}

        {/* Bedding-plane hairlines — very faint dark line where strata meet */}
        {horizons.slice(1, -1).map((y, i) => (
          <path
            key={`bed-${i}`}
            d={bedding(y, i + 5)}
            stroke="#000"
            strokeOpacity="0.2"
            strokeWidth="0.6"
            fill="none"
          />
        ))}

        {/* Light raking across the full column — soft directional shadow */}
        <rect x="0" y="0" width={W} height={H} fill="url(#rakeLight)" />
      </g>

      {/* Brass spine — thin vertical line down the center */}
      <line
        x1={W / 2}
        y1={-8}
        x2={W / 2}
        y2={H + 8}
        stroke="url(#brassSpine)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Brass crossbar at the midpoint */}
      <line
        x1={-12}
        y1={H / 2}
        x2={W + 12}
        y2={H / 2}
        stroke="url(#brassSpine)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Pivot medallion */}
      <g>
        <circle cx={W / 2} cy={H / 2} r="11" fill="#E8E1D4" />
        <circle
          cx={W / 2}
          cy={H / 2}
          r="11"
          fill="none"
          stroke="url(#brassSpine)"
          strokeWidth="2"
        />
        <circle cx={W / 2} cy={H / 2} r="3.2" fill="url(#brassSpine)" />
      </g>

      {/* Subtle brass cap top + bottom */}
      <line
        x1={W / 2 - 16}
        y1="2"
        x2={W / 2 + 16}
        y2="2"
        stroke="url(#brassSpine)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1={W / 2 - 16}
        y1={H - 2}
        x2={W / 2 + 16}
        y2={H - 2}
        stroke="url(#brassSpine)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
