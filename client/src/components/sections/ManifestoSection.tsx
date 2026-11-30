import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { ParallaxEditorialPanel } from "@/components/motion/ParallaxEditorialPanel";
import { Reveal } from "@/components/motion/Reveal";

export function ManifestoSection() {
  return (
    <section
      id="tentang"
      data-theme="white"
      className="section-pad relative bg-white text-ink"
      aria-labelledby="manifesto-title"
    >
      <div className="container-editorial">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-4">
            <p className="mono-label flex items-center gap-3 text-ink/70">
              <span className="text-royal">00 /</span>
              Manifesto
            </p>
            <p className="mono-label text-ink/50">
              Inside Code — Semarang
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid min-w-0 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <MaskedHeading
              as="h2"
              id="manifesto-title"
              delay={0.05}
              lines={[
                <span key="m-1">Kode itu alat.</span>,
                <span key="m-2">
                  <span className="font-serif font-normal italic text-royal">
                    Tujuannya tetap bisnismu.
                  </span>
                </span>,
              ]}
              className="text-heading font-semibold tracking-[-0.05em]"
            />
          </div>

          <Reveal delay={0.16} className="min-w-0 lg:col-span-4 lg:col-start-9">
            <p className="max-w-sm text-body leading-[1.65] text-ink/70 text-pretty">
              Kami mulai dari satu pertanyaan: apa yang bisa bikin usahamu lebih
              mudah dijalankan? Setelah itu baru kami bicara kode.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-12 lg:mt-16">
          <ParallaxEditorialPanel />
        </Reveal>
      </div>
    </section>
  );
}
