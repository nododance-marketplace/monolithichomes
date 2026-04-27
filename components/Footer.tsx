"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Logo from "./Logo";

const cols = [
  {
    heading: "Company",
    links: ["About", "Careers", "Press", "Contact"]
  },
  {
    heading: "Process",
    links: ["Material", "The AI", "The Printer", "Delivery"]
  },
  {
    heading: "Legal",
    links: ["Privacy", "Terms", "Warranty"]
  },
  {
    heading: "Contact",
    links: ["hello@monolithichomes.com", "Charlotte, NC"]
  }
];

export default function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-charcoal text-limestone">
      <div className="container-mono py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Logo variant="footer" href="#top" />
            <p className="mt-8 max-w-md font-display text-2xl md:text-[28px] leading-snug text-limestone/90 text-balance">
              Homes from the earth. Built to endure.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
              }}
              className="mt-10 max-w-md"
            >
              <label
                htmlFor="footer-email"
                className="font-sans text-[11px] uppercase tracking-widest text-limestone/60"
              >
                Get build updates
              </label>
              <div className="mt-3 flex border-b border-limestone/20 focus-within:border-gold transition-colors">
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="flex-1 bg-transparent py-3 font-sans text-sm text-limestone placeholder:text-limestone/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to build updates"
                  className="bg-gold px-5 my-1 font-sans text-[11px] uppercase tracking-widest text-charcoal hover:bg-goldDeep transition-colors duration-300 rounded-sm inline-flex items-center gap-2"
                >
                  Subscribe
                  <ArrowRight size={14} strokeWidth={1.5} />
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-8">
            {cols.map((c) => (
              <div key={c.heading}>
                <h4 className="font-sans text-[11px] uppercase tracking-widest text-gold">
                  {c.heading}
                </h4>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="font-sans text-sm text-limestone/80 hover:text-gold transition-colors duration-300"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-limestone/15 flex flex-col md:flex-row justify-between gap-3 font-sans text-[11px] uppercase tracking-widest text-limestone/50">
          <span>© 2026 Monolithic Homes &middot; Proudly built in North Carolina</span>
          <span>The land itself builds the home.</span>
        </div>
      </div>
    </footer>
  );
}
