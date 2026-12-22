import React, { useState, useEffect } from 'react';
import CraftLogo from './CraftLogo';

const navLinks = [
  { label: 'Product', href: '#write' },
  { label: 'Community', href: '#community' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Download', href: '#cta' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto flex items-center justify-between gap-4 sm:gap-8 h-[46px] px-4 sm:px-5 rounded-full transition-all duration-300 border ${
          scrolled
            ? 'bg-white/92 backdrop-blur-xl border-black/10 shadow-[0_8px_28px_-10px_rgba(17,17,19,0.16)]'
            : 'bg-white/72 backdrop-blur-md border-white/60 shadow-[0_4px_20px_-8px_rgba(17,17,19,0.08)]'
        }`}
      >
        <a href="#top" className="shrink-0 flex items-center pr-1" aria-label="Craft Home">
          <CraftLogo size="sm" />
        </a>

        <div className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#3f3f46]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#111113] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#pricing"
            className="text-[12.5px] font-medium text-[#27272a] hover:text-[#111113] transition-colors px-1.5"
          >
            Log In
          </a>
          <a
            href="#cta"
            className="inline-flex items-center justify-center rounded-full bg-[#111113] hover:bg-[#27272a] text-white text-[12px] font-semibold px-3.5 py-1.5 transition-colors shadow-sm"
          >
            Try Craft Free
          </a>
        </div>
      </nav>
    </div>
  );
}

