"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import AntlerIcon from "@/components/ui/AntlerIcon";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Our Barbers", href: "#barbers" },
  { label: "Contact", href: "#contact" },
];

// TODO: replace with the shop's real phone number
const PHONE_NUMBER = "[PHONE_NUMBER]";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen ? "bg-espresso shadow-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        {/* Wordmark */}
        <a href="#top" className="flex items-center gap-3">
          <AntlerIcon
            size={24}
            aria-hidden="true"
            className={scrolled ? "text-sand" : "text-sand/90"}
          />
          <span className="font-display text-lg uppercase tracking-widest text-cream">
            10 Point Barbers
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`font-serif text-lg transition-colors duration-200 hover:text-cream ${
                  scrolled ? "text-cream" : "text-cream/80"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop call CTA */}
        <a
          href={`tel:${PHONE_NUMBER}`}
          className="hidden items-center gap-2 bg-rust px-4 py-2 font-display text-sm uppercase tracking-widest text-cream transition-colors duration-200 hover:bg-rust/85 md:flex"
        >
          <Phone size={14} aria-hidden="true" />
          Call Now — {PHONE_NUMBER}
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="text-cream md:hidden"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-sand/20 bg-espresso px-4 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 font-serif text-xl text-cream transition-colors duration-200 hover:text-sand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="mt-4 flex items-center justify-center gap-2 bg-rust px-4 py-3 font-display text-sm uppercase tracking-widest text-cream"
          >
            <Phone size={14} aria-hidden="true" />
            Call Now — {PHONE_NUMBER}
          </a>
        </div>
      )}
    </nav>
  );
}
