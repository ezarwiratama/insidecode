import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { ParallaxEditorialPanel } from "@/components/motion/ParallaxEditorialPanel";
import { Reveal } from "@/components/motion/Reveal";

export function ManifestoSection() {
  return (
    <section
      id="tentang"
      className="section-pad relative bg-white text-ink"
      aria-labelledby="manifesto-title"
    >
      <div className="container-editorial">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-4">
            <p className="mono-label flex items-center gap-3 text-ink/65">
              <span className="text-royal">00 /</span>
              Manifesto
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">
              Sejak 2024
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid min-w-0 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <MaskedHeading
              as="h2"
              id="manifesto-title"
              delay={0.05}
              lines={[
                <span key="m-1">Teknologi bukan</span>,
                <span key="m-2">tujuan. Ia cara</span>,
                <span key="m-3">
                  <span className="font-serif font-normal italic text-royal">
                    cerita sampai jauh.
                  </span>
                </span>,
              ]}
              className="text-[clamp(2.2rem,4.8vw,4rem)] font-semibold leading-[1.05] tracking-[-0.05em]"
            />
          </div>

          <Reveal delay={0.16} className="min-w-0 lg:col-span-4 lg:col-start-9">
            <p className="max-w-sm text-[15px] leading-[1.75] text-ink/70 text-pretty">
              Kami membangun website, sistem informasi, dan dashboard IoT.
              Fokusnya satu: membuat bisnis lebih mudah dijalankan.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14 lg:mt-20">
          <ParallaxEditorialPanel />
        </Reveal>
      </div>
    </section>
  );
}
