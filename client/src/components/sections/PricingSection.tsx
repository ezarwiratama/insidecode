"use client";

import { Check } from "lucide-react";
import type { CSSProperties } from "react";
import { EditorialButton } from "@/components/motion/EditorialButton";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { StaggerItem } from "@/components/motion/StaggerItem";
import SpotlightCard from "@/components/reactbits/SpotlightCard/SpotlightCard";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { useInquiryIntent } from "@/components/inquiry/InquiryIntent";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import type { ServicePackage } from "@/lib/types";

const guarantees = [
  {
    title: "Garansi Revisi",
    copy: "Dua kali revisi terarah pada tahap desain dan konten, sebelum rilis.",
  },
  {
    title: "Kode milik klien",
    copy: "Domain, kode, dan seluruh aset digital diserahkan sepenuhnya kepada klien.",
  },
];

export function PricingSection({
  packages,
}: {
  packages: ServicePackage[];
}) {
  const { selectService } = useInquiryIntent();

  return (
    <section
      id="paket"
      data-theme="white"
      className="section-pad relative bg-white text-ink"
      aria-labelledby="pricing-title"
    >
      <div className="container-editorial">
        <SectionIntro
          index="05"
          label="Paket & Investasi"
          headingId="pricing-title"
          titleLines={[
            <span key="pr-1">Harga tertulis</span>,
            <span key="pr-2">
              <span className="font-serif font-normal italic text-royal">
                sebelum kerja dimulai.
              </span>
            </span>,
          ]}
        />

        <StaggerContainer
          className="mt-12 grid items-stretch gap-5 lg:mt-16 lg:grid-cols-3"
          stagger={0.12}
        >
          {packages.map((service) => {
            const highlighted = service.isHighlighted;

            return (
              <StaggerItem key={service.id} hoverLift className="min-w-0">
                <SpotlightCard
                  className="flex h-full flex-col !rounded-none !p-0"
                  style={
                    {
                      "--spotlight-card-surface": highlighted
                        ? "#0B1A5C"
                        : "#FFFFFF",
                      "--spotlight-card-border": highlighted
                        ? "rgba(47,91,255,0.45)"
                        : "rgba(11,15,20,0.15)",
                      "--spotlight-card-shadow": "none",
                      borderRadius: 0,
                      padding: 0,
                    } as CSSProperties
                  }
                  spotlightColor={
                    highlighted
                      ? "rgba(47,91,255,0.7)"
                      : "rgba(47,91,255,0.3)"
                  }
                  intensity={highlighted ? 0.18 : 0.09}
                  spotlightSize={260}
                  theme={highlighted ? "dark" : "light"}
                >
                  <div
                    className={cn(
                      "relative z-[2] flex flex-1 flex-col p-6 sm:p-7",
                      highlighted ? "text-white" : "text-ink",
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={cn(
                          "font-mono text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.05em]",
                          highlighted ? "text-lime" : "text-royal",
                        )}
                      >
                        {service.code}
                      </span>
                      {highlighted ? (
                        <span className="flex shrink-0 items-center gap-2 bg-lime px-2.5 py-1.5 font-mono text-label font-medium uppercase tracking-[0.1em] text-ink">
                          <span className="h-1 w-1 bg-ink" />
                          Paling Diminati
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-7 break-words text-balance text-[clamp(1.45rem,2.6vw,1.9rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                      {service.name}
                    </h3>

                    <div
                      className={cn(
                        "mt-6 border-t pt-5",
                        highlighted ? "border-white/20" : "border-ink/15",
                      )}
                    >
                      <p
                        className={cn(
                          "font-mono text-label uppercase tracking-[0.12em]",
                          highlighted ? "text-white/55" : "text-ink/50",
                        )}
                      >
                        Mulai dari
                      </p>
                      <p className="mt-2 break-words text-[clamp(1.6rem,2.8vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
                        {service.startingPrice}
                      </p>
                      <p
                        className={cn(
                          "mt-2 text-label",
                          highlighted ? "text-white/70" : "text-ink/70",
                        )}
                      >
                        {service.deliveryTime}
                      </p>
                    </div>

                    <p
                      className={cn(
                        "mono-label mt-6",
                        highlighted ? "text-white/55" : "text-ink/50",
                      )}
                    >
                      Termasuk
                    </p>

                    <ul className="mt-3 flex-1 space-y-2.5">
                      {service.features.slice(0, 5).map((feature) => (
                        <li
                          key={feature}
                          className={cn(
                            "flex min-w-0 items-start gap-2.5 text-secondary leading-[1.55]",
                            highlighted ? "text-white/80" : "text-ink/70",
                          )}
                        >
                          <Check
                            size={11}
                            strokeWidth={2}
                            className={cn(
                              "mt-[3px] shrink-0",
                              highlighted ? "text-lime" : "text-royal",
                            )}
                            aria-hidden="true"
                          />
                          <span className="min-w-0 break-words">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className={cn(
                        "mt-7 border-t pt-5",
                        highlighted ? "border-white/20" : "border-ink/10",
                      )}
                    >
                      <EditorialButton
                        variant={highlighted ? "lime" : "outline-dark"}
                        size="md"
                        className="w-full"
                        onClick={() => {
                          trackEvent("package_select", {
                            package: service.name,
                            code: service.code,
                          });
                          selectService(service.name);
                        }}
                      >
                        {service.code === "01"
                          ? "Pilih Starter"
                          : service.code === "02"
                            ? "Pilih Business"
                            : "Pilih Custom"}
                      </EditorialButton>
                    </div>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <Reveal>
          <div className="mt-6 flex flex-col justify-between gap-4 border-y border-ink/15 py-5 sm:flex-row sm:items-center">
            <p className="max-w-xl text-secondary leading-[1.65] text-ink/70 text-pretty">
              Harga menyesuaikan kompleksitas. Scope dan biaya disepakati
              sebelum mulai.
            </p>
            <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="/start"
                className="group inline-flex items-center gap-2 font-mono text-label font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:text-royal"
              >
                Minta estimasi biaya
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
              <a
                href="#mulai-proyek"
                className="group inline-flex items-center gap-2 font-mono text-label font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:text-royal"
              >
                Butuh scope berbeda?
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                >
                  ↗
                </span>
              </a>
              <a
                href="/kalkulator"
                className="group inline-flex items-center gap-2 border-b border-ink/30 pb-0.5 font-mono text-label font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-royal hover:text-royal"
              >
                Kalkulator biaya
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  ↗
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        {/* TODO: isi nilai sebenarnya untuk tiga baris biaya berikut. */}
        <Reveal>
          <div className="mt-8 border-t border-ink/15">
            {[
              // TODO: isi biaya perpanjangan domain, hosting, dan pemeliharaan tahun kedua.
              {
                label: "Biaya tahun ke-2",
                value: "Belum ditetapkan.",
              },
              // TODO: daftar hal di luar paket (hardware, iklan, biaya pihak ketiga).
              {
                label: "Tidak termasuk",
                value: "Belum ditetapkan.",
              },
              // TODO: isi cakupan dan harga paket perawatan bulanan.
              {
                label: "Paket Perawatan",
                value: "Belum ditetapkan.",
              },
            ].map((row) => (
              <div
                key={row.label}
                className="grid gap-2 border-b border-ink/15 py-5 sm:grid-cols-12 sm:gap-6"
              >
                <p className="mono-label text-ink/70 sm:col-span-3">
                  {row.label}
                </p>
                <p className="text-secondary leading-[1.65] text-ink/70 text-pretty sm:col-span-9">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-8 grid border-y border-ink/15 sm:grid-cols-2">
            {guarantees.map((guarantee, index) => (
              <div
                key={guarantee.title}
                className={cn(
                  "py-5",
                  index === 0
                    ? "border-b border-ink/15 sm:border-b-0 sm:border-r sm:pr-8"
                    : "sm:pl-8",
                )}
              >
                <p className="mono-label flex items-start gap-2.5 text-ink">
                  <Check
                    size={12}
                    strokeWidth={2.4}
                    className="mt-[2px] shrink-0 text-royal"
                    aria-hidden="true"
                  />
                  <span>{guarantee.title}</span>
                </p>
                <p className="mt-2 max-w-sm text-secondary leading-[1.65] text-ink/70 text-pretty">
                  {guarantee.copy}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
