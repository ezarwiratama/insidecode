import { Check, X } from "lucide-react";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { StaggerItem } from "@/components/motion/StaggerItem";

const rows = [
  {
    criterion: "Transparansi biaya",
    ours: "Scope dan biaya tertulis sebelum proyek dimulai.",
    theirs: "Harga bergerak setiap ada permintaan tambahan.",
  },
  {
    criterion: "Waktu pengerjaan",
    ours: "Tenggat ditulis di awal, progres bisa dipantau.",
    theirs: "Estimasi kabur dan revisi tanpa batas waktu.",
  },
  {
    criterion: "Performa",
    ours: "Dibangun ringan, diuji di perangkat nyata.",
    theirs: "Template berat dengan banyak plugin tak terpakai.",
  },
  {
    criterion: "Hak milik & source code",
    ours: "Full source code dan aset digital diserahkan saat serah terima.",
    theirs: "Terkunci di platform atau vendor tertentu.",
  },
  {
    criterion: "Garansi & komunikasi",
    ours: "Pendampingan 30 hari setelah rilis dan jalur WhatsApp langsung.",
    theirs: "Sulit dihubungi setelah pelunasan.",
  },
];

const pending = {
  criterion: "Yang belum kami punya",
  copy: "Portofolio klien publik. Demo di bawah adalah proyek konsep.",
};

export function ComparisonSection() {
  return (
    <section
      id="perbandingan"
      data-theme="navy"
      className="section-pad relative overflow-hidden bg-navy text-white"
      aria-labelledby="comparison-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_85%_0%,rgba(47,91,255,0.28),transparent_70%)]"
      />

      <div className="container-editorial relative">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-4">
            <p className="mono-label flex items-center gap-3 text-white/70">
              <span className="h-1.5 w-1.5 shrink-0 bg-lime" />
              Perbandingan
            </p>
            <span className="mono-label text-white/50">
              Bukan klaim, hanya cara kerja
            </span>
          </div>
        </Reveal>

        <div className="mt-8 grid min-w-0 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          <MaskedHeading
            as="h2"
            id="comparison-title"
            lines={[
              <span key="c-1">Beda cara</span>,
              <span key="c-2">
                <span className="font-serif font-normal italic text-lime">
                  kerja kami.
                </span>
              </span>,
            ]}
            className="text-heading font-semibold tracking-[-0.05em] lg:col-span-8"
          />
          <Reveal delay={0.2} className="min-w-0 lg:col-span-4 lg:col-start-9">
            <p className="max-w-sm text-secondary leading-[1.65] text-white/70 text-pretty">
              Perbandingan yang jujur, termasuk hal yang belum kami miliki.
            </p>
          </Reveal>
        </div>

        {/* Desktop table */}
        <div className="mt-14 hidden md:block lg:mt-20">
          <div className="grid grid-cols-[0.9fr_1.35fr_1.35fr] items-end gap-x-6 border-b border-white/25 pb-4">
            <p className="mono-label text-white/50">Aspek</p>
            <p className="mono-label flex items-center gap-2.5 text-lime">
              <span className="h-1.5 w-1.5 bg-lime" />
              Inside Code
            </p>
            <p className="mono-label text-white/50">
              Jasa Konvensional / Template Berat
            </p>
          </div>

          <StaggerContainer stagger={0.08}>
            {rows.map((row) => (
              <StaggerItem key={row.criterion}>
                <div className="grid grid-cols-[0.9fr_1.35fr_1.35fr] items-start gap-x-6 border-b border-white/15 py-5">
                  <h3 className="min-w-0 break-words text-secondary font-medium text-white/85">
                    {row.criterion}
                  </h3>
                  <p className="flex min-w-0 items-start gap-3 text-secondary leading-[1.6] text-white/80">
                    <Check
                      size={14}
                      strokeWidth={2.4}
                      className="mt-[4px] shrink-0 text-lime"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 break-words">{row.ours}</span>
                  </p>
                  <p className="flex min-w-0 items-start gap-3 text-secondary leading-[1.6] text-white/50">
                    <X
                      size={14}
                      strokeWidth={2}
                      className="mt-[4px] shrink-0 text-white/30"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 break-words">{row.theirs}</span>
                  </p>
                </div>
              </StaggerItem>
            ))}

            <StaggerItem>
              <div className="grid grid-cols-[0.9fr_1.35fr_1.35fr] items-start gap-x-6 border-b border-white/15 py-5">
                <h3 className="min-w-0 break-words text-secondary font-medium text-white/85">
                  {pending.criterion}
                </h3>
                <p className="col-span-2 min-w-0 break-words text-secondary leading-[1.6] text-white/60">
                  {pending.copy}
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>

        {/* Mobile stacked cards */}
        <StaggerContainer className="mt-12 md:hidden" stagger={0.08}>
          {rows.map((row, index) => (
            <StaggerItem key={row.criterion}>
              <div className="border-t border-white/15 py-6">
                <p className="mono-label text-white/40">
                  {String(index + 1).padStart(2, "0")} / Aspek
                </p>
                <h3 className="mt-2 text-base font-semibold tracking-[-0.02em]">
                  {row.criterion}
                </h3>
                <div className="mt-4 space-y-3">
                  <div className="border-l-2 border-lime pl-3.5">
                    <p className="font-mono text-label uppercase tracking-[0.12em] text-lime">
                      Inside Code
                    </p>
                    <p className="mt-1 text-secondary leading-[1.6] text-white/80">
                      {row.ours}
                    </p>
                  </div>
                  <div className="border-l-2 border-white/20 pl-3.5">
                    <p className="font-mono text-label uppercase tracking-[0.12em] text-white/45">
                      Konvensional
                    </p>
                    <p className="mt-1 text-secondary leading-[1.6] text-white/50">
                      {row.theirs}
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}

          <StaggerItem>
            <div className="border-t border-white/15 py-6">
              <h3 className="text-base font-semibold tracking-[-0.02em]">
                {pending.criterion}
              </h3>
              <p className="mt-2 text-secondary leading-[1.6] text-white/60">
                {pending.copy}
              </p>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
