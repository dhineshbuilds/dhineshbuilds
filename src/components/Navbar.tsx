"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkItem {
  name: string;
  href: string;
  matchPrefixes?: string[];
}

const navItems: NavLinkItem[] = [
  { name: "Services", href: "/services", matchPrefixes: ["/services"] },
  { name: "Products", href: "/products", matchPrefixes: ["/products"] },
  { name: "Industries", href: "/industries", matchPrefixes: ["/industries"] },
  { name: "Academy", href: "/academy", matchPrefixes: ["/academy", "/certificates"] },
  { name: "Our Work", href: "/projects", matchPrefixes: ["/projects", "/work"] },
  { name: "Company", href: "/company", matchPrefixes: ["/about", "/company", "/contact"] },
  { name: "Connect", href: "/connect", matchPrefixes: ["/connect"] },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const pathname = usePathname();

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

  const isItemActive = (item: NavLinkItem) => {
    if (item.href === "/") return pathname === "/";
    if (item.matchPrefixes) {
      return item.matchPrefixes.some((prefix) => pathname.startsWith(prefix));
    }
    return pathname === item.href;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-transform duration-300 ease-in-out bg-white/95 backdrop-blur-md border-b border-[#e0ecfb] ${
          visible ? "translate-y-0" : "-translate-y-full shadow-none"
        } ${scrolled ? "shadow-sm" : "shadow-2xs"}`}
      >
        {/* Top Scrolling Ticker Bar */}
        <div className="marquee-wrapper w-full h-8 bg-[#0066ff] text-white overflow-hidden flex items-center border-b border-[#0052cc]">
          <div className="animate-marquee flex items-center text-[11px] sm:text-xs font-medium tracking-wide whitespace-nowrap">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 pr-6" aria-hidden={dup === 1}>
                <span>Custom Software &amp; Cloud POS Solutions</span>
                <span className="text-blue-200" aria-hidden="true">•</span>
                <span>Web &amp; Mobile Application Development</span>
                <span className="text-blue-200" aria-hidden="true">•</span>
                <span>AI &amp; Business Workflow Automation</span>
                <span className="text-blue-200" aria-hidden="true">•</span>
                <span>Commercial AI Video Ads &amp; Brand Reels</span>
                <span className="text-blue-200" aria-hidden="true">•</span>
                <Link
                  href="/contact"
                  className="font-semibold hover:text-blue-100 transition-colors"
                >
                  Start a Project with DhineshBuilds →
                </Link>
                <span className="text-blue-200" aria-hidden="true">•</span>
              </div>
            ))}
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 h-16 flex items-center justify-between gap-2 lg:gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="group flex items-center gap-2 sm:gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066ff] rounded-lg"
            aria-label="DhineshBuilds - Back to home"
          >
            <div className="relative flex items-center justify-center px-2 sm:px-2.5 h-8 rounded-xl bg-[#edf4fd] border border-[#cde0f8] shadow-2xs group-hover:scale-105 group-hover:shadow-[0_0_16px_rgba(0,242,254,0.35)] group-hover:border-[#0070f3]/40 transition-all duration-300">
              <span className="font-black text-slate-900 text-sm tracking-tight font-sans">
                D
              </span>
              <span className="w-1.5 h-1.5 ml-1 rounded-full bg-[#00f2fe] shadow-[0_0_8px_#00f2fe] animate-pulse" />
            </div>

            <span className="text-base sm:text-lg xl:text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-[#0070f3] transition-colors">
              DhineshBuilds
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex flex-1 min-w-0 items-center justify-between xl:justify-evenly gap-2 xl:gap-4 px-2 xl:px-6"
            aria-label="Main Navigation"
          >
            {navItems.map((item) => {
              const isActive = isItemActive(item);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative h-9 inline-flex items-center text-xs xl:text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 ${
                    isActive ? "text-[#0070f3]" : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#0070f3] to-[#00c2ff]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-3 xl:px-4 py-1.5 xl:py-2 rounded-xl text-xs xl:text-sm font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] shadow-xs hover:shadow transition-all active:scale-[0.98] whitespace-nowrap"
            >
              <span>Get a Quote</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Mobile Actions: Quick Quote Pill + Hamburger */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] transition-colors whitespace-nowrap"
            >
              <span>Get a Quote</span>
              <span aria-hidden="true">→</span>
            </Link>

            <button
              type="button"
              className="relative p-2 text-slate-700 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0070f3] rounded-lg"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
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

      {/* Mobile Drawer Overlay */}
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
          className={`absolute top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white border-l border-[#e0ecfb] shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 ease-out overflow-y-auto ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-5 border-b border-[#eef5fd]">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2"
              >
                <div className="flex items-center justify-center px-2 h-7 rounded-lg bg-[#edf4fd] border border-[#cde0f8]">
                  <span className="font-black text-slate-900 text-xs">D</span>
                  <span className="w-1.5 h-1.5 ml-1 rounded-full bg-[#00f2fe]" />
                </div>
                <span className="font-extrabold text-slate-900 text-base">DhineshBuilds</span>
              </Link>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-[#f0f6fe] transition-colors"
                aria-label="Close menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Mobile Nav Links */}
            <nav className="mt-5 space-y-1.5" aria-label="Mobile Navigation">
              {navItems.map((item) => {
                const isActive = isItemActive(item);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-[#f0f7ff] text-[#0070f3]"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Drawer Footer CTA */}
          <div className="pt-5 mt-6 border-t border-[#eef5fd] space-y-3">
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] shadow-sm transition-colors"
            >
              <span>Get a Quote</span>
              <span aria-hidden="true">→</span>
            </Link>

            <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for new projects</span>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
