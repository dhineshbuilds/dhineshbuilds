"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#work" },
  { label: "Certificates", href: "#certificates" },
];

export default function DhineshNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (!target) {
      setMenuOpen(false);
      return;
    }

    e.preventDefault();
    setMenuOpen(false);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#e0ecfb] shadow-2xs">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 h-16 flex items-center justify-between gap-2 lg:gap-4">
        {/* Left: Personal Identity */}
        <Link
          href="/dhinesh"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex items-center gap-2 sm:gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066ff] rounded-lg"
          aria-label="Dhinesh V - Back to top"
        >
          <span className="relative w-8 h-8 rounded-xl overflow-hidden border border-[#cde0f8] bg-[#edf4fd] shadow-2xs shrink-0">
            <Image
              src="/profile.webp"
              alt="Dhinesh V"
              fill
              className="object-cover"
              sizes="32px"
            />
          </span>
          <span className="text-base sm:text-lg xl:text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-[#0070f3] transition-colors">
            Dhinesh V
          </span>
        </Link>

        {/* Center: Evenly Spaced Navigation Links */}
        <nav
          aria-label="Portfolio Navigation"
          className="hidden lg:flex flex-1 min-w-0 items-center justify-between xl:justify-evenly gap-2 xl:gap-4 px-2 xl:px-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="relative h-9 inline-flex items-center text-xs xl:text-[13px] font-semibold text-slate-600 hover:text-slate-950 whitespace-nowrap transition-colors duration-200 rounded-xs"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Primary CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, "#contact")}
            className="inline-flex items-center gap-1.5 px-3 xl:px-4 py-1.5 xl:py-2 rounded-xl text-xs xl:text-sm font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] shadow-xs transition-colors whitespace-nowrap"
          >
            <span>Contact</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Mobile Actions: Quick Contact + Hamburger */}
        <div className="lg:hidden flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, "#contact")}
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] transition-colors whitespace-nowrap"
          >
            <span>Contact</span>
            <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="p-2 text-slate-700 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-[#0066ff] rounded-lg transition-colors"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <nav
          aria-label="Mobile Portfolio Navigation"
          className="lg:hidden border-t border-[#e0ecfb] bg-white px-6 py-4 flex flex-col gap-2"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="py-2 text-sm font-semibold text-slate-700 hover:text-[#0066ff] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, "#contact")}
            className="mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] transition-colors"
          >
            <span>Contact</span>
            <span aria-hidden="true">→</span>
          </a>
        </nav>
      )}
    </header>
  );
}
