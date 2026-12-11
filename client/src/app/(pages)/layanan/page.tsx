import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { CtaBand } from "@/components/pages/CtaBand";
import { PageHero } from "@/components/pages/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Tiga layanan Inside Code: website & SEO, sistem & dashboard operasional, serta IoT terintegrasi. Dari Semarang, untuk UMKM dan startup.",
  alternates: { canonical: "/layanan" },
  openGraph: {
    title: "Layanan — Inside Code",
    description:
      "Website & SEO, sistem & dashboard, dan IoT terintegrasi dalam satu alur kerja yang jelas.",
    url: `${SITE.url}/layanan`,
    locale: "id_ID",
    siteName: SITE.name,
  },
};

export default function ServicesPage() {
  const services = Object.values(SERVICES);

  return (
    <>
      <PageHero
        index="01"
        label="Layanan"
        title={[
          <span key="l-1">Tiga cara</span>,
          <span key="l-2">membuat ide</span>,
          <span key="l-3">
            <span className="font-serif font-normal italic text-lime">
              bekerja.
            </span>
          </span>,
        ]}
        intro={
          <p>
            Website yang mudah ditemukan di Google, dashboard untuk
            operasional, dan IoT yang terhubung ke web. Dari Semarang, untuk
            UMKM dan startup.
          </p>
        }
        meta={[
          { label: "Layanan", value: "03" },
          { label: "Basis", value: "Semarang, Indonesia" },
          { label: "Status", value: "Open for projects" },
          { label: "Respons", value: "< 1 hari kerja" },
        ]}
      />

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-8 border-t border-ink/15 pt-5 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mono-label flex items-center gap-3 text-ink/60">
                <span className="text-royal">01 /</span>
                Pilih titik mulai
              </p>
              <h2 className="mt-6 max-w-[18ch] text-[clamp(1.8rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                Tidak semua masalah{" "}
                <span className="font-serif font-normal italic text-royal">
                  butuh sistem.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-xl text-sm leading-[1.75] text-ink/60 text-pretty lg:ml-auto">
                Kadang yang dibutuhkan hanya halaman yang jelas. Kadang
                operasional sudah terlalu ramai untuk spreadsheet. Kami membantu
                memilih yang paling masuk akal sebelum menulis kode.
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-ink/15">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 0.05}>
                <article className="grid gap-6 border-b border-ink/15 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
                  <div className="lg:col-span-5">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[clamp(1.6rem,2.6vw,2.2rem)] font-medium leading-none tracking-[-0.05em] text-royal">
                        {service.index}
                      </span>
                      <h3 className="text-[clamp(1.4rem,2.6vw,2rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                        {service.label}
                      </h3>
                    </div>
                    <p className="mt-4 max-w-md text-secondary leading-[1.65] text-ink/65 text-pretty">
                      {service.tagline}
                    </p>
                    <Link
                      href={`/layanan/${service.slug}`}
                      className="group mt-5 inline-flex items-center gap-2 font-mono text-label font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:text-royal"
                    >
                      Lihat layanan
                      <ArrowUpRight
                        size={12}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>

                  <div className="lg:col-span-7">
                    <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/40">
                      Yang kamu dapat
                    </p>
                    <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item.title}
                          className="flex min-w-0 items-start gap-2.5 text-[13px] leading-[1.6] text-ink/70"
                        >
                          <Check
                            size={11}
                            strokeWidth={2}
                            className="mt-[4px] shrink-0 text-royal"
                            aria-hidden="true"
                          />
                          <span className="min-w-0">{item.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        index="02"
        label="Layanan"
        title={
          <>
            Belum yakin harus{" "}
            <span className="font-serif font-normal italic text-lime">
              mulai dari mana?
            </span>
          </>
        }
        copy={
          <p>
            Ceritakan masalah yang paling mengganggu. Kami bantu menentukan
            apakah cukup dengan website, sistem, atau keduanya.
          </p>
        }
        primaryHref="/start"
        primaryLabel="Mulai Diskusi"
        secondaryHref="/paket"
        secondaryLabel="Lihat Paket"
      />
    </>
  );
}
