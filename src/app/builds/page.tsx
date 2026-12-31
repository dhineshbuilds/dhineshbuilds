"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProtectedVideoModal from "@/components/ProtectedVideoModal";
import {
  CategoryKey,
  PROJECTS_DATA,
  CATEGORY_PROJECT_SLUGS,
  ProjectDetail,
} from "@/data/projectsData";

type WorkType = "all" | "client" | "demo";

interface WorkOrigin {
  type: "client" | "demo";
  label: string;
}

const WORK_ORIGINS: Record<string, WorkOrigin> = {
  // Own Products, Demos & Prototypes (6)
  neshcrm: { type: "demo", label: "Own Product • CRM SaaS" },
  neshdm: { type: "demo", label: "Own Product • Automation" },
  "mpnmjec-bus-tracker": { type: "demo", label: "Demo / Prototype" },
  "mpnmjec-driver-app": { type: "demo", label: "Demo / Prototype" },
  "mpnmjec-dispatch-console": { type: "demo", label: "Demo / Prototype" },
  "vanya-ecommerce": { type: "demo", label: "Demo / Prototype" },

  // Zapple Digital Agency Clients — Internship, Chennai, Tamil Nadu (3)
  "bubbleworks-pos": { type: "client", label: "Agency • Zapple Digital (Chennai)" },
  "aletheia-compliance": { type: "client", label: "Agency • Zapple Digital (Chennai)" },
  "zapple-digital": { type: "client", label: "Agency • Zapple Digital (Chennai)" },

  // Strategy 360 Agency Marketing Campaigns — Chennai, Tamil Nadu (6)
  "durga-gold-jewellery-ad": { type: "client", label: "Agency • Strategy 360 (Chennai)" },
  "durga-gold-jewellery-ad-2": { type: "client", label: "Agency • Strategy 360 (Chennai)" },
  "strategy360-performance-marketing-ad": { type: "client", label: "Agency • Strategy 360 (Chennai)" },
  "strategy360-commercial-production-ad": { type: "client", label: "Agency • Strategy 360 (Chennai)" },
  "textile-ecommerce-ad": { type: "client", label: "Agency • Strategy 360 (Chennai)" },
  "app-development-ad": { type: "client", label: "Agency • Strategy 360 (Chennai)" },

  // Direct Clients — Erode, Tamil Nadu (2)
  "invoice-generator": { type: "client", label: "Client • Vela Dry Wash (Erode)" },
  "appu-canteen-pos": { type: "client", label: "Client • Appu Canteen (Erode)" },
};

const CATEGORY_TABS: { key: CategoryKey | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "mobile", label: "Mobile Apps" },
  { key: "websites", label: "Websites" },
  { key: "business", label: "Software & POS" },
  { key: "ai-videos", label: "AI Videos" },
];

const isDemoSlug = (slug: string) => WORK_ORIGINS[slug]?.type === "demo";

const matchesWorkType = (slug: string, workType: WorkType) => {
  if (workType === "client") return !isDemoSlug(slug);
  if (workType === "demo") return isDemoSlug(slug);
  return true;
};

const ALL_SLUGS: string[] = Array.from(
  new Set([
    ...CATEGORY_PROJECT_SLUGS.mobile,
    ...CATEGORY_PROJECT_SLUGS.business,
    ...CATEGORY_PROJECT_SLUGS.websites,
    ...CATEGORY_PROJECT_SLUGS["ai-videos"],
  ])
);

function OurWorkContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const categoryParam = searchParams.get("category")?.toLowerCase() as CategoryKey | undefined;
  const activeCategory: CategoryKey | null =
    categoryParam && ["mobile", "websites", "business", "ai-videos"].includes(categoryParam)
      ? categoryParam
      : null;

  const [workType, setWorkType] = useState<WorkType>("all");
  const [activeVideoProject, setActiveVideoProject] = useState<ProjectDetail | null>(null);

  const baseSlugs = activeCategory
    ? CATEGORY_PROJECT_SLUGS[activeCategory] || []
    : ALL_SLUGS;

  const visibleProjects: ProjectDetail[] = baseSlugs
    .filter((slug) => matchesWorkType(slug, workType))
    .map((slug) => PROJECTS_DATA[slug])
    .filter(Boolean);

  const clientCount = baseSlugs.filter((slug) => !isDemoSlug(slug)).length;
  const demoCount = baseSlugs.filter((slug) => isDemoSlug(slug)).length;

  const getCategoryCount = (key: CategoryKey | "all") => {
    const slugs = key === "all" ? ALL_SLUGS : CATEGORY_PROJECT_SLUGS[key] || [];
    return slugs.filter((slug) => matchesWorkType(slug, workType)).length;
  };

  const handleCategorySelect = (nextCategory: CategoryKey | "all") => {
    if (nextCategory === "all") {
      router.push("/builds", { scroll: false });
    } else {
      router.push(`/builds?category=${nextCategory}`, { scroll: false });
    }
  };

  const handleResetFilters = () => {
    setWorkType("all");
    if (activeCategory) {
      router.push("/builds", { scroll: false });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col justify-between">
      <Navbar />

      <main id="main-content" className="flex-1 bg-white">
        {/* 1. Full-Width Top Banner */}
        <section className="relative pt-28 sm:pt-32 pb-8 sm:pb-10 px-6 sm:px-8 lg:px-12 bg-[#f0f6fe]/60 bg-tech-grid border-b border-slate-200/80 overflow-hidden">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
            <div className="lg:col-span-7 space-y-3.5 text-left">
              <div className="font-mono text-xs font-bold tracking-wider uppercase text-[#0066ff] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
                <span>DHINESHBUILDS • BUILDS</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#09172c] tracking-tight leading-[1.08]">
                Real Problems.
                <span className="block text-[#0066ff]">Engineered Solutions.</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
                Explore our shipped client &amp; agency systems alongside interactive demos and product prototypes.
              </p>
            </div>

            <div className="lg:col-span-5 relative h-48 sm:h-56 lg:h-60 rounded-2xl overflow-hidden border border-[#dbeafe] bg-[#f0f6fe] shadow-xs">
              <Image
                src="/projects/our-work-laptop.jpg"
                alt="DhineshBuilds software engineering 3D laptop showcase"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>
          </div>
        </section>

        {/* 2. Combined Category + Origin Filter Bar, Wide Cards & Bottom CTA */}
        <div className="py-8 sm:py-10 px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* 2-Part Filter Toolbar */}
            <div className="space-y-4">
              {/* Row 1: Category Tabs */}
              <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4">
                {CATEGORY_TABS.map((tab) => {
                  const isActive =
                    tab.key === "all" ? !activeCategory : activeCategory === tab.key;
                  const count = getCategoryCount(tab.key);

                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => handleCategorySelect(tab.key)}
                      className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#0066ff] text-white border-[#0066ff] shadow-xs"
                          : "bg-white text-slate-700 border-slate-200 hover:border-[#0066ff] hover:text-[#0066ff]"
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                          isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Row 2: Results Count + Work-Type Segmented Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm font-medium text-slate-500">
                  Showing <span className="font-bold text-[#09172c]">{visibleProjects.length}</span>{" "}
                  {visibleProjects.length === 1 ? "build" : "builds"}
                </p>

                <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-slate-100 border border-slate-200 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setWorkType("all")}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      workType === "all"
                        ? "bg-[#09172c] text-white shadow-2xs"
                        : "text-slate-600 hover:text-[#09172c]"
                    }`}
                  >
                    <span>All Work</span>
                    <span
                      className={`text-[10px] font-mono ${
                        workType === "all" ? "text-slate-300" : "text-slate-400"
                      }`}
                    >
                      {baseSlugs.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setWorkType("client")}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      workType === "client"
                        ? "bg-white text-[#09172c] shadow-2xs border border-slate-200"
                        : "text-slate-600 hover:text-[#09172c]"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Client &amp; Agency</span>
                    <span className="text-[10px] font-mono text-slate-400">{clientCount}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setWorkType("demo")}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      workType === "demo"
                        ? "bg-white text-[#09172c] shadow-2xs border border-slate-200"
                        : "text-slate-600 hover:text-[#09172c]"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0066ff]" />
                    <span>Demos &amp; Prototypes</span>
                    <span className="text-[10px] font-mono text-slate-400">{demoCount}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Single-Column Wide Showcase Cards */}
            {visibleProjects.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-8 sm:p-10 text-center space-y-3">
                <p className="text-sm sm:text-base font-bold text-[#09172c]">
                  No builds match this filter combination.
                </p>
                <p className="text-xs sm:text-sm text-slate-500">
                  Try switching to All Work or resetting the category filter.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
            <div className="space-y-5 sm:space-y-6">
              {visibleProjects.map((project) => {
                const origin = WORK_ORIGINS[project.slug];
                const isDemo = origin?.type === "demo";
                const originLabel = origin?.label || (isDemo ? "Demo / Prototype" : "Client & Agency Work");
                const highlights = project.coreFeatures.slice(0, 3);
                const isVideoProject = Boolean(project.videoUrl);
                const previewUrl =
                  project.links.liveUrl ||
                  project.links.playStore ||
                  project.videoUrl ||
                  project.links.githubUrl ||
                  "/contact";
                const isExternal = previewUrl.startsWith("http") || previewUrl.startsWith("/videos/");
                const actionLabel = isVideoProject
                  ? "Watch Video"
                  : project.slug === "invoice-generator"
                    ? "Demo Live Preview"
                    : project.links.liveUrl || project.links.playStore
                      ? "Live Preview"
                      : project.links.githubUrl
                        ? "View Code"
                        : "Request Demo";

                return (
                  <article
                    key={project.slug}
                    className="group rounded-2xl bg-white border border-slate-200 hover:border-[#0066ff] shadow-2xs hover:shadow-md transition-all duration-200 p-4 sm:p-6 flex flex-col lg:flex-row gap-5 sm:gap-7 items-stretch"
                  >
                    {/* Left Uncropped 16:10 Image Frame */}
                    {isVideoProject ? (
                      <button
                        type="button"
                        onClick={() => setActiveVideoProject(project)}
                        aria-label={`Watch ${project.title}`}
                        className="relative w-full lg:w-[440px] xl:w-[480px] aspect-[16/10] shrink-0 rounded-xl bg-[#f0f6fe] border border-[#e0ecfb] overflow-hidden cursor-pointer text-left"
                      >
                        <Image
                          src={project.thumbnail || "/profile.webp"}
                          alt={project.title}
                          fill
                          className="object-contain object-center p-2 group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                          sizes="(max-width: 1024px) 100vw, 480px"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-[#09172c]/15 group-hover:bg-[#09172c]/25 transition-colors">
                          <span className="w-12 h-12 rounded-full bg-[#09172c]/85 text-white flex items-center justify-center shadow-lg border border-white/25 group-hover:scale-105 transition-transform">
                            <svg className="w-5 h-5 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </span>
                        </span>
                      </button>
                    ) : (
                      <a
                        href={previewUrl}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="relative w-full lg:w-[440px] xl:w-[480px] aspect-[16/10] shrink-0 rounded-xl bg-[#f0f6fe] border border-[#e0ecfb] overflow-hidden"
                      >
                        <Image
                          src={project.thumbnail || "/profile.webp"}
                          alt={project.title}
                          fill
                          className="object-contain object-center p-2 group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                          sizes="(max-width: 1024px) 100vw, 480px"
                        />
                      </a>
                    )}

                    {/* Right Details */}
                    <div className="flex-1 flex flex-col justify-between space-y-4 text-left min-w-0 py-1">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase bg-[#edf4fd] text-[#0066ff] border border-[#cde0f8]">
                            {project.subcategoryTitle}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                              isDemo
                                ? "bg-slate-50 text-slate-600 border-slate-200"
                                : "bg-emerald-50 text-emerald-700 border-emerald-200"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isDemo ? "bg-slate-400" : "bg-emerald-500"
                              }`}
                            />
                            <span>{originLabel}</span>
                          </span>
                        </div>

                        <h2 className="text-xl sm:text-2xl font-bold text-[#09172c] tracking-tight leading-snug group-hover:text-[#0066ff] transition-colors">
                          {project.title}
                        </h2>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {project.tagline}
                        </p>
                      </div>

                      {/* 3 Key Highlights */}
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 font-medium">
                        {highlights.map((feat) => (
                          <li key={feat.title} className="flex items-start gap-2">
                            <span className="text-[#0066ff] font-bold shrink-0 mt-0.5">✓</span>
                            <span>{feat.title}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 flex items-center justify-end border-t border-slate-100">
                        {isVideoProject ? (
                          <button
                            type="button"
                            onClick={() => setActiveVideoProject(project)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] shadow-xs transition-colors cursor-pointer"
                          >
                            <span>{actionLabel}</span>
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </button>
                        ) : (
                          <a
                            href={previewUrl}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0066ff] hover:bg-[#0052cc] shadow-xs transition-colors"
                          >
                            <span>{actionLabel}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            )}

            {/* Bottom CTA Banner */}
            <section className="rounded-2xl bg-gradient-to-r from-[#f0f6fe] to-[#e6f0fd] border border-[#cde0f8] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-[#cde0f8] flex items-center justify-center text-[#0066ff] shrink-0 shadow-2xs">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="space-y-1">
                  <h2 className="text-lg sm:text-xl font-bold text-[#09172c]">
                    Have a business problem to solve?
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Let&apos;s build a custom web, mobile, POS, or AI solution for your business.
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#09172c] hover:bg-[#0066ff] shadow-xs transition-colors shrink-0"
              >
                <span>Discuss Your Project</span>
                <span aria-hidden="true">→</span>
              </Link>
            </section>
          </div>
        </div>
      </main>

      <Footer />

      <ProtectedVideoModal
        project={activeVideoProject}
        originLabel={activeVideoProject ? WORK_ORIGINS[activeVideoProject.slug]?.label : undefined}
        onClose={() => setActiveVideoProject(null)}
      />
    </div>
  );
}

export default function OurWorkPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center text-sm font-medium text-slate-500">
          Loading work...
        </div>
      }
    >
      <OurWorkContent />
    </Suspense>
  );
}
