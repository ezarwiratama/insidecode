import { ArrowUpRight, MessageCircle } from "lucide-react";
import { InquiryForm } from "@/components/motion/InquiryForm";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { getWhatsAppLink, SITE } from "@/lib/site";
import type { ServicePackage } from "@/lib/types";

const whatsappMessage =
  "Halo InsideCode.id, saya ingin berdiskusi tentang website / sistem digital untuk usaha saya. Boleh dibantu arahannya?";

export function InquirySection({
  packages,
}: {
  packages: ServicePackage[];
}) {
  return (
    <section
      id="mulai-proyek"
      className="section-pad relative overflow-hidden bg-ink text-white"
      aria-labelledby="inquiry-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_0%_100%,rgba(11,26,92,0.55),transparent_70%)]"
      />

      <div className="container-editorial relative">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-4">
            <p className="mono-label flex items-center gap-3 text-white/70">
              <span className="text-lime">07 /</span>
              Mulai Proyek
            </p>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
              Semarang, ID — WIB
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid min-w-0 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <MaskedHeading
              as="h2"
              id="inquiry-title"
              lines={[
                <span key="i-1">Ide yang jelas</span>,
                <span key="i-2">dimulai dari</span>,
                <span key="i-3">
                  <span className="font-serif font-normal italic text-lime">
                    percakapan.
                  </span>
                </span>,
              ]}
              className="text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.05em]"
            />

            <Reveal delay={0.15}>
              <p className="mt-8 max-w-md text-[15px] leading-[1.75] text-white/75 text-pretty">
                Ceritakan kondisi, target, dan kendala utama. Kami bantu
                menyusun ruang lingkupnya.
              </p>

              <a
                href={getWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 flex items-center justify-between gap-5 border border-white/20 p-4 transition-colors duration-300 hover:border-lime/60 sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-lime/30 text-lime">
                    <MessageCircle size={17} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/45">
                      WhatsApp Business
                    </p>
                    <p className="mt-1 break-words text-sm text-white/85">
                      {SITE.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-lime transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <div className="mt-5 border border-white/15 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/45">
                    Pembayaran
                  </p>
                  <span className="h-1.5 w-1.5 shrink-0 bg-lime" />
                </div>
                <p className="mt-3 font-serif text-xl italic leading-[1.15] text-white/85">
                  DP 50% di awal, pelunasan saat rilis.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal
            delay={0.12}
            className="min-w-0 lg:col-span-6 lg:col-start-7"
          >
            <div className="border border-white/15 bg-white/[0.02] p-5 sm:p-7">
              <InquiryForm packages={packages} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
