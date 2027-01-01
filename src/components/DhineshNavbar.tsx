"use client";

import { useEffect, useRef, useState } from "react";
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
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [activeId, setActiveId] = useState("about");
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 20);

      if (isOpen) {
        setVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY <= 50) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current + 10) {
        setVisible(false);
      } else if (currentScrollY < lastScrollY.current - 5) {
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const ids = [...NAV_LINKS.map((l) => l.href.slice(1)), "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (!target) {
      setIsOpen(false);
      return;
    }

    e.preventDefault();
    setIsOpen(false);
    setActiveId(id);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-transform duration-300 ease-in-out bg-white/95 backdrop-blur-md border-b border-[#d1fae5] ${
          visible ? "translate-y-0" : "-translate-y-full shadow-none"
        } ${scrolled ? "shadow-sm" : "shadow-2xs"}`}
      >
        {/* Top Scrolling Ticker Bar */}
        <div className="marquee-wrapper w-full h-8 bg-[#10b981] text-white overflow-hidden flex items-center border-b border-[#059669]">
          <div className="animate-marquee flex items-center text-[11px] sm:text-xs font-medium tracking-wide whitespace-nowrap">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 pr-6" aria-hidden={dup === 1}>
                <span>Website &amp; Mobile Engineer &bull; AI Video Creator</span>
                <span className="text-emerald-200" aria-hidden="true">•</span>
                <span>Vibe Coding with Antigravity, Claude &amp; Codex</span>
                <span className="text-emerald-200" aria-hidden="true">•</span>
                <span>15 Projects &bull; 11 Client Builds &bull; 2 Play Store Apps</span>
                <span className="text-emerald-200" aria-hidden="true">•</span>
                <span>AI Ad Video Creation with Google Vids, Veo &amp; Claude</span>
                <span className="text-emerald-200" aria-hidden="true">•</span>
                <a
                  href="#contact"
                  onClick={(e) => handleAnchorClick(e, "#contact")}
                  className="font-semibold hover:text-emerald-100 transition-colors"
                >
                  Work With Me →
                </a>
                <span className="text-emerald-200" aria-hidden="true">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 h-16 flex items-center justify-between gap-2 lg:gap-4">
          {/* Left: Personal Identity */}
          <Link
            href="/dhinesh"
            onClick={(e) => {
              e.preventDefault();
              setIsOpen(false);
              setActiveId("about");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group flex items-center gap-2 sm:gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10b981] rounded-lg"
            aria-label="Dhinesh V - Back to top"
          >
            <span className="relative w-8 h-8 rounded-xl overflow-hidden border border-[#a7f3d0] bg-[#ecfdf5] shadow-2xs shrink-0">
              <Image
                src="/profile.webp"
                alt="Dhinesh V"
                fill
                className="object-cover"
                sizes="32px"
              />
            </span>
            <span className="text-base sm:text-lg xl:text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-[#059669] transition-colors">
              Dhinesh V
            </span>
          </Link>

          {/* Center: Evenly Spaced Navigation Links with Active Scroll-Spy */}
          <nav
            aria-label="Portfolio Navigation"
            className="hidden lg:flex flex-1 min-w-0 items-center justify-between xl:justify-evenly gap-2 xl:gap-4 px-2 xl:px-6"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative h-9 inline-flex items-center text-xs xl:text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 rounded-xs ${
                    isActive
                      ? "text-[#059669]"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#059669] to-[#34d399]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Primary CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, "#contact")}
              className="inline-flex items-center gap-1.5 px-3 xl:px-4 py-1.5 xl:py-2 rounded-xl text-xs xl:text-sm font-bold text-white bg-[#10b981] hover:bg-[#059669] shadow-xs hover:shadow transition-all active:scale-[0.98] whitespace-nowrap"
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
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#10b981] hover:bg-[#059669] transition-colors whitespace-nowrap"
            >
              <span>Contact</span>
              <span aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              className="relative p-2 text-slate-700 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded-lg"
            >
              <div className="w-6 h-5 flex flex-col justify-between items-center relative">
                <span
                  className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ease-in-out ${
                    isOpen ? "rotate-45 translate-y-2.5" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ease-in-out ${
                    isOpen ? "opacity-0 scale-0" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 ease-in-out ${
                    isOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay (Matching DhineshBuilds Navbar) */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-all duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />

        <aside
          className={`absolute top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white border-l border-[#d1fae5] shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 ease-out overflow-y-auto ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-5 border-b border-[#ecfdf5]">
              <Link
                href="/dhinesh"
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  setActiveId("about");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="flex items-center gap-2.5"
              >
                <span className="relative w-7 h-7 rounded-lg overflow-hidden border border-[#a7f3d0] bg-[#ecfdf5]">
                  <Image
                    src="/profile.webp"
                    alt="Dhinesh V"
                    fill
                    className="object-cover"
                    sizes="28px"
                  />
                </span>
                <span className="font-extrabold text-slate-900 text-base">Dhinesh V</span>
              </Link>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 flex items-center justify-center text-slate-500 hover:text-slate-900 rounded-xl bg-slate-100 hover:bg-[#ecfdf5] border border-slate-200/80 transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Mobile Nav Links */}
            <nav className="mt-4 divide-y divide-slate-100" aria-label="Mobile Portfolio Navigation">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className={`group flex items-center justify-between py-3.5 px-2 text-base font-semibold transition-colors ${
                      isActive
                        ? "text-[#10b981]"
                        : "text-slate-700 hover:text-[#10b981]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 ${
                        isActive ? "text-[#10b981]" : "text-slate-300 group-hover:text-[#10b981]"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Drawer Footer CTA */}
          <div className="pt-4 mt-6 border-t border-slate-200/80 space-y-3">
            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, "#contact")}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-sm font-bold text-white bg-[#10b981] hover:bg-[#059669] shadow-xs transition-colors"
            >
              <span>Contact</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
