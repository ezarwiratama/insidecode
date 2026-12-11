import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { CtaBand } from "@/components/pages/CtaBand";
import { PageHero } from "@/components/pages/PageHero";
import { FaqAccordion } from "@/components/motion/FaqAccordion";
import { EditorialButton } from "@/components/motion/EditorialButton";
import { Reveal } from "@/components/motion/Reveal";
import type { ServiceConfig } from "@/lib/services";
import type { ServicePackage } from "@/lib/types";

export function SegmentLanding({
  config,
  servicePackage,
}: {
  config: ServiceConfig;
  servicePackage?: ServicePackage;
}) {
  return (
    <>
      <PageHero
        index={config.index}
        label={config.label}
        title={config.title.map((line, index) =>
          line.accent ? (
            <span
              key={index}
              className="font-serif font-normal italic text-lime"
            >
              {line.text}
            </span>
          ) : (
            <span key={index}>{line.text}</span>
          ),
        )}
        intro={
          <>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-lime">
              {config.kicker}
            </p>
            <p className="mt-3">{config.intro}</p>
          </>
        }
        actions={
          <>
            <EditorialButton
              href={`/start?package=${config.packageCode}`}
              variant="lime"
              size="md"
            >
              Mulai Diskusi
            </EditorialButton>
            <EditorialButton
              href="/#paket"
              variant="outline-light"
              size="md"
            >
              Lihat Paket
            </EditorialButton>
          </>
        }
        meta={[
          { label: "Cocok untuk", value: config.audience },
          {
            label: "Paket utama",
            value: servicePackage?.name ?? "Custom",
          },
          {
            label: "Estimasi",
            value: servicePackage?.deliveryTime ?? "Sesuai scope",
          },
          {
            label: "Mulai dari",
            value: servicePackage?.startingPrice ?? "Hubungi kami",
          },
        ]}
      />

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-8 border-t border-ink/15 pt-5 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mono-label flex items-center gap-3 text-ink/60">
                <span className="text-royal">01 /</span>
                Masalah
              </p>
              <h2 className="mt-6 max-w-[16ch] text-[clamp(1.8rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                Yang biasanya{" "}
                <span className="font-serif font-normal italic text-royal">
                  tidak terlihat.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-xl text-sm leading-[1.75] text-ink/60 text-pretty lg:ml-auto">
                Sebelum bicara solusi, kami ingin memastikan masalahnya
                benar. Tiga pola ini paling sering kami temui saat
                memetakan kebutuhan.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-3">
            {config.problems.map((problem, index) => (
              <Reveal key={problem.title} delay={index * 0.06}>
                <div className="min-w-0 border-t border-ink/20 pt-5">
                  <span className="font-mono text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1] tracking-[-0.05em] text-royal">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-5 text-balance text-lg font-semibold tracking-[-0.025em]">
                    {problem.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-[1.7] text-ink/60 text-pretty">
                    {problem.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {config.types ? (
            <div className="mt-20 border-t border-ink/20 pt-8 lg:mt-24">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="mono-label flex items-center gap-3 text-ink/60">
                    <span className="text-royal">Jenis /</span>
                    Pilih bentuk yang paling dekat
                  </p>
                  <h2 className="mt-5 max-w-[20ch] text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                    Tiga bentuk{" "}
                    <span className="font-serif font-normal italic text-royal">
                      website.
                    </span>
                  </h2>
                </div>
                <p className="max-w-sm text-[13px] leading-[1.7] text-ink/55 text-pretty sm:text-right">
                  Bisa mulai dari salah satu, lalu berkembang tanpa membangun
                  ulang fondasinya.
                </p>
              </div>

              <div className="mt-10 grid gap-5 lg:grid-cols-3">
                {config.types.map((type, index) => (
                  <article
                    key={type.id}
                    id={type.id}
                    className="min-w-0 scroll-mt-28 border border-ink/15 p-5 sm:p-6"
                  >
                    <span className="font-mono text-[10px] tracking-[0.12em] text-royal">
                      {String(index + 1).padStart(2, "0")} /
                    </span>
                    <h3 className="mt-4 break-words text-[clamp(1.2rem,2vw,1.45rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
                      {type.label}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-[1.7] text-ink/60 text-pretty">
                      {type.copy}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-ink/10 pt-4">
                      {type.points.map((point) => (
                        <li
                          key={point}
                          className="flex min-w-0 items-start gap-2.5 text-[12px] leading-[1.6] text-ink/65"
                        >
                          <Check
                            size={11}
                            strokeWidth={2}
                            className="mt-[3px] shrink-0 text-royal"
                            aria-hidden="true"
                          />
                          <span className="min-w-0">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/15 bg-[radial-gradient(120%_100%_at_50%_0%,#0B1A5C_0%,#0B0F14_72%)] text-white">
        <div className="container-editorial section-pad relative">
          <div className="grid gap-8 border-t border-white/15 pt-5 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mono-label flex items-center gap-3 text-white/60">
                <span className="text-lime">02 /</span>
                Yang kamu terima
              </p>
              <h2 className="mt-6 max-w-[15ch] text-[clamp(1.8rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                Hasil yang bisa{" "}
                <span className="font-serif font-normal italic text-lime">
                  dicek.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-xl text-sm leading-[1.75] text-white/65 text-pretty lg:ml-auto">
                Bukan daftar fitur yang terdengar mewah, tetapi
                bagian-bagian yang benar-benar kamu gunakan setelah
                peluncuran.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2">
            {config.deliverables.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="min-w-0 border-t border-white/15 pt-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[10px] tracking-[0.12em] text-lime">
                      {String(index + 1).padStart(2, "0")} /
                    </span>
                    <Check
                      size={14}
                      strokeWidth={2}
                      className="text-lime/70"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-[-0.025em]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-md text-[13px] leading-[1.7] text-white/65 text-pretty">
                    {item.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-14 grid gap-6 border border-white/20 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="mono-label flex items-center gap-2.5 text-lime">
                  <span className="h-1.5 w-1.5 bg-lime" />
                  Paket yang relevan
                </p>
                <h3 className="mt-4 text-balance text-[clamp(1.5rem,2.8vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                  {servicePackage?.name ?? "Custom System / IoT"}
                </h3>
                <p className="mt-3 max-w-xl text-[13px] leading-[1.7] text-white/65 text-pretty">
                  {config.packageNote}
                </p>
              </div>
              <div className="lg:col-span-5 lg:justify-self-end">
                <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/40">
                  Mulai dari
                </p>
                <p className="mt-1.5 text-[clamp(1.6rem,2.8vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
                  {servicePackage?.startingPrice ?? "Sesuai scope"}
                </p>
                <p className="mt-1.5 text-[11px] text-white/50">
                  {servicePackage?.deliveryTime ?? "Bertahap"}
                </p>
                <EditorialButton
                  href={`/start?package=${config.packageCode}`}
                  variant="lime"
                  size="md"
                  className="mt-5 w-full sm:w-auto"
                >
                  Pilih Paket Ini
                </EditorialButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="flex flex-col gap-4 border-t border-ink/15 pt-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mono-label flex items-center gap-3 text-ink/60">
                <span className="text-royal">03 /</span>
                Pertanyaan singkat
              </p>
              <h2 className="mt-5 max-w-[18ch] text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                Sebelum kamu{" "}
                <span className="font-serif font-normal italic text-royal">
                  memutuskan.
                </span>
              </h2>
            </div>
            <Link
              href="/faq"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:text-royal"
            >
              Semua FAQ
              <ArrowUpRight
                size={12}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <FaqAccordion items={config.faq} />
        </div>
      </section>

      <CtaBand
        index="04"
        label={config.label}
        title={config.ctaTitle}
        copy={<p>{config.ctaCopy}</p>}
        primaryHref={`/start?package=${config.packageCode}`}
        primaryLabel="Mulai Diskusi"
        secondaryHref="/cara-pesan"
        secondaryLabel="Lihat Cara Pesan"
      />
    </>
  );
}
