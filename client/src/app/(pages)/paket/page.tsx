import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CtaBand } from "@/components/pages/CtaBand";
import { Guarantees } from "@/components/pages/Guarantees";
import { PageHero } from "@/components/pages/PageHero";
import { EditorialButton } from "@/components/motion/EditorialButton";
import { Reveal } from "@/components/motion/Reveal";
import { getServices } from "@/lib/api";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Paket & Harga",
  description:
    "Bandingkan paket Inside Code: Starter UMKM, Business Growth, dan Custom System / IoT. Harga titik awal, scope dan biaya disepakati sebelum mulai.",
  alternates: { canonical: "/paket" },
  openGraph: {
    title: "Paket & Harga — Inside Code",
    description:
      "Tiga paket dengan isi yang jelas dan empat jaminan yang berlaku di semuanya.",
    url: `${SITE.url}/paket`,
    locale: "id_ID",
    siteName: SITE.name,
  },
};

export default async function PaketPage() {
  const packages = await getServices();

  return (
    <>
      <PageHero
        index="05"
        label="Paket & Harga"
        title={[
          <span key="pk-1">Harga tertulis</span>,
          <span key="pk-2">sebelum</span>,
          <span key="pk-3">
            <span className="font-serif font-normal italic text-lime">
              kerja dimulai.
            </span>
          </span>,
        ]}
        intro={
          <p>
            Angka di bawah adalah titik awal. Scope, fitur, dan biaya final
            ditulis di penawaran sebelum pekerjaan dimulai—tanpa biaya yang
            muncul tiba-tiba di tengah jalan.
          </p>
        }
        meta={[
          { label: "Paket", value: "03" },
          { label: "Respons", value: "< 1 hari kerja" },
          { label: "DP", value: "50%" },
          { label: "Jaminan", value: "4 hal" },
        ]}
      />

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-8 border-t border-ink/15 pt-5 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mono-label flex items-center gap-3 text-ink/60">
                <span className="text-royal">01 /</span>
                Pilih sesuai tahap
              </p>
              <h2 className="mt-6 max-w-[18ch] text-[clamp(1.8rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                Mulai kecil,{" "}
                <span className="font-serif font-normal italic text-royal">
                  tumbuh bertahap.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-xl text-sm leading-[1.75] text-ink/60 text-pretty lg:ml-auto">
                Tidak semua usaha butuh sistem besar di awal. Pilih paket yang
                paling dekat dengan kebutuhan sekarang; fondasinya bisa
                dikembangkan tanpa membangun ulang.
              </p>
            </div>
          </div>

          <div className="mt-12 grid items-stretch gap-5 lg:mt-16 lg:grid-cols-3">
            {packages.map((service, index) => {
              const highlighted = service.isHighlighted;

              return (
                <Reveal key={service.id} delay={index * 0.06}>
                  <article
                    className={
                      highlighted
                        ? "flex h-full flex-col bg-navy p-6 text-white sm:p-7"
                        : "flex h-full flex-col border border-ink/15 p-6 text-ink sm:p-7"
                    }
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={
                          highlighted
                            ? "font-mono text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.05em] text-lime"
                            : "font-mono text-[clamp(2rem,3.6vw,2.9rem)] font-medium leading-[1.05] tracking-[-0.05em] text-royal"
                        }
                      >
                        {service.code}
                      </span>
                      {highlighted ? (
                        <span className="flex shrink-0 items-center gap-2 bg-lime px-2.5 py-1.5 font-mono text-label font-medium uppercase tracking-[0.1em] text-ink">
                          <span className="h-1 w-1 bg-ink" />
                          Paling Diminati
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-7 break-words text-balance text-[clamp(1.45rem,2.6vw,1.9rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                      {service.name}
                    </h3>
                    <p
                      className={
                        highlighted
                          ? "mt-3 text-secondary leading-[1.65] text-white/65 text-pretty"
                          : "mt-3 text-secondary leading-[1.65] text-ink/60 text-pretty"
                      }
                    >
                      {service.tagline}
                    </p>

                    <div
                      className={
                        highlighted
                          ? "mt-6 border-t border-white/20 pt-5"
                          : "mt-6 border-t border-ink/15 pt-5"
                      }
                    >
                      <p
                        className={
                          highlighted
                            ? "font-mono text-label uppercase tracking-[0.12em] text-white/55"
                            : "font-mono text-label uppercase tracking-[0.12em] text-ink/50"
                        }
                      >
                        Mulai dari
                      </p>
                      <p className="mt-2 break-words text-[clamp(1.6rem,2.8vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.04em]">
                        {service.startingPrice}
                      </p>
                      <p
                        className={
                          highlighted
                            ? "mt-2 text-label text-white/70"
                            : "mt-2 text-label text-ink/70"
                        }
                      >
                        {service.deliveryTime}
                      </p>
                    </div>

                    <p
                      className={
                        highlighted
                          ? "mono-label mt-6 text-white/55"
                          : "mono-label mt-6 text-ink/50"
                      }
                    >
                      Termasuk
                    </p>
                    <ul className="mt-3 flex-1 space-y-2.5">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className={
                            highlighted
                              ? "flex min-w-0 items-start gap-2.5 text-secondary leading-[1.55] text-white/80"
                              : "flex min-w-0 items-start gap-2.5 text-secondary leading-[1.55] text-ink/70"
                          }
                        >
                          <Check
                            size={11}
                            strokeWidth={2}
                            className={
                              highlighted
                                ? "mt-[3px] shrink-0 text-lime"
                                : "mt-[3px] shrink-0 text-royal"
                            }
                            aria-hidden="true"
                          />
                          <span className="min-w-0 break-words">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className={
                        highlighted
                          ? "mt-7 border-t border-white/20 pt-5"
                          : "mt-7 border-t border-ink/10 pt-5"
                      }
                    >
                      <EditorialButton
                        href={`/start?package=${service.code}`}
                        variant={highlighted ? "lime" : "outline-dark"}
                        size="md"
                        className="w-full"
                      >
                        {service.code === "01"
                          ? "Mulai dengan Starter"
                          : service.code === "02"
                            ? "Mulai dengan Business"
                            : "Diskusikan Custom"}
                      </EditorialButton>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Guarantees className="mt-6" />

          <div className="mt-6 flex flex-col justify-between gap-4 border-y border-ink/15 py-5 sm:flex-row sm:items-center">
            <p className="max-w-xl text-secondary leading-[1.65] text-ink/70 text-pretty">
              Harga menyesuaikan kompleksitas. Scope dan biaya disepakati
              sebelum mulai.
            </p>
            <a
              href="/kalkulator"
              className="group inline-flex shrink-0 items-center gap-2 border-b border-ink/30 pb-0.5 font-mono text-label font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-royal hover:text-royal"
            >
              Kalkulator biaya
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                ↗
              </span>
            </a>
          </div>
        </div>
      </section>

      <CtaBand
        index="06"
        label="Paket & harga"
        title={
          <>
            Masih ragu{" "}
            <span className="font-serif font-normal italic text-lime">
              pilih yang mana?
            </span>
          </>
        }
        copy={
          <p>
            Jawab lima pertanyaan singkat, atau ceritakan kebutuhanmu langsung.
            Kami bantu menentukan titik mulai yang paling masuk akal.
          </p>
        }
        primaryHref="/pilih-paket"
        primaryLabel="Ikuti Kuis Paket"
        secondaryHref="/start"
        secondaryLabel="Mulai Diskusi"
      />
    </>
  );
}
