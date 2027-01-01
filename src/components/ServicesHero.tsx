"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface OrbitNode {
  id: string;
  label: string;
  detail: string;
  angleDeg: number;
  popular?: boolean;
  icon: (cls?: string) => React.ReactNode;
}

const orbitNodes: OrbitNode[] = [
  {
    id: "web",
    label: "Web & SEO",
    detail: "Next.js, React & SEO-ready dashboards",
    angleDeg: -90,
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
  {
    id: "mobile",
    label: "Mobile Apps",
    detail: "Flutter & Android Play Store releases",
    angleDeg: -38.5,
    popular: true,
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "ai-automation",
    label: "AI Automation",
    detail: "Workflow bots & smart integrations",
    angleDeg: 13,
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
  },
  {
    id: "ai-video",
    label: "AI Video Ads",
    detail: "9:16 commercial reels built to convert",
    angleDeg: 64.5,
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: "ecommerce",
    label: "E-commerce",
    detail: "Online stores, Razorpay & stock sync",
    angleDeg: 116,
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    id: "maintenance",
    label: "Support",
    detail: "Updates, hosting, DNS & uptime care",
    angleDeg: 167,
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    id: "custom-software",
    label: "Custom Software",
    detail: "POS, billing & tailored business tools",
    angleDeg: 218.5,
    icon: (cls = "w-5 h-5") => (
      <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
];

export default function ServicesHero() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % orbitNodes.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const scrollToGrid = () => {
    const el = document.getElementById("services-grid");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-28 sm:pt-32 pb-8 sm:pb-10 px-4 sm:px-8 lg:px-12 bg-[#ecfdf5]/60 bg-tech-grid border-b border-slate-200/80 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/4 w-[480px] h-[480px] rounded-full bg-gradient-to-b from-[#10b981]/8 to-transparent blur-3xl pointer-events-none -z-10"
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Copy & CTAs */}
        <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-left">
          <h1 className="animate-slide-in-left text-3xl sm:text-5xl lg:text-[50px] xl:text-[54px] font-black text-slate-950 tracking-tight leading-[1.08]">
            <span className="block">Software &amp; Apps</span>
            <span className="block">Built to Grow</span>
            <span className="block text-[#10b981]">Your Business.</span>
          </h1>

          <p className="animate-fadeIn text-sm sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
            From websites, mobile apps, and POS billing software to AI automation and product video ads — we craft reliable digital solutions tailored to your goals.
          </p>

          <div className="animate-fadeIn flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-3.5 pt-1">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl text-sm font-bold text-white bg-[#10b981] hover:bg-[#059669] shadow-sm hover:shadow-md transition-all active:translate-y-px"
            >
              <span>Get a Quote</span>
              <span aria-hidden="true">→</span>
            </Link>

            <button
              type="button"
              onClick={scrollToGrid}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl text-sm font-bold text-slate-800 bg-white border border-slate-300 hover:border-[#10b981] hover:text-[#10b981] shadow-2xs transition-all cursor-pointer"
            >
              <span>Explore Services</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>

          <div className="animate-fadeIn flex flex-wrap items-center justify-center lg:justify-start gap-x-5 sm:gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-emerald-600 font-bold">✓</span>
              Custom-built for you
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-emerald-600 font-bold">✓</span>
              On-time delivery
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-emerald-600 font-bold">✓</span>
              Full support
            </span>
          </div>
        </div>

        {/* Right Column: Animated Orbital Service Ring */}
        <div
          className="lg:col-span-6 flex flex-col items-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="group/orbit relative w-full max-w-[330px] sm:max-w-[430px] lg:max-w-[460px] aspect-square flex items-center justify-center">
            {/* Soft Ambient Glow */}
            <div
              aria-hidden="true"
              className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#10b981]/15 blur-2xl pointer-events-none"
            />

            {/* Outer Subtle Solid Ring */}
            <div
              aria-hidden="true"
              className="absolute w-[90%] h-[90%] rounded-full border border-[#bfdbfe]/80 pointer-events-none"
            />

            {/* Inner Dashed Rotating Ring */}
            <div
              aria-hidden="true"
              className="absolute w-[72%] h-[72%] rounded-full border-2 border-dashed border-[#93c5fd]/70 animate-[spin_55s_linear_infinite] pointer-events-none"
            />

            {/* Center DhineshBuilds Tile */}
            <div className="relative z-20 w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#10b981] to-[#059669] text-white shadow-[0_16px_38px_rgba(16,185,129,0.35)] flex flex-col items-center justify-center border border-blue-300/40">
              <div className="flex items-center text-2xl sm:text-3xl font-black tracking-tight leading-none">
                <span>D</span>
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 ml-0.5 mt-2 sm:mt-2.5 rounded-full bg-[#34d399] shadow-[0_0_10px_#34d399]" />
              </div>
              <span className="text-[7px] sm:text-[9px] font-mono font-bold tracking-widest uppercase text-blue-100 mt-1 sm:mt-1.5">
                DHINESHBUILDS
              </span>
            </div>

            {/* 7 Orbiting Service Tiles (rotate in circle, counter-rotate to stay upright) */}
            <div className="absolute inset-0 z-20 animate-[spin_36s_linear_infinite] group-hover/orbit:[animation-play-state:paused] pointer-events-none">
              {orbitNodes.map((node, idx) => {
                const isActive = idx === activeIndex;
                const rad = (node.angleDeg * Math.PI) / 180;
                const radiusPct = 36;
                const leftPct = 50 + radiusPct * Math.cos(rad);
                const topPct = 50 + radiusPct * Math.sin(rad);

                return (
                  <div
                    key={node.id}
                    style={{
                      left: `${leftPct.toFixed(2)}%`,
                      top: `${topPct.toFixed(2)}%`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => setActiveIndex(idx)}
                      className={`animate-[spin_36s_linear_infinite_reverse] group-hover/orbit:[animation-play-state:paused] relative w-[68px] h-[68px] sm:w-[88px] sm:h-[88px] lg:w-[94px] lg:h-[94px] rounded-xl sm:rounded-2xl border flex flex-col items-center justify-center gap-1 sm:gap-1.5 px-1 sm:px-2 text-center transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-[#10b981] text-white border-[#10b981] shadow-[0_12px_28px_rgba(16,185,129,0.38)] scale-110 z-30"
                          : "bg-white/95 text-slate-800 border-slate-200 shadow-sm hover:border-[#10b981]/60 hover:scale-105"
                      }`}
                    >
                      {node.popular && (
                        <span className="absolute -top-2 sm:-top-2.5 px-1.5 sm:px-2 py-0.5 rounded-full text-[7px] sm:text-[8px] font-mono font-bold tracking-wider uppercase bg-emerald-500 text-white shadow-xs">
                          Popular
                        </span>
                      )}
                      <span className={isActive ? "text-white" : "text-[#10b981]"}>
                        {node.icon("w-4 h-4 sm:w-5 sm:h-5")}
                      </span>
                      <span className="text-[9px] sm:text-[11px] font-bold leading-tight">
                        {node.label}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
