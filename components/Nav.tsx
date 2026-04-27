"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const links = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Material", href: "#material" },
  { label: "The AI", href: "#the-ai" },
  { label: "Reserve", href: "#reserve" },
  { label: "Investors", href: "#investors" }
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "bg-limestone/95 backdrop-blur-sm border-b border-gold/20"
          : "bg-transparent"
      }`}
    >
      <div className="container-mono flex items-center justify-between py-5 md:py-6">
        <Logo
          variant="nav"
          tone={scrolled ? "dark" : "light"}
          href="#top"
        />

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`font-sans text-xs uppercase tracking-widest hover:text-gold transition-colors duration-500 ${
                scrolled ? "text-charcoal/80" : "text-limestone/85"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a href="#reserve" className="btn-gold">
            Design Now &amp; Pre-Order
          </a>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className={`md:hidden p-2 -mr-2 transition-colors duration-500 ${
            scrolled ? "text-charcoal" : "text-limestone"
          }`}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-gold/20 bg-limestone">
          <nav className="container-mono py-6 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-sans text-sm uppercase tracking-widest text-charcoal"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setOpen(false)}
              className="btn-gold mt-2 self-start"
            >
              Design Now &amp; Pre-Order
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
