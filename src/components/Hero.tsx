"use client";

import Link from "next/link";
import { TOTAL_PROJECTS_COUNT } from "@/data/projectsData";
import Hero3DMonogram from "@/components/Hero3DMonogram";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-32 sm:pt-44 lg:pt-44 pb-14 sm:pb-16 lg:pb-16 px-6 sm:px-8 lg:px-12 bg-[#f8fafc] bg-tech-grid overflow-hidden border-b border-slate-200/80"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-white via-[#f8fafc]/80 to-transparent pointer-events-none"
      />

      <div className="relative max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Left Column: Crisp Copy & CTAs — flush with navbar logo */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Minimal Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#10b981]" />
            <span className="text-[11px] font-mono font-medium tracking-wider uppercase text-slate-600">
              Software Engineering Studio • India
            </span>
          </div>

          {/* Crisp 2-Line Display Headline */}
          <h1 className="mt-6 font-heading text-4xl sm:text-5xl lg:text-[46px] xl:text-[50px] font-extrabold text-[#0f172a] tracking-[-0.03em] leading-[1.1]">
            <span className="sm:whitespace-nowrap">Custom Software &amp; Apps</span>
            <span className="block mt-1.5">
              Built for{" "}
              <span className="relative inline-block whitespace-nowrap">
                Real Businesses
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 14"
                  preserveAspectRatio="none"
                  className="absolute left-0 -bottom-2 w-full h-3 text-[#10b981]"
                >
                  <path
                    d="M2 10 Q 140 1, 278 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="text-[#10b981]">.</span>
            </span>
          </h1>

          {/* Balanced 2-Line Subtitle (no orphan word) */}
          <p className="mt-7 text-base sm:text-[17px] text-slate-600 max-w-[540px] leading-relaxed">
            Production web platforms, cross-platform mobile apps, and offline-first
            POS billing systems — engineered from idea to launch.
          </p>

          {/* Primary (#0F172A) & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold border border-transparent text-[#f8fafc] bg-[#0f172a] hover:bg-slate-800 shadow-xs hover:shadow-md transition-all active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10b981]"
            >
              <span>Start a Project</span>
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/builds"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold border border-slate-300 bg-white text-[#0f172a] hover:border-slate-400 hover:bg-slate-50 shadow-2xs transition-all active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10b981]"
            >
              <span>Explore {TOTAL_PROJECTS_COUNT} Builds</span>
            </Link>
          </div>

          {/* Subtle Proof Line */}
          <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
            <span>Fixed Pricing</span>
            <span className="text-slate-300" aria-hidden="true">•</span>
            <span>Fast Delivery</span>
            <span className="text-slate-300" aria-hidden="true">•</span>
            <span>Full Ownership</span>
            <span className="text-slate-300" aria-hidden="true">•</span>
            <span>Direct Support</span>
          </div>
        </div>

        {/* Right Column: Interactive 3D Isometric DB Monogram — anchored right to align with CTA */}
        <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
          <Hero3DMonogram />
        </div>
      </div>
    </section>
  );
}
