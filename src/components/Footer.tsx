"use client";

import Link from "next/link";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-[#09172c] border-t border-slate-800/80 py-10 sm:py-12 px-6 sm:px-8 lg:px-12 text-slate-300">
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-10">
        {/* 4-COLUMN SITEMAP GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Column 1: Brand & Bio */}
          <div className="col-span-2 md:col-span-4 lg:col-span-3 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center px-2.5 h-8 rounded-xl bg-white/10 border border-white/15">
                <span className="font-black text-white text-sm tracking-tight font-sans">
                  D
                </span>
                <span className="w-1.5 h-1.5 ml-1 rounded-full bg-[#00f2fe] shadow-[0_0_8px_#00f2fe] animate-pulse" />
              </div>
              <span className="font-extrabold text-white tracking-tight text-lg">
                DhineshBuilds
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Custom software, web platforms, Play Store mobile apps, AI automation, and commercial video production built to grow your business.
            </p>

            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 border border-emerald-400/25 text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Available for New Projects &amp; Roles</span>
            </div>
          </div>

          {/* Column 2: Core Navigation */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#00c2ff] transition-colors focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-[#00c2ff] transition-colors focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/builds"
                  className="hover:text-[#00c2ff] transition-colors focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  Builds
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-[#00c2ff] transition-colors focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  Products
                </Link>
              </li>
              <li>
                <a
                  href="https://neshvo.dhineshbuilds.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00c2ff] transition-colors focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  Neshvo ↗
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#00c2ff] transition-colors focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs font-semibold text-white"
                >
                  Get a Quote →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Disciplines */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Solutions
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/builds?category=mobile"
                  className="hover:text-[#00c2ff] transition-colors focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  Mobile Apps
                </Link>
              </li>
              <li>
                <Link
                  href="/builds?category=websites"
                  className="hover:text-[#00c2ff] transition-colors focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  Web Platforms
                </Link>
              </li>
              <li>
                <Link
                  href="/builds?category=business"
                  className="hover:text-[#00c2ff] transition-colors focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  POS &amp; Billing
                </Link>
              </li>
              <li>
                <Link
                  href="/builds?category=ai-videos"
                  className="hover:text-[#00c2ff] transition-colors focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  AI Video Ads
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect & Direct */}
          <div className="col-span-2 md:col-span-4 lg:col-span-5 space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Connect
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm">
              <li>
                <a
                  href="https://github.com/dhineshbuilds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00c2ff] transition-colors inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  <span>GitHub (@dhineshbuilds)</span>
                  <span className="text-[10px] text-slate-500" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/dhineshbuilds/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00c2ff] transition-colors inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  <span>LinkedIn (@dhineshbuilds)</span>
                  <span className="text-[10px] text-slate-500" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/dhinesh.builds/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00c2ff] transition-colors inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  <span>Instagram (@dhinesh.builds)</span>
                  <span className="text-[10px] text-slate-500" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/dhinesh.builds/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00c2ff] transition-colors inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  <span>Facebook (@dhinesh.builds)</span>
                  <span className="text-[10px] text-slate-500" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919025873422"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00c2ff] transition-colors inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  <span>WhatsApp Direct</span>
                  <span className="text-[10px] text-slate-500" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://whatsapp.com/channel/0029VbEhCplJkK7AZnzByg3c"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00c2ff] transition-colors inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  <span>WhatsApp Channel</span>
                  <span className="text-[10px] text-slate-500" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@Dhineshbuilds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00c2ff] transition-colors inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  <span>YouTube (@Dhineshbuilds)</span>
                  <span className="text-[10px] text-slate-500" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/dhineshbuilds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00c2ff] transition-colors inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  <span>X (@dhineshbuilds)</span>
                  <span className="text-[10px] text-slate-500" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://substack.com/@dhineshbuilds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00c2ff] transition-colors inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  <span>Substack (@dhineshbuilds)</span>
                  <span className="text-[10px] text-slate-500" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.reddit.com/user/dhineshbuilds/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00c2ff] transition-colors inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  <span>Reddit (u/dhineshbuilds)</span>
                  <span className="text-[10px] text-slate-500" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/dhineshbuilds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#00c2ff] transition-colors inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs"
                >
                  <span>Telegram (@dhineshbuilds)</span>
                  <span className="text-[10px] text-slate-500" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:dhineshbuilder@gmail.com"
                  className="hover:text-[#00c2ff] transition-colors inline-flex items-center gap-1 focus-visible:outline-2 focus-visible:outline-[#00c2ff] rounded-xs truncate max-w-full"
                >
                  <span>dhineshbuilder@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM METADATA BAR */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-center sm:text-left">
            <span>© 2026 DhineshBuilds. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-600" aria-hidden="true">•</span>
            <span>Tamil Nadu, India • IST (UTC+5:30)</span>
          </div>

          <div className="flex items-center">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top of page"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-200 bg-white/5 border border-white/15 hover:bg-[#0066ff] hover:border-[#0066ff] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00c2ff] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <span className="text-xs" aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
