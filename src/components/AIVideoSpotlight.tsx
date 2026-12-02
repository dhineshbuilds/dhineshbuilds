"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import FadeUp from "@/components/FadeUp";
import ProtectedVideoModal from "@/components/ProtectedVideoModal";
import { PROJECTS_DATA, ProjectDetail } from "@/data/projectsData";

interface VideoAdItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  posterSrc: string;
  clientContext: string;
}

const VIDEO_ADS: VideoAdItem[] = [
  {
    id: "durga-gold-jewellery-ad",
    slug: "durga-gold-jewellery-ad",
    title: "Durga Gold – Edition I",
    subtitle: "Instant pledged gold release & same-day cash ad.",
    category: "Retail Jewellery",
    posterSrc: "/projects/durga-gold-ad1-thumb.webp",
    clientContext: "Durga Gold",
  },
  {
    id: "durga-gold-jewellery-ad-2",
    slug: "durga-gold-jewellery-ad-2",
    title: "Durga Gold – Edition II",
    subtitle: "Luxury gold purity testing & instant valuation ad.",
    category: "Retail Jewellery",
    posterSrc: "/projects/durga-gold-ad2-thumb.webp",
    clientContext: "Durga Gold",
  },
  {
    id: "strategy360-performance-marketing-ad",
    slug: "strategy360-performance-marketing-ad",
    title: "Strategy 360 – Performance Ad",
    subtitle: "Podcast-style direct-response marketing commercial.",
    category: "Agency",
    posterSrc: "/projects/strategy360-performance-thumb.webp",
    clientContext: "Strategy 360",
  },
  {
    id: "strategy360-commercial-production-ad",
    slug: "strategy360-commercial-production-ad",
    title: "Strategy 360 – Brand Growth Ad",
    subtitle: "B2B commercial showcasing viral reels & studio shoots.",
    category: "Corporate",
    posterSrc: "/projects/strategy360-commercial-thumb.webp",
    clientContext: "Strategy 360",
  },
];

export default function AIVideoSpotlight() {
  const [activeVideoProject, setActiveVideoProject] =
    useState<ProjectDetail | null>(null);

  const openPreview = (slug: string) => {
    const project = PROJECTS_DATA[slug];
    if (project) {
      setActiveVideoProject(project);
    }
  };

  return (
    <section
      id="ai-video-showcase"
      className="relative py-8 sm:py-10 px-4 sm:px-6 lg:px-8 bg-[#f8fbfe] text-slate-900 border-b border-slate-200/80 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-7">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <FadeUp delay={0} duration={600}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase text-[#0070f3] bg-blue-50 border border-blue-200 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0070f3] animate-pulse" />
              <span>STRATEGY 360 AGENCY • COMMERCIAL AI VIDEO ADS</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-slate-900 tracking-tight leading-[1.1] pt-1">
              Realistic AI Video Ads &amp; Commercials
            </h2>
          </FadeUp>

          <FadeUp delay={80} duration={650}>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              Commercial-grade AI video campaigns produced for Strategy 360
              (Chennai) across retail jewellery, fashion e-commerce, and agency
              launches.
            </p>
          </FadeUp>
        </div>

        {/* 4-Column Protected Video Preview Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-6xl mx-auto items-stretch">
          {VIDEO_ADS.map((ad, idx) => (
            <FadeUp
              key={ad.id}
              delay={120 + idx * 80}
              duration={700}
              className="h-full"
            >
              <div className="group flex flex-col h-full rounded-2xl bg-white border border-slate-200 hover:border-[#0066ff] shadow-2xs hover:shadow-md overflow-hidden transition-all duration-200">
                {/* Clean Thumbnail + Play Trigger */}
                <button
                  type="button"
                  onClick={() => openPreview(ad.slug)}
                  aria-label={`Watch ${ad.title}`}
                  className="relative w-full aspect-[4/3] bg-[#f0f6fe] border-b border-slate-100 overflow-hidden cursor-pointer"
                >
                  <Image
                    src={ad.posterSrc}
                    alt={ad.title}
                    fill
                    className="object-contain object-center p-2 group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-[#09172c]/15 group-hover:bg-[#09172c]/25 transition-colors">
                    <span className="w-11 h-11 rounded-full bg-[#09172c]/85 text-white flex items-center justify-center shadow-lg border border-white/25 group-hover:scale-105 transition-transform">
                      <svg
                        className="w-4 h-4 translate-x-0.5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                </button>

                {/* Card Content & Details */}
                <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold tracking-wider uppercase bg-blue-50 text-[#0070f3] border border-blue-200 whitespace-nowrap">
                        {ad.category}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium truncate">
                        {ad.clientContext}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight leading-snug line-clamp-1">
                      {ad.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-snug font-normal line-clamp-2">
                      {ad.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openPreview(ad.slug)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] shadow-xs transition-colors cursor-pointer"
                  >
                    <span>Watch Video</span>
                    <svg
                      className="w-3.5 h-3.5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Bottom Banner Callout */}
        <FadeUp delay={240} duration={700}>
          <div className="rounded-2xl border border-[#cde0f8] bg-white p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="space-y-0.5">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                Need a High-Converting AI Video Commercial for Your Product?
              </h4>
              <p className="text-[11px] sm:text-xs text-slate-500">
                Studio-grade visual quality, prompt-engineered consistency, and
                delivery in under 48 hours.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/builds?category=ai-videos"
                className="px-3 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Browse All 6 Video Campaigns
              </Link>
              <Link
                href="/contact"
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#0070f3] hover:bg-[#005bb5] shadow-xs transition-colors"
              >
                Commission an Ad →
              </Link>
            </div>
          </div>
        </FadeUp>
      </div>

      <ProtectedVideoModal
        project={activeVideoProject}
        originLabel={
          activeVideoProject ? "Agency • Strategy 360 (Chennai)" : undefined
        }
        onClose={() => setActiveVideoProject(null)}
      />
    </section>
  );
}
