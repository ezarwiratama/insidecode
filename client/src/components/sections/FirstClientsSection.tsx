import { EditorialButton } from "@/components/motion/EditorialButton";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";

export function FirstClientsSection() {
  return (
    <section
      id="klien-perdana"
      data-theme="white"
      className="section-pad relative bg-white text-ink"
      aria-labelledby="first-clients-title"
    >
      <div className="container-editorial">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-4">
            <p className="mono-label flex items-center gap-3 text-ink/70">
              <span className="h-1.5 w-1.5 shrink-0 bg-lime" />
              Klien perdana
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid min-w-0 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            <MaskedHeading
              as="h2"
              id="first-clients-title"
              lines={[<span key="fc-1">Klien perdana</span>]}
              className="text-heading font-semibold tracking-[-0.05em]"
            />
          </div>

          <Reveal delay={0.16} className="min-w-0 lg:col-span-4 lg:col-start-9">
            <p className="max-w-sm text-body leading-[1.65] text-ink/70 text-pretty">
              Kami baru mulai dan terbuka soal itu. Tiga klien pertama dapat
              harga khusus dan prioritas pengerjaan.
            </p>
            <div className="mt-6">
              <EditorialButton href="#mulai-proyek" variant="lime" size="md">
                Ambil slot
              </EditorialButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
