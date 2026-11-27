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
      className="relative isolate overflow-hidden bg-ink text-white"
      aria-labelledby="hero-title"
    >
      <HeroBackdrop />

      <div className="container-editorial flex min-h-[100svh] flex-col pb-4 pt-24 sm:pt-28 lg:pt-32">
        <Reveal immediate delay={0.06} y={8}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-white/15 py-3">
            <p className="mono-label hidden max-w-[52ch] text-white/60 md:block">
              Digital Studio &amp; Software House — Semarang, ID
            </p>
            <div className="ml-auto flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              <span className="mono-label text-lime">
                <span className="hidden md:inline">Status: </span>
                Open for projects
              </span>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-1 flex-col justify-center py-4 sm:py-10 lg:py-14">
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
            className="max-w-[1120px] text-[clamp(2.15rem,6.4vw,6.5rem)] font-semibold leading-[0.8] tracking-[-0.06em]"
          />

          <div className="mt-8 lg:mt-10">
            <p className="max-w-[760px] text-[15px] text-white/75 text-pretty sm:text-base">
             Di InsideCode, kami merancang website berkinerja tinggi, aplikasi web custom, dan prototipe IoT untuk mengubah kebutuhan bisnis menjadi produk digital yang nyata.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <EditorialButton
                href="#mulai-proyek"
                variant="lime"
                size="lg"
              >
                Konsultasi Website
              </EditorialButton>
              <EditorialButton
                href="#projects"
                variant="outline-light"
                size="lg"
                showArrow={false}
              >
                Lihat Project
              </EditorialButton>
            </div>
          </div>
        </div>

        <Reveal immediate delay={0.82}>
          <div className="grid border-y border-white/15 sm:grid-cols-3">
            {heroFacts.map((fact, index) => (
              <div
                key={fact.index}
                className={[
                  "flex min-w-0 items-baseline gap-3 py-4 sm:py-5",
                  index > 0 ? "border-t border-white/10 sm:border-l sm:border-t-0 sm:pl-6" : "",
                  index < heroFacts.length - 1 ? "sm:pr-6" : "",
                ].join(" ")}
              >
                <span className="shrink-0 font-mono text-[9px] tracking-[0.12em] text-white/40">
                  {fact.index} /
                </span>
                <span className="min-w-0 break-words text-sm font-medium text-white/80">
                  {fact.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
