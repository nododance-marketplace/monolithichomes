# Monolithic Homes

Single-page marketing site for **Monolithic Homes** — the first 3D-printed home building company in the Carolinas. Targeting homebuyers placing pre-orders (primary) and investors (secondary).

> *"Timeless Architecture, Modern Intelligence."*
> Aman-resort calm, Kelly-Wearstler restraint, modern Mediterranean weight.

---

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with a custom Monolithic palette
- **Framer Motion** for fade-up-on-scroll headings
- **GSAP + ScrollTrigger** wired into the AI Process section
- **Lenis** for buttery smooth scroll
- **Lucide React** icons
- Mobile-first, fully responsive, single page

---

## Setup

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm start            # serve production build
```

Node 18.17+ recommended.

---

## Brand tokens

Defined in [tailwind.config.ts](tailwind.config.ts):

| Token             | Hex       | Usage                            |
| ----------------- | --------- | -------------------------------- |
| `limestone`       | `#E8E1D4` | Primary background               |
| `limestoneDark`   | `#C9BFA8` | Deeper limestone surface         |
| `gold`            | `#B8924A` | Antique brass accent (NOT yellow)|
| `goldDeep`        | `#8B6F35` | Hover/active gold                |
| `charcoal`        | `#2A2823` | Primary text, dark band          |
| `stone`           | `#6B6357` | Secondary text                   |
| `cream`           | `#F5F0E6` | Raised cards, lighter surfaces   |

Fonts loaded via `next/font/google`:
- **Cormorant Garamond** → display headings (`--font-display`)
- **Inter** → body & labels, with extra tracking on small caps (`--font-sans`)

---

## Page structure

[app/page.tsx](app/page.tsx) composes the page top to bottom:

1. **Nav** — [components/Nav.tsx](components/Nav.tsx) — sticky, transparent → limestone on scroll
2. **Hero** — [components/Hero.tsx](components/Hero.tsx) — full viewport, dual CTA, pre-order badge
3. **Stats Bar** — [components/StatsBar.tsx](components/StatsBar.tsx) — three stats, gold hairline dividers
4. **Why Monolithic** — [components/WhyMonolithic.tsx](components/WhyMonolithic.tsx) — three feature cards on cream
5. **AI Process** — [components/AIProcess.tsx](components/AIProcess.tsx) — pinned 300vh, three-act scroll-driven story (see below)
6. **The Printer** — [components/Printer.tsx](components/Printer.tsx) — gantry printer, two-column
7. **Reserve / Pre-Order** — [components/Reserve.tsx](components/Reserve.tsx) — full-width charcoal band
8. **Brand Mark** — [components/BrandMark.tsx](components/BrandMark.tsx) — quiet limestone-tile breath; carved wordmark with gold inlay
9. **For Investors** — [components/Investors.tsx](components/Investors.tsx) — narrow cream block
10. **Footer** — [components/Footer.tsx](components/Footer.tsx) — charcoal, four columns + email signup

Helper / brand components:
- [components/Logo.tsx](components/Logo.tsx) — wordmark in three variants: `nav`, `footer`, and `display` (carved-stone gold-inlay version used in BrandMark)
- [components/FadeUp.tsx](components/FadeUp.tsx) — Framer Motion `whileInView` fade-up wrapper
- [components/SmoothScroll.tsx](components/SmoothScroll.tsx) — Lenis page-wide smooth scroll

---

## The AI Process section ([components/AIProcess.tsx](components/AIProcess.tsx))

Centerpiece visualization. The section pins a full-viewport stage for 300vh of scroll while a GSAP timeline scrubs three architectural-blueprint acts:

- **Act I — The Agent Swarm** (0% → 33%): twelve specialist nodes (Structural, Plumbing, Electrical, Thermal, Load, Foundation, Roof, HVAC, Drainage, Wind, Seismic, Code) appear and connect into a network. Slow ambient pulse on the gold node halos.
- **Act II — The Simulations** (33% → 66%): the network gives way to a front-elevation house in gold strokes. A counter ticks up to 247,391+ as pulse waves emanate; structural members briefly highlight in deep gold ("passed validation").
- **Act III — The CAD File** (66% → 100%): the elevation rotates into an isometric line drawing. Structural (charcoal), plumbing (slate blue), and electrical (gold) layers fade in one after the other. A `BUILD-READY` badge eases in at ~95%.

Implementation notes:
- Pinning uses **CSS `position: sticky`** rather than ScrollTrigger pin — plays cleaner with Lenis smooth scroll.
- Master timeline is `gsap.timeline({ scrollTrigger: { ..., scrub: 0.6 } })`; act fades and stroke-draw use stagger.
- Stroke-draw effect uses normalized `pathLength="1"` + animated `strokeDashoffset` (no DrawSVG paid plugin needed).
- Counter formats with `toLocaleString()` for thousands separators, driven by an internal `{ val: 0 }` proxy tweened from 0 → 247,391.
- **Mobile** (`< 768px`) and **prefers-reduced-motion** users see a stacked fallback with three static panels — no pinning, no scrub. The desktop 300vh wrapper is `display: none` so it doesn't create empty scroll on mobile.

---

## Brand wordmark ([components/Logo.tsx](components/Logo.tsx))

Trajan-inspired wordmark approximated in **Cormorant Garamond** at semibold weight with generous tracking.

Three variants:

| Variant   | Use                | Effect                                                       |
| --------- | ------------------ | ------------------------------------------------------------ |
| `nav`     | top sticky bar     | HTML wordmark, charcoal "MONOLITHIC" + stone "HOMES"         |
| `footer`  | charcoal footer    | HTML wordmark, limestone tones                                |
| `display` | BrandMark section  | SVG wordmark with **brushed antique gold inlay** (gradient `#D4B26B → #B8924A → #8B6F35`) and a carved-into-stone effect via dual `feDropShadow` filters — recessed shadow on upper-left, warm rim highlight on lower-right |

The display variant lives inside [components/BrandMark.tsx](components/BrandMark.tsx) on a limestone tile with subtle stone grain and a golden-hour radial light raking from the upper-left.

> **Note for marketing materials:** for press / print / large-format brand assets, commission a true rendered/3D version of the carved-limestone wordmark (the brief written in [docs/logo-brief.md](docs/logo-brief.md) is the prompt for that). The on-site SVG wordmark is the canonical foundation — same proportions, same gold tone, same letterforms.

---

---

## Design rules in force

- **Edges**: `rounded-sm` only — monolithic means weighty, never pillowy
- **Gold**: muted antique brass `#B8924A`. If it ever reads as `#FFD700` (neon yellow), it's wrong
- **Hover**: subtle background darken (`gold` → `goldDeep`). No scale, no bounce
- **Dividers**: thin gold hairlines, never boxes
- **Negative space**: generous — sections breathe at `py-28` to `py-40`
- **Cursor**: default, no custom cursor
- **Texture**: faint SVG noise grain on hero & reserve via `bg-stone-grain`

---

## Placeholder imagery

- Printer photo pulls from `picsum.photos` with a stable seed (`seed/printer-gantry`). Configured in [next.config.js](next.config.js).
- Replace with real renders by swapping the `<Image src=…>` in [components/Printer.tsx](components/Printer.tsx).
- Hero is render-free by design — limestone background with grain + gold hairlines.

---

## What's next

- Wire the AI Process scroll-driven sequence (phase two — second prompt). The section is already 300vh tall with a sticky stage, GSAP+ScrollTrigger registered, and the eyebrow + heading mounted.
- Hook the Reserve CTA and the Investor CTA to real URLs / a multi-step design configurator.
- Add real renders once available.

---

© 2026 Monolithic Homes · Proudly built in North Carolina.
