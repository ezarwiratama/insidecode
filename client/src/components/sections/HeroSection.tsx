import { EditorialButton } from "@/components/motion/EditorialButton";
import { HeroBackdrop } from "@/components/motion/HeroBackdrop";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import ShinyText from "@/components/reactbits/ShinyText/ShinyText";

const heroFacts = [
  { index: "01", label: "Fokus bisnis" },
  { index: "02", label: "Rilis 5–14 hari" },
  { index: "03", label: "Siap bertumbuh" },
];

export function HeroSection() {
  return (
    <section
      id="atas"
      data-theme="ink"
      className="relative isolate overflow-hidden bg-ink text-white"
      aria-labelledby="hero-title"
    >
      <HeroBackdrop />

      <div className="container-editorial flex min-h-[100svh] flex-col pb-20 pt-20 sm:pt-24">
        <div className="grid flex-1 items-center gap-8 py-6 lg:grid-cols-12 lg:gap-0 lg:py-8">
          <div className="min-w-0 lg:col-span-8 lg:pr-10 xl:pr-14">
            <MaskedHeading
              as="h1"
              id="hero-title"
              immediate
              delay={0.14}
              lines={[
                <span key="line-1">Di balik setiap</span>,
                <span key="line-2">
                  <span className="font-serif font-normal italic text-royal">
                    baris kode,
                  </span>{" "}
                  ada
                </span>,
                <span key="line-3">
                  cerita yang{" "}
                  <ShinyText
                    text="bertumbuh."
                    color="#FFFFFF"
                    shineColor="#2F5BFF"
                    speed={4.5}
                    shineWidth={26}
                    softness={0.9}
                    trigger="view"
                    className="font-serif font-normal italic"
                  />
                </span>,
              ]}
              className="text-[clamp(2.15rem,6.4vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.06em]"
            />

            <div className="mt-6 lg:mt-8">
              <p className="max-w-[50rem] text-[clamp(1.0625rem,0.95rem+0.35vw,1.25rem)] leading-[1.65] text-white/75 text-pretty">
                Website yang mudah ditemukan di Google, dashboard untuk
                operasional, dan IoT yang terhubung ke web. Dari Semarang, untuk
                UMKM dan startup.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-8">
                <EditorialButton
                  href="#mulai-proyek"
                  variant="lime"
                  size="xl"
                >
                  Mulai Diskusi
                </EditorialButton>
                <EditorialButton
                  href="#projects"
                  variant="outline-light"
                  size="xl"
                  showArrow={false}
                >
                  Lihat Portofolio
                </EditorialButton>
              </div>
            </div>
          </div>

          <Reveal
            immediate
            delay={0.3}
            y={14}
            className="min-w-0 lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8 xl:pl-10"
          >
            <ul className="border-t border-white/15">
              {heroFacts.map((fact) => (
                <li
                  key={fact.index}
                  className="flex items-baseline gap-4 border-b border-white/15 py-4 sm:py-5"
                >
                  <span className="shrink-0 font-mono text-label tracking-[0.12em] text-white/40">
                    {fact.index} /
                  </span>
                  <span className="min-w-0 break-words text-body font-medium text-white/85">
                    {fact.label}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
