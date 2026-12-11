"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { EditorialButton } from "@/components/motion/EditorialButton";
import { EDITORIAL_EASE } from "@/components/motion/config";
import SpotlightCard from "@/components/reactbits/SpotlightCard/SpotlightCard";
import { cn } from "@/lib/cn";
import {
  PROJECT_CATEGORY_LABELS,
  PROJECT_FILTERS,
  PROJECT_STATUS_LABELS,
} from "@/lib/types";
import type {
  Project,
  ProjectCategory,
  ProjectFilter,
} from "@/lib/types";

function UmkmArtwork() {
  return (
    <div className="absolute inset-4 border border-white/20 bg-navy sm:inset-5">
      <div className="flex h-8 items-center justify-between border-b border-white/15 px-3">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
        </div>
        <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/40">
          rasabumi.id
        </span>
        <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-lime">
          Live
        </span>
      </div>

      <div className="grid h-[calc(100%-2rem)] grid-cols-[1.15fr_0.85fr] gap-3 p-3 sm:p-4">
        <div className="flex min-w-0 flex-col justify-between">
          <div>
            <p className="font-mono text-[7px] uppercase tracking-[0.12em] text-lime">
              Katering rumahan / Semarang
            </p>
            <p className="mt-2 font-serif text-[clamp(1.35rem,3.1vw,1.9rem)] italic leading-[1.05] text-white">
              Rasa asli,
              <br />
              diantar hangat.
            </p>
            <div className="mt-3 h-px w-10 bg-lime" />
          </div>
          <div>
            <div className="mb-2 flex gap-2">
              {["Nasi", "Lauk", "Paket"].map((label, index) => (
                <span
                  key={label}
                  className={cn(
                    "border px-1.5 py-1 font-mono text-[6px] uppercase tracking-[0.1em]",
                    index === 0
                      ? "border-lime bg-lime text-ink"
                      : "border-white/20 text-white/45",
                  )}
                >
                  {label}
                </span>
              ))}
            </div>
            <div className="inline-flex items-center gap-2 bg-white px-2.5 py-1.5 text-[7px] font-semibold text-ink">
              Pesan via WhatsApp
              <ArrowUpRight size={8} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {[
            ["01", "Nasi Liwet", "Rp 38k"],
            ["02", "Sambal Bumi", "Rp 24k"],
            ["03", "Paket Rapat", "Rp 120k"],
            ["04", "Tumpeng", "Rp 285k"],
          ].map(([no, name, price]) => (
            <div
              key={no}
              className="flex min-w-0 flex-col justify-between border border-white/15 bg-white/[0.06] p-1.5 sm:p-2"
            >
              <span className="font-mono text-[6px] text-white/25">
                {no}
              </span>
              <div className="min-w-0">
                <span className="block h-5 w-5 rounded-full border border-lime/50 bg-royal/50" />
                <p className="mt-1.5 break-words text-[6px] font-medium leading-tight text-white/80 sm:text-[7px]">
                  {name}
                </p>
                <p className="mt-0.5 break-words font-mono text-[5.5px] text-lime sm:text-[6px]">
                  {price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CorporateArtwork() {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute -bottom-10 -left-5 font-serif text-[13rem] italic leading-none text-white/[0.055]"
      >
        BK
      </div>
      <div className="absolute inset-4 border border-white/25 bg-white sm:inset-5">
        <div className="flex h-8 items-center justify-between border-b border-ink/15 px-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 bg-royal" />
            <span className="font-mono text-[7px] font-semibold uppercase tracking-[0.1em] text-ink">
              Baja Karya
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[6px] uppercase tracking-[0.1em] text-ink/35">
              Projects / Tender
            </span>
            <span className="h-3 w-px bg-ink/15" />
            <span className="h-1.5 w-1.5 bg-lime" />
          </div>
        </div>

        <div className="grid h-[calc(100%-2rem)] grid-cols-[1.35fr_0.65fr]">
          <div className="flex flex-col justify-between border-r border-ink/10 bg-navy p-3 text-white sm:p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[6px] uppercase tracking-[0.12em] text-white/40">
                Proyek konsep / Jepara
              </span>
              <ArrowUpRight size={10} className="text-lime" />
            </div>
            <div>
              <p className="max-w-[220px] font-serif text-[clamp(1.35rem,2.9vw,1.9rem)] italic leading-[1.05]">
                Membangun yang bertahan.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className="h-px w-8 bg-lime" />
                <span className="font-mono text-[6px] uppercase tracking-[0.1em] text-lime">
                  Agribusiness / Contractor
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Proyek", "Tender", "Profil"].map((item) => (
                <div
                  key={item}
                  className="border-t border-white/20 pt-1.5 font-mono text-[6px] uppercase tracking-[0.05em] text-white/55"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between p-3">
            <div>
              <p className="font-mono text-[6px] uppercase tracking-[0.12em] text-ink/35">
                Tender desk
              </p>
              <p className="mt-1 font-serif text-xl italic leading-[1.05] text-ink">
                Akses
                <br />
                dokumen.
              </p>
            </div>
            <div className="space-y-1.5">
              {["PT Sawit Nusantara", "Dinas PUPR", "Koperasi Tani"].map(
                (item, index) => (
                  <div
                    key={item}
                    className="flex items-center justify-between border-b border-ink/10 pb-1.5"
                  >
                    <span className="text-[6px] text-ink/55">{item}</span>
                    <span
                      className={cn(
                        "h-1 w-1",
                        index === 0 ? "bg-lime" : "bg-royal/45",
                      )}
                    />
                  </div>
                ),
              )}
            </div>
            <span className="inline-flex w-fit bg-royal px-2 py-1 font-mono text-[6px] uppercase tracking-[0.08em] text-white">
              Lihat arsip
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

function IotArtwork() {
  return (
    <div className="absolute inset-4 border border-white/20 bg-ink sm:inset-5">
      <div className="flex h-8 items-center justify-between border-b border-white/15 px-3">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
          <span className="font-mono text-[7px] uppercase tracking-[0.12em] text-white/65">
            AeroTani / Env-01
          </span>
        </div>
        <span className="font-mono text-[6px] uppercase tracking-[0.12em] text-white/30">
          Realtime · 5s
        </span>
      </div>

      <div className="grid h-[calc(100%-2rem)] grid-rows-[auto_1fr_auto] gap-2.5 p-3 sm:p-4">
        <div className="grid grid-cols-3 gap-2">
          {[
            ["Suhu", "28.4", "°C", "text-lime"],
            ["Kelembapan", "74", "%", "text-white"],
            ["CO₂", "412", "ppm", "text-royal"],
          ].map(([label, value, unit, color]) => (
            <div
              key={label}
              className="border border-white/15 bg-white/[0.035] px-2 py-1.5"
            >
              <p className="font-mono text-[5px] uppercase tracking-[0.1em] text-white/30">
                {label}
              </p>
              <p
                className={cn(
                  "mt-0.5 font-mono text-sm leading-none tracking-[-0.04em] sm:text-base",
                  color,
                )}
              >
                {value}
                <span className="ml-0.5 text-[6px] text-white/35">
                  {unit}
                </span>
              </p>
            </div>
          ))}
        </div>

        <div className="relative overflow-hidden border border-white/15 bg-white/[0.025]">
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-2 py-1.5">
            <span className="font-mono text-[5px] uppercase tracking-[0.1em] text-white/30">
              Kelembapan / 24 jam
            </span>
            <span className="font-mono text-[5px] text-lime">● optimal</span>
          </div>
          <svg
            viewBox="0 0 400 120"
            className="absolute inset-x-0 bottom-0 h-[80%] w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="iot-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2F5BFF" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#2F5BFF" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 50, 80, 110].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="400"
                y2={y}
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="1"
              />
            ))}
            <path
              d="M0 88 C25 82, 35 70, 58 74 S92 92, 116 75 S148 42, 175 55 S215 82, 240 60 S275 30, 302 44 S350 72, 400 32 L400 120 L0 120 Z"
              fill="url(#iot-area)"
            />
            <path
              d="M0 88 C25 82, 35 70, 58 74 S92 92, 116 75 S148 42, 175 55 S215 82, 240 60 S275 30, 302 44 S350 72, 400 32"
              fill="none"
              stroke="#D4F53C"
              strokeWidth="1.6"
            />
            <circle cx="302" cy="44" r="3" fill="#D4F53C" />
            <circle
              cx="302"
              cy="44"
              r="7"
              fill="none"
              stroke="#D4F53C"
              strokeOpacity="0.3"
            />
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-1.5">
          <span className="font-mono text-[5px] uppercase tracking-[0.1em] text-white/25">
            Node 01 — Greenhouse A
          </span>
          <span className="flex items-center gap-1 font-mono text-[5px] uppercase tracking-[0.1em] text-lime">
            <span className="h-1 w-1 bg-lime" />
            Terhubung
          </span>
        </div>
      </div>
    </div>
  );
}

export function ProjectArtwork({
  category,
  order,
}: {
  category: ProjectCategory;
  order: number;
}) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-white/15 bg-ink text-white">
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_0%,rgba(11,26,92,0.8),transparent_75%)]" />
      {category === "UMKM_WEB" ? <UmkmArtwork /> : null}
      {category === "CUSTOM_SYSTEM" ? <CorporateArtwork /> : null}
      {category === "IOT_DASHBOARD" ? <IotArtwork /> : null}
      <span className="absolute left-3 top-2 z-10 border border-lime/50 bg-ink/85 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-lime">
        Proyek konsep
      </span>
      <span className="absolute right-3 top-2 z-10 font-mono text-[10px] uppercase tracking-[0.12em] text-white/40">
        Portofolio / {String(order).padStart(2, "0")}
      </span>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onDetail,
}: {
  project: Project;
  index: number;
  onDetail: (project: Project) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      whileHover={{
        y: -4,
        transition: { duration: 0.35, ease: EDITORIAL_EASE },
      }}
      className="h-full"
    >
      <SpotlightCard
        className="group flex h-full flex-col !rounded-none !p-0"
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
            <span className="flex min-w-0 items-center gap-2.5 font-mono text-label uppercase tracking-[0.12em] text-white/60">
              <span className="h-1.5 w-1.5 shrink-0 bg-royal" />
              <span className="truncate">
                {PROJECT_CATEGORY_LABELS[project.category]}
              </span>
            </span>
            <span className="shrink-0 border border-white/20 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-white/60">
              {String(index + 1).padStart(2, "0")} /{" "}
              {PROJECT_STATUS_LABELS[project.status]}
            </span>
          </div>

          <h3 className="mt-5 line-clamp-2 break-words text-[clamp(1.25rem,2.2vw,1.6rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-white">
            {project.title}
          </h3>
          <p className="mt-3 text-secondary leading-[1.65] text-white/70 text-pretty">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="border border-white/15 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-white/55"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-3 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => onDetail(project)}
              className="inline-flex items-center gap-1.5 self-start font-mono text-label font-medium uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-lime"
            >
              Detail
              <span aria-hidden="true">↗</span>
            </button>
            {project.liveUrl ? (
              <EditorialButton
                href={project.liveUrl}
                external
                variant="outline-light"
                size="sm"
                className="w-full sm:w-auto"
              >
                Lihat Live Demo
              </EditorialButton>
            ) : null}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
    >
      <button
        type="button"
        aria-label="Tutup detail proyek"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-ink/85"
        tabIndex={-1}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        initial={{ opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
        className="relative max-h-[86svh] w-full max-w-2xl overflow-y-auto border border-white/20 bg-ink p-6 text-white sm:p-8"
      >
        <div className="flex items-start justify-between gap-5">
          <div className="min-w-0">
            <p className="mono-label text-white/55">
              {PROJECT_CATEGORY_LABELS[project.category]}
            </p>
            <h3
              id="project-dialog-title"
              className="mt-3 break-words text-balance text-[clamp(1.5rem,3.4vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.04em]"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Tutup detail proyek"
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-ink"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-[1.75] text-white/70 text-pretty">
          {project.summary}
        </p>

        <div className="mt-7 grid gap-6 border-y border-white/15 py-6 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
              Masalah
            </p>
            <p className="mt-2 text-[13px] leading-[1.7] text-white/70">
              {project.problem}
            </p>
          </div>
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-lime">
              Solusi
            </p>
            <p className="mt-2 text-[13px] leading-[1.7] text-white/70">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="border border-white/15 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-white/55"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/35">
            {project.clientType}
          </p>
          {project.liveUrl ? (
            <EditorialButton
              href={project.liveUrl}
              external
              variant="lime"
              size="md"
              className="w-full sm:w-auto"
            >
              Lihat Live Demo
            </EditorialButton>
          ) : null}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectsShowcase({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilter>("ALL");
  const [selected, setSelected] = useState<Project | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredProjects =
    activeFilter === "ALL"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter,
        );

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <div className="mt-12 lg:mt-16">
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
                  "relative shrink-0 px-4 py-2.5 font-mono text-label font-medium uppercase tracking-[0.1em] transition-colors duration-300 sm:px-4",
                  isActive
                    ? "text-ink"
                    : "text-white/55 hover:text-white",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="activeFilterTab"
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

        <p className="shrink-0 font-mono text-label uppercase tracking-[0.12em] text-white/45">
          {String(filteredProjects.length).padStart(2, "0")} Proyek
        </p>
      </div>

      <div className="mt-6 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence initial={false} mode="popLayout">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onDetail={setSelected}
            />
          ))}
        </AnimatePresence>

        {filteredProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="border border-white/15 p-8 text-sm text-white/60"
          >
            Belum ada studi kasus di kategori ini.
          </motion.div>
        ) : null}
      </div>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {selected ? (
                <ProjectDialog
                  project={selected}
                  onClose={() => setSelected(null)}
                />
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </div>
  );
}
