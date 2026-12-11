import { Check } from "lucide-react";
import Link from "next/link";
import { InquiryForm } from "@/components/motion/InquiryForm";
import { cn } from "@/lib/cn";
import { serviceLabelForPackageCode } from "@/lib/packages";
import type { Project, ServicePackage } from "@/lib/types";

export function StartFunnel({
  packages,
  selectedPackage,
  referenceProject,
  initialBrief,
  initialBudget,
  initialEstimatedBudget,
  source,
}: {
  packages: ServicePackage[];
  selectedPackage?: ServicePackage;
  referenceProject?: Project;
  initialBrief?: string;
  initialBudget?: string;
  initialEstimatedBudget?: string;
  source?: string;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <aside className="min-w-0 lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <p className="mono-label flex items-center gap-3 text-ink/55">
            <span className="h-1.5 w-1.5 bg-royal" />
            Ringkasan pilihan
          </p>

          <div className="mt-5 border border-ink/15 p-5 sm:p-6">
            {selectedPackage ? (
              <>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1] tracking-[-0.05em] text-royal">
                    {selectedPackage.code}
                  </span>
                  {selectedPackage.isHighlighted ? (
                    <span className="flex shrink-0 items-center gap-2 bg-lime px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-ink">
                      <span className="h-1 w-1 bg-ink" />
                      Paling Diminati
                    </span>
                  ) : (
                    <span className="border border-ink/15 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-ink/45">
                      Paket
                    </span>
                  )}
                </div>

                <h2 className="mt-6 break-words text-balance text-[clamp(1.4rem,2.4vw,1.8rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                  {selectedPackage.name}
                </h2>
                <p className="mt-3 text-[13px] leading-[1.7] text-ink/60 text-pretty">
                  {selectedPackage.tagline}
                </p>

                <div className="mt-6 border-t border-ink/15 pt-5">
                  <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/40">
                    Mulai dari
                  </p>
                  <p className="mt-1.5 break-words text-[clamp(1.5rem,2.6vw,2rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
                    {selectedPackage.startingPrice}
                  </p>
                  <p className="mt-1.5 text-[11px] text-ink/50">
                    {selectedPackage.deliveryTime}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-ink/15 pt-5">
                  {selectedPackage.features.slice(0, 5).map((feature) => (
                    <li
                      key={feature}
                      className="flex min-w-0 items-start gap-2.5 text-[12px] leading-[1.55] text-ink/70"
                    >
                      <Check
                        size={11}
                        strokeWidth={2}
                        className="mt-[3px] shrink-0 text-royal"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 break-words">{feature}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <span className="font-mono text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1] tracking-[-0.05em] text-royal">
                  —
                </span>
                <h2 className="mt-6 text-[clamp(1.4rem,2.4vw,1.8rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                  Konsultasi / Belum yakin
                </h2>
                <p className="mt-3 text-[13px] leading-[1.7] text-ink/60 text-pretty">
                  Tidak masalah. Ceritakan kebutuhan kamu, dan kami akan
                  membantu memilih paket yang paling masuk akal.
                </p>
              </>
            )}
          </div>

          <div className="mt-5 border-t border-ink/15 pt-5">
            <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/40">
              Pilih paket lain
            </p>
            <div className="mt-3 flex flex-col">
              {packages.map((service) => {
                const isActive = selectedPackage?.code === service.code;

                return (
                  <Link
                    key={service.id}
                    href={`/start?package=${service.code}${
                      referenceProject
                        ? `&ref=${referenceProject.slug}`
                        : ""
                    }`}
                    className={cn(
                      "flex items-baseline justify-between gap-3 border-b border-ink/10 py-2.5 text-[12px] transition-colors",
                      isActive
                        ? "text-ink"
                        : "text-ink/55 hover:text-ink",
                    )}
                  >
                    <span className="flex min-w-0 items-baseline gap-3">
                      <span
                        className={cn(
                          "shrink-0 font-mono text-[9px] tracking-[0.1em]",
                          isActive ? "text-royal" : "text-ink/30",
                        )}
                      >
                        {service.code}
                      </span>
                      <span className="min-w-0">{service.name}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.08em] text-ink/35">
                      {isActive ? "Dipilih" : "Pilih"}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {referenceProject ? (
            <div className="mt-5 border border-royal/25 bg-royal/[0.04] p-4">
              <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-royal">
                Dirujuk dari proyek
              </p>
              <p className="mt-2 text-[13px] font-medium leading-[1.5] text-ink">
                {referenceProject.title}
              </p>
              <Link
                href={`/portofolio/${referenceProject.slug}`}
                className="mt-2 inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-ink/50 transition-colors hover:text-royal"
              >
                Lihat studi kasus
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          ) : null}

          <p className="mt-6 max-w-[260px] text-[11px] leading-[1.65] text-ink/40">
            Harga akhir menyesuaikan ruang lingkup. Tidak ada biaya yang
            ditagihkan tanpa persetujuan tertulis.
          </p>
        </div>
      </aside>

      <div className="min-w-0 lg:col-span-8">
        <div className="bg-ink p-5 text-white sm:p-8 lg:p-10">
          <InquiryForm
            initialService={
              selectedPackage
                ? serviceLabelForPackageCode(selectedPackage.code)
                : undefined
            }
            initialBrief={initialBrief}
            initialBudget={initialBudget}
            initialEstimatedBudget={initialEstimatedBudget}
            initialSource={source}
            initialPackageCode={selectedPackage?.code}
          />
        </div>
      </div>
    </div>
  );
}
