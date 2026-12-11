"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { EDITORIAL_EASE } from "@/components/motion/config";
import { ProjectArtwork } from "@/components/motion/ProjectsShowcase";
import SpotlightCard from "@/components/reactbits/SpotlightCard/SpotlightCard";
import { cn } from "@/lib/cn";
import {
  PROJECT_CATEGORY_LABELS,
  PROJECT_FILTERS,
  PROJECT_STATUS_LABELS,
} from "@/lib/types";
import type { Project, ProjectFilter } from "@/lib/types";

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilter>("ALL");

  const filteredProjects =
    activeFilter === "ALL"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter,
        );

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-white/15 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter kategori proyek"
          className="flex flex-wrap items-center gap-1.5"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.value)}
                className={cn(
                  "relative shrink-0 px-3.5 py-2.5 font-mono text-[9px] font-medium uppercase tracking-[0.1em] transition-colors duration-300 sm:px-4",
                  isActive
                    ? "text-ink"
                    : "text-white/55 hover:text-white",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="portfolio-active-filter"
                    className="absolute inset-0 z-0 bg-lime"
                    transition={{
                      type: "tween",
                      duration: 0.4,
                      ease: EDITORIAL_EASE,
                    }}
                  />
                ) : null}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        <p className="shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
          {String(filteredProjects.length).padStart(2, "0")} Proyek
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <AnimatePresence initial={false} mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="h-full"
            >
              <Link
                href={`/portofolio/${project.slug}`}
                className="group block h-full"
                aria-label={`Lihat studi kasus ${project.title}`}
              >
                <SpotlightCard
                  className="flex h-full flex-col !rounded-none !p-0"
                  style={
                    {
                      "--spotlight-card-surface": "#0B0F14",
                      "--spotlight-card-border": "rgba(255,255,255,0.16)",
                      "--spotlight-card-shadow": "none",
                      borderRadius: 0,
                      padding: 0,
                    } as CSSProperties
                  }
                  spotlightColor="rgba(47,91,255,0.55)"
                  intensity={0.16}
                  spotlightSize={280}
                  softness={0.8}
                  borderGlow={0.4}
                  theme="dark"
                >
                  <ProjectArtwork
                    category={project.category}
                    order={project.displayOrder}
                  />

                  <div className="relative z-[2] flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex min-w-0 items-center justify-between gap-4">
                      <span className="flex min-w-0 items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
                        <span className="h-1.5 w-1.5 shrink-0 bg-royal" />
                        <span className="truncate">
                          {PROJECT_CATEGORY_LABELS[project.category]}
                        </span>
                      </span>
                      <span className="shrink-0 border border-white/20 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-white/55">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {PROJECT_STATUS_LABELS[project.status]}
                      </span>
                    </div>

                    <h3 className="mt-5 break-words text-balance text-[clamp(1.25rem,2.2vw,1.65rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-white">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-[1.7] text-white/65 text-pretty">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/15 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-white/55"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/15 pt-5 text-[10px]">
                      <span className="font-mono uppercase tracking-[0.12em] text-white/45">
                        {project.clientType}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 font-mono font-medium uppercase tracking-[0.12em] text-lime">
                        Studi kasus
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        >
                          ↗
                        </span>
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredProjects.length === 0 ? (
          <div className="border border-white/15 p-8 text-sm text-white/60 md:col-span-2">
            Belum ada studi kasus di kategori ini. Filter lain masih bisa
            dijelajahi.
          </div>
        ) : null}
      </div>
    </div>
  );
}
