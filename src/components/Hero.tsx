"use client";

import Link from "next/link";
import { TOTAL_PROJECTS_COUNT } from "@/data/projectsData";

const HERO_PILLARS = [
  {
    title: "Web Platforms",
    description: "Custom websites, e-commerce & client portals.",
    href: "/builds?category=websites",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
      </svg>
    ),
  },
  {
    title: "Mobile Apps",
    description: "Cross-platform iOS & Android applications.",
    href: "/builds?category=mobile",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "POS & Billing",
    description: "Cloud & offline-first billing with thermal print.",
    href: "/builds?category=business",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
      </svg>
    ),
  },
  {
    title: "AI Video Ads",
    description: "Studio-grade commercial reels & brand campaigns.",
    href: "/builds?category=ai-videos",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 sm:pt-36 pb-14 sm:pb-20 px-6 sm:px-8 lg:px-12 bg-[#f0f6fe]/60 bg-tech-grid overflow-hidden border-b border-slate-200/80"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-gradient-to-b from-[#0066ff]/8 to-transparent blur-3xl pointer-events-none -z-10"
      />

      <div className="max-w-6xl w-full mx-auto flex flex-col items-center text-center space-y-6 sm:space-y-7">
        {/* Brand Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#0066ff]" />
          <span className="text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase text-slate-700">
            DhineshBuilds • Software &amp; AI Studio
          </span>
        </div>

        {/* Concrete Value Proposition Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-black text-[#09172c] tracking-tight leading-[1.08] max-w-4xl">
          Custom Apps, POS Software &amp; AI Video
          <span className="block text-[#0066ff] mt-1">
            Built for Real Businesses.
          </span>
        </h1>

        {/* Concise 1-Sentence Description */}
        <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl leading-relaxed">
          We design and ship production web platforms, mobile apps, billing POS
          systems, and commercial AI video campaigns — from idea to launch.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] shadow-xs hover:shadow-md transition-all active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066ff]"
          >
            <span>Start a Project</span>
            <span aria-hidden="true">→</span>
          </Link>

          <Link
            href="/builds"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold border border-slate-300 bg-white text-[#09172c] hover:border-[#0066ff] hover:text-[#0066ff] shadow-2xs transition-all active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066ff]"
          >
            <span>Explore {TOTAL_PROJECTS_COUNT} Builds</span>
          </Link>
        </div>

        {/* 4-Column Capability Bento Strip */}
        <div className="w-full pt-4 sm:pt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 text-left">
          {HERO_PILLARS.map((pillar) => (
            <Link
              key={pillar.title}
              href={pillar.href}
              className="group rounded-2xl bg-white border border-slate-200 hover:border-[#0066ff] p-5 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#edf4fd] border border-[#cde0f8] text-[#0066ff] flex items-center justify-center group-hover:bg-[#0066ff] group-hover:text-white group-hover:border-[#0066ff] transition-colors">
                  {pillar.icon}
                </div>
                <span
                  aria-hidden="true"
                  className="text-sm font-bold text-slate-300 group-hover:text-[#0066ff] group-hover:translate-x-0.5 transition-all"
                >
                  →
                </span>
              </div>

              <div className="space-y-1">
                <h2 className="text-base font-bold text-[#09172c] group-hover:text-[#0066ff] transition-colors">
                  {pillar.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
