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
  { name: "Builds", href: "/builds", matchPrefixes: ["/builds", "/our-work", "/projects", "/work"] },
  { name: "Products", href: "/products", matchPrefixes: ["/products"] },
  { name: "Academy", href: "/academy", matchPrefixes: ["/academy", "/certificates"] },
  { name: "Media", href: "/media", matchPrefixes: ["/media", "/connect"] },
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
                className="w-9 h-9 flex items-center justify-center text-slate-500 hover:text-slate-900 rounded-xl bg-slate-100 hover:bg-[#f0f6fe] border border-slate-200/80 transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Mobile Nav Links */}
            <nav className="mt-4 divide-y divide-slate-100" aria-label="Mobile Navigation">
              {navItems.map((item) => {
                const isActive = isItemActive(item);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`group flex items-center justify-between py-3.5 px-2 text-base font-semibold transition-colors ${
                      isActive
                        ? "text-[#0066ff]"
                        : "text-slate-700 hover:text-[#0066ff]"
                    }`}
                  >
                    <span>{item.name}</span>
                    <svg
                      className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 ${
                        isActive ? "text-[#0066ff]" : "text-slate-300 group-hover:text-[#0066ff]"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Drawer Footer Quick Contact & CTA */}
          <div className="pt-4 mt-6 border-t border-slate-200/80 space-y-3">
            <div className="flex items-center gap-1.5 w-full">
              <a
                href="tel:+919025873422"
                aria-label="Call DhineshBuilds"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#0066ff] hover:text-[#0066ff] hover:bg-[#f0f6fe] text-xs font-bold whitespace-nowrap transition-colors"
              >
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>Call</span>
              </a>

              <a
                href={`https://wa.me/919025873422?text=${encodeURIComponent("Hi DhineshBuilds, I would like to discuss a project.")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp DhineshBuilds"
                className="shrink-0 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 text-xs font-bold whitespace-nowrap transition-colors"
              >
                <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3-1.297-4.969-4.328-5.125-4.531-.141-.203-1.219-1.625-1.219-3.094s.766-2.203 1.047-2.5c.266-.297.594-.375.797-.375h.578c.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.219.797-.938 1.016-1.25.219-.313.422-.266.719-.156.297.109 1.875.891 2.203 1.047.313.156.531.234.609.359.078.125.078.734-.172 1.438z" />
                </svg>
                <span>WhatsApp</span>
              </a>

              <a
                href="mailto:dhineshbuilder@gmail.com"
                aria-label="Mail DhineshBuilds"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#0066ff] hover:text-[#0066ff] hover:bg-[#f0f6fe] text-xs font-bold whitespace-nowrap transition-colors"
              >
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Mail</span>
              </a>
            </div>

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] shadow-sm transition-colors"
            >
              <span>Get a Quote</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
