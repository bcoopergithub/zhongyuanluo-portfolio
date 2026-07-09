"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Properties", href: "#" },
  { label: "Area Guides", href: "#" },
  { label: "Client Success", href: "#" },
  { label: "Services", href: "#" },
  { label: "Why Choose Zhongyuan", href: "#" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md"
          : "bg-white/97 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col group" aria-label="Zhongyuan Luo – WeTrust Realty home">
            <span className="font-serif text-lg lg:text-xl font-bold text-onyx tracking-wide leading-none group-hover:text-gold transition-colors duration-200">
              ZHONGYUAN LUO{" "}
              <span className="text-gold">阿罗</span>
            </span>
            <span className="text-[10px] text-pebble tracking-[0.2em] uppercase mt-0.5 font-sans">
              WeTrust Realty
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-carbon hover:text-gold transition-colors duration-200 tracking-wide relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="tel:6269956993"
              className="hidden sm:inline-flex items-center gap-2 bg-gold text-white text-sm font-semibold px-5 py-2.5 rounded hover:bg-gold-warm transition-colors duration-200 shadow-sm"
              aria-label="Call Zhongyuan Luo at (626) 995-6993"
            >
              <PhoneIcon className="w-4 h-4" />
              <span className="hidden md:inline">Contact Me</span>
              <span className="md:hidden">(626) 995-6993</span>
            </a>
            <button
              className="lg:hidden p-2 rounded text-carbon hover:text-gold hover:bg-cream transition-colors duration-200"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-white border-t border-ivory shadow-lg overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-carbon hover:text-gold hover:bg-cream px-4 py-3 rounded text-sm font-medium transition-colors duration-200"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:6269956993"
            className="mt-3 flex items-center justify-center gap-2 bg-gold text-white text-sm font-semibold px-5 py-3 rounded hover:bg-gold-warm transition-colors duration-200"
          >
            <PhoneIcon className="w-4 h-4" />
            (626) 995-6993
          </a>
        </nav>
      </div>
    </header>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
    </svg>
  );
}
