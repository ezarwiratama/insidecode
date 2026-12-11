import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CtaBand } from "@/components/pages/CtaBand";
import { EditorialButton } from "@/components/motion/EditorialButton";
import { PageHero } from "@/components/pages/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { getProjects } from "@/lib/api";
import { buildStartHref } from "@/lib/packages";
import { SITE } from "@/lib/site";
import {
  PROJECT_CATEGORY_LABELS,
  PROJECT_STATUS_LABELS,
  type Project,
} from "@/lib/types";

export const dynamic = "force-dynamic";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

async function getProject(slug: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug);
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return { title: "Proyek tidak ditemukan" };
  }

  const path = `/portofolio/${project.slug}`;

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      title: `${project.title} — Inside Code`,
      description: project.summary,
      url: `${SITE.url}${path}`,
      type: "article",
    },
  };
}

const sections = [
  {
    key: "problem",
    index: "01",
    label: "Masalah",
    accent: "text-royal",
  },
  {
    key: "solution",
    index: "02",
    label: "Solusi",
    accent: "text-royal",
  },
  {
    key: "result",
    index: "03",
    label: "Hasil",
    accent: "text-lime",
  },
] as const;

export default async function ProjectDetailPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    notFound();
  }

  const startHref = buildStartHref(project);
  const visibleSections = project.result?.trim()
    ? sections
    : sections.filter((section) => section.key !== "result");

  const body: Record<(typeof sections)[number]["key"], string> = {
    problem: project.problem,
    solution: project.solution,
    result: project.result ?? "",
  };

  return (
    <>
      <PageHero
        index="01"
        label={`Portofolio / ${PROJECT_CATEGORY_LABELS[project.category]}`}
        title={[
          <span key="d-1">{project.title.split("—")[0].trim()}</span>,
          <span key="d-2">
            <span className="font-serif font-normal italic text-lime">
              {project.title.includes("—")
                ? project.title.split("—").slice(1).join("—").trim()
                : project.clientType}
            </span>
          </span>,
        ]}
        intro={<p>{project.summary}</p>}
        actions={
          <>
            {project.liveUrl ? (
              <EditorialButton
                href={project.liveUrl}
                external
                variant="lime"
                size="md"
              >
                Lihat Live Demo
              </EditorialButton>
            ) : null}
            <EditorialButton
              href={startHref}
              variant="outline-light"
              size="md"
            >
              Bikin Seperti Ini
            </EditorialButton>
          </>
        }
        meta={[
          {
            label: "Kategori",
            value: PROJECT_CATEGORY_LABELS[project.category],
          },
          { label: "Tipe", value: PROJECT_STATUS_LABELS[project.status] },
          {
            label: "Teknologi",
            value: `${project.techStack.length} komponen`,
          },
          { label: "Status", value: PROJECT_STATUS_LABELS[project.status] },
        ]}
      >
        <div className="mt-8">
          <Link
            href="/portofolio"
            className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/50 transition-colors hover:text-lime"
          >
            <ArrowLeft
              size={12}
              className="transition-transform duration-300 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Kembali ke portofolio
          </Link>
        </div>
      </PageHero>

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="min-w-0 lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="mono-label flex items-center gap-3 text-ink/55">
                  <span className="h-1.5 w-1.5 bg-royal" />
                  Ringkasan proyek
                </p>

                <dl className="mt-5 border-t border-ink/15">
                  <div className="border-b border-ink/10 py-3">
                    <dt className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35">
                      Tipe proyek
                    </dt>
                    <dd className="mt-1 text-[13px] leading-[1.5] text-ink/75">
                      {PROJECT_STATUS_LABELS[project.status]}
                    </dd>
                  </div>
                  <div className="border-b border-ink/10 py-3">
                    <dt className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35">
                      Klien
                    </dt>
                    <dd className="mt-1 text-[13px] leading-[1.5] text-ink/75">
                      {project.clientType}
                    </dd>
                  </div>
                  <div className="border-b border-ink/10 py-3">
                    <dt className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35">
                      Kategori
                    </dt>
                    <dd className="mt-1 text-[13px] leading-[1.5] text-ink/75">
                      {PROJECT_CATEGORY_LABELS[project.category]}
                    </dd>
                  </div>
                  {project.builtBy ? (
                    <div className="border-b border-ink/10 py-3">
                      <dt className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35">
                        Dibuat oleh
                      </dt>
                      <dd className="mt-1 text-[13px] leading-[1.5] text-ink/75">
                        {project.builtBy}
                      </dd>
                    </div>
                  ) : null}
                  <div className="border-b border-ink/10 py-3">
                    <dt className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35">
                      Tahun
                    </dt>
                    <dd className="mt-1 text-[13px] leading-[1.5] text-ink/75">
                      {project.year ??
                        new Date(project.createdAt).getFullYear()}
                    </dd>
                  </div>
                </dl>

                <p className="mt-6 font-mono text-[8px] uppercase tracking-[0.12em] text-ink/40">
                  Teknologi
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-ink/15 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-ink/55"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 border-t border-ink/15 pt-5">
                  <EditorialButton
                    href={startHref}
                    variant="royal"
                    size="md"
                    className="w-full"
                  >
                    Bikin Seperti Ini
                  </EditorialButton>
                  <p className="mt-3 text-[11px] leading-[1.6] text-ink/40">
                    Brief akan otomatis memilih paket yang paling relevan
                    dengan proyek ini.
                  </p>
                </div>
              </div>
            </aside>

            <div className="min-w-0 lg:col-span-8">
              {visibleSections.map((section, index) => (
                <Reveal key={section.key} delay={index * 0.05}>
                  <article
                    className={
                      index === 0
                        ? "border-t border-ink/15 pt-6"
                        : "mt-10 border-t border-ink/15 pt-6"
                    }
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-[10px] tracking-[0.12em] ${section.accent}`}
                      >
                        {section.index} /
                      </span>
                      <h2 className="text-[clamp(1.5rem,2.8vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                        {section.label}
                      </h2>
                    </div>
                    <p className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-ink/70 text-pretty">
                      {body[section.key]}
                    </p>
                  </article>
                </Reveal>
              ))}

              {project.liveUrl ? (
                <Reveal>
                  <div className="mt-12 flex flex-col gap-5 border-y border-ink/15 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/40">
                        Coba sendiri
                      </p>
                      <p className="mt-1.5 text-sm text-ink/65">
                        Demo dibuka di tab baru. Tidak ada data yang perlu
                        diisi.
                      </p>
                    </div>
                    <EditorialButton
                      href={project.liveUrl}
                      external
                      variant="ink"
                      size="md"
                      className="shrink-0"
                    >
                      Buka Live Demo
                    </EditorialButton>
                  </div>
                </Reveal>
              ) : null}

              <Reveal>
                <div className="mt-8 flex items-start gap-3 border border-ink/15 p-5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-royal/30 font-mono text-[9px] text-royal">
                    i
                  </span>
                  <p className="text-[12px] leading-[1.7] text-ink/55">
                    Proyek ini berstatus{" "}
                    {PROJECT_STATUS_LABELS[project.status].toLowerCase()}. Kami
                    tidak mencantumkan metrik, logo klien, atau testimoni yang
                    belum bisa dibuktikan.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        index="02"
        label="Dari studi kasus ke proyek kamu"
        title={
          <>
            Butuh hasil yang{" "}
            <span className="font-serif font-normal italic text-lime">
              serupa?
            </span>
          </>
        }
        copy={
          <p>
            Bawa konteks proyek ini ke formulir brief. Kami akan membaca
            kebutuhan kamu dan menyesuaikan ruang lingkupnya.
          </p>
        }
        primaryHref={startHref}
        primaryLabel="Mulai Diskusi"
        secondaryHref="/portofolio"
        secondaryLabel="Lihat Proyek Lain"
      />
    </>
  );
}
