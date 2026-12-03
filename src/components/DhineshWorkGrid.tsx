"use client";

import { useState } from "react";
import Image from "next/image";
import FadeUp from "@/components/FadeUp";
import ProtectedVideoModal from "@/components/ProtectedVideoModal";
import { ProjectDetail } from "@/data/projectsData";

export default function DhineshWorkGrid({
  projects,
}: {
  projects: ProjectDetail[];
}) {
  const [activeVideoProject, setActiveVideoProject] =
    useState<ProjectDetail | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => {
          const isVideoProject =
            project.categoryKey === "ai-videos" || Boolean(project.videoUrl);

          return (
            <FadeUp
              key={project.slug}
              delay={(idx % 3) * 80}
              duration={600}
              yOffset={22}
              className="h-full"
            >
              <article className="h-full group rounded-2xl border border-slate-200 bg-[#f8fafc] overflow-hidden flex flex-col justify-between shadow-2xs hover:border-[#0066ff]/50 hover:-translate-y-1 transition-all duration-300">
                <div>
                  <div className="relative aspect-16/10 w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0066ff]">
                        {project.subcategoryTitle}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 truncate">
                        {project.details.status}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#09172c] leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {project.overview.solution}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-white border-t border-slate-200/80 flex flex-wrap items-center gap-4 text-xs font-bold">
                  {project.links.playStore && (
                    <a
                      href={project.links.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:text-emerald-800 transition-colors"
                    >
                      Play Store ↗
                    </a>
                  )}
                  {isVideoProject ? (
                    <button
                      type="button"
                      onClick={() => setActiveVideoProject(project)}
                      className="inline-flex items-center gap-1.5 text-[#0066ff] hover:text-[#0052cc] transition-colors cursor-pointer"
                    >
                      <span>Preview Ad</span>
                      <span aria-hidden="true">▶</span>
                    </button>
                  ) : (
                    project.links.liveUrl && (
                      <a
                        href={project.links.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0066ff] hover:text-[#0052cc] transition-colors"
                      >
                        Live App ↗
                      </a>
                    )
                  )}
                </div>
              </article>
            </FadeUp>
          );
        })}
      </div>

      <ProtectedVideoModal
        project={activeVideoProject}
        originLabel={activeVideoProject?.details.clientOrContext}
        onClose={() => setActiveVideoProject(null)}
      />
    </>
  );
}
