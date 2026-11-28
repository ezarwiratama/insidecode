import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/pages/CtaBand";
import { PageHero } from "@/components/pages/PageHero";
import { FaqAccordion } from "@/components/motion/FaqAccordion";
import { Reveal } from "@/components/motion/Reveal";
import { FAQ_GROUPS } from "@/lib/faq-data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Pertanyaan yang sering diajukan tentang harga, pembayaran, teknis, dan IoT di Inside Code. Jawaban singkat dan jujur sebelum Anda memulai proyek.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "FAQ — Inside Code",
    description:
      "Harga, pembayaran, teknis, dan IoT: jawaban atas pertanyaan yang biasanya muncul sebelum mulai.",
    url: `${SITE.url}/faq`,
  },
};

export default function FaqPage() {
  const total = FAQ_GROUPS.reduce(
    (count, group) => count + group.items.length,
    0,
  );

  return (
    <>
      <PageHero
        index="02"
        label="FAQ"
        title={[
          <span key="f-1">Pertanyaan yang</span>,
          <span key="f-2">biasanya muncul</span>,
          <span key="f-3">
            <span className="font-serif font-normal italic text-lime">
              sebelum mulai.
            </span>
          </span>,
        ]}
        intro={
          <p>
            Jawaban singkat dan jujur. Bila ada yang belum terjawab,
            percakapan lewat WhatsApp biasanya lebih cepat daripada
            menebak.
          </p>
        }
        meta={[
          {
            label: "Total pertanyaan",
            value: String(total).padStart(2, "0"),
          },
          {
            label: "Kategori",
            value: String(FAQ_GROUPS.length).padStart(2, "0"),
          },
          { label: "Respons", value: "< 1 hari kerja" },
          { label: "Basis", value: "Semarang, Indonesia" },
        ]}
      />

      <section className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="min-w-0 lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="mono-label flex items-center gap-3 text-ink/55">
                  <span className="h-1.5 w-1.5 bg-royal" />
                  Kategori
                </p>
                <nav aria-label="Kategori FAQ" className="mt-5 border-t border-ink/15">
                  {FAQ_GROUPS.map((group) => (
                    <a
                      key={group.id}
                      href={`#${group.id}`}
                      className="group flex items-baseline justify-between gap-3 border-b border-ink/10 py-2.5 text-[12px] text-ink/55 transition-colors hover:text-ink"
                    >
                      <span className="flex min-w-0 items-baseline gap-3">
                        <span className="shrink-0 font-mono text-[9px] tracking-[0.1em] text-ink/30">
                          {group.index}
                        </span>
                        <span className="min-w-0">{group.label}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[8px] text-ink/25">
                        {String(group.items.length).padStart(2, "0")}
                      </span>
                    </a>
                  ))}
                </nav>
                <Link
                  href="/start"
                  className="mt-6 inline-flex items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-royal transition-colors hover:text-ink"
                >
                  Masih ragu? Mulai di sini
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </aside>

            <div className="min-w-0 lg:col-span-9">
              {FAQ_GROUPS.map((group, index) => (
                <Reveal
                  key={group.id}
                  delay={index === 0 ? 0 : 0.04}
                  className={index === 0 ? "" : "mt-14 lg:mt-20"}
                >
                  <section
                    id={group.id}
                    aria-labelledby={`faq-group-${group.id}`}
                  >
                    <div className="grid gap-4 border-t border-ink/15 pt-5 sm:grid-cols-12 sm:items-baseline">
                      <div className="sm:col-span-7">
                        <p className="mono-label flex items-center gap-3 text-ink/50">
                          <span className="text-royal">
                            {group.index} /
                          </span>
                          Kategori
                        </p>
                        <h2
                          id={`faq-group-${group.id}`}
                          className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] font-semibold leading-[1.05] tracking-[-0.04em]"
                        >
                          {group.label}
                        </h2>
                      </div>
                      <p className="max-w-md text-[13px] leading-[1.7] text-ink/55 text-pretty sm:col-span-5 sm:ml-auto">
                        {group.description}
                      </p>
                    </div>

                    <FaqAccordion items={group.items} />
                  </section>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        index="03"
        label="FAQ"
        title={
          <>
            Sudah cukup jelas?{" "}
            <span className="font-serif font-normal italic text-lime">
              Mari mulai.
            </span>
          </>
        }
        copy={
          <p>
            Isi brief singkat dan kami akan membalas dengan pertanyaan
            yang lebih spesifik—bukan penawaran yang dibuat-buat.
          </p>
        }
        primaryHref="/start"
        primaryLabel="Mulai Proyek"
        secondaryHref="/cara-pesan"
        secondaryLabel="Cara Pesan"
      />
    </>
  );
}
