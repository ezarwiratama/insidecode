import { Reveal } from "@/components/motion/Reveal";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { StaggerItem } from "@/components/motion/StaggerItem";

// TODO: replace with real client logos and permission-cleared names.
const logoSlots = ["01", "02", "03", "04"];

export function TrustStripSection() {
  return (
    <section
      aria-labelledby="trust-title"
      className="relative bg-white py-16 text-ink md:py-24"
    >
      <div className="container-editorial">
        <Reveal>
          <div className="grid gap-8 border-t border-ink/15 pt-4 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="min-w-0 lg:col-span-6">
              <p className="mono-label flex items-center gap-3 text-ink/65">
                <span className="h-1.5 w-1.5 shrink-0 bg-lime" />
                Kepercayaan
              </p>
              <h2
                id="trust-title"
                className="mt-6 text-balance text-[clamp(1.6rem,3.2vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.04em]"
              >
                Dipercaya UMKM &amp; pelaku usaha.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-[1.7] text-ink/60 text-pretty lg:col-span-5 lg:col-start-8 lg:ml-auto">
              Kami sedang membangun portofolio nyata. Jadilah studi kasus
              berikutnya.
            </p>
          </div>
        </Reveal>

        <StaggerContainer
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          stagger={0.08}
        >
          {logoSlots.map((slot) => (
            <StaggerItem key={slot}>
              <div className="relative flex aspect-[16/7] items-center justify-center border border-ink/15 bg-white">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/30">
                  Logo Klien
                </span>
                <span className="absolute bottom-2 left-2.5 font-mono text-[8px] tracking-[0.1em] text-ink/25">
                  {slot}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal>
          <a
            href="#mulai-proyek"
            className="group mt-8 inline-flex items-center gap-2 border-b border-ink/25 pb-1 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-royal hover:text-royal"
          >
            Mulai proyek pertama Anda
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
            >
              ↗
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
