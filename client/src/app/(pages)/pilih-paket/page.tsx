import type { Metadata } from "next";
import { PackageQuiz } from "@/components/pages/PackageQuiz";
import { CtaBand } from "@/components/pages/CtaBand";
import { PageHero } from "@/components/pages/PageHero";
import { getServices } from "@/lib/api";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pilih Paket",
  description:
    "Jawab lima pertanyaan singkat dan temukan paket Inside Code yang paling sesuai: Starter UMKM, Business Growth, atau Custom System / IoT.",
  alternates: { canonical: "/pilih-paket" },
  openGraph: {
    title: "Pilih Paket — Inside Code",
    description:
      "Kuis lima pertanyaan untuk merekomendasikan paket website atau sistem yang paling masuk akal untuk kebutuhan kamu.",
    url: `${SITE.url}/pilih-paket`,
    locale: "id_ID",
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Pilih Paket — Inside Code",
    description:
      "Lima pertanyaan, satu rekomendasi paket. Tanpa login, tanpa biaya.",
  },
};

const criteria = [
  {
    index: "01",
    label: "Tujuan",
    body: "Mulai online, membangun kredibilitas, atau merapikan operasional.",
  },
  {
    index: "02",
    label: "Skala",
    body: "Satu orang, tim kecil, atau banyak peran dan data.",
  },
  {
    index: "03",
    label: "Fitur",
    body: "Katalog, CMS, dashboard, integrasi, atau sensor.",
  },
  {
    index: "04",
    label: "Perawatan",
    body: "Siapa yang akan memperbarui dan mengawasi setelah rilis.",
  },
];

export default async function PilihPaketPage() {
  const packages = await getServices();

  return (
    <>
      <PageHero
        index="07"
        label="Pilih Paket"
        title={[
          <span key="p-1">Tidak perlu</span>,
          <span key="p-2">menebak</span>,
          <span key="p-3">
            <span className="font-serif font-normal italic text-lime">
              paket yang tepat.
            </span>
          </span>,
        ]}
        intro={
          <p>
            Lima pertanyaan singkat tentang tujuan, skala, fitur, dan
            perawatan. Hasilnya satu rekomendasi—bukan daftar panjang yang
            membuat kamu makin ragu.
          </p>
        }
        meta={[
          { label: "Pertanyaan", value: "05" },
          { label: "Waktu", value: "± 1 menit" },
          { label: "Login", value: "Tidak perlu" },
          { label: "Output", value: "1 paket" },
        ]}
      />

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="min-w-0 lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="mono-label flex items-center gap-3 text-ink/55">
                  <span className="h-1.5 w-1.5 bg-royal" />
                  Empat pertimbangan
                </p>
                <h2 className="mt-5 max-w-[18ch] text-[clamp(1.6rem,3vw,2.3rem)] font-semibold leading-[1.08] tracking-[-0.04em]">
                  Rekomendasi mengikuti{" "}
                  <span className="font-serif font-normal italic text-royal">
                    konteks, bukan tren.
                  </span>
                </h2>

                <dl className="mt-7 border-t border-ink/15">
                  {criteria.map((item) => (
                    <div
                      key={item.index}
                      className="border-b border-ink/10 py-3.5"
                    >
                      <dt className="flex items-baseline gap-3">
                        <span className="font-mono text-[9px] tracking-[0.1em] text-royal">
                          {item.index} /
                        </span>
                        <span className="text-[13px] font-medium text-ink">
                          {item.label}
                        </span>
                      </dt>
                      <dd className="mt-1.5 pl-[42px] text-[11px] leading-[1.6] text-ink/50">
                        {item.body}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-6 text-[11px] leading-[1.65] text-ink/40">
                  Hasil kuis bukan keputusan akhir. Bila jawaban kamu berubah
                  setelah diskusi, paket bisa disesuaikan sebelum penawaran.
                </p>
              </div>
            </aside>

            <div className="min-w-0 lg:col-span-8">
              <PackageQuiz packages={packages} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        index="02"
        label="Paket & harga"
        title={
          <>
            Ingin melihat{" "}
            <span className="font-serif font-normal italic text-lime">
              angka dan isinya?
            </span>
          </>
        }
        copy={
          <p>
            Bandingkan fitur tiap paket di halaman utama, atau hitung rentang
            biaya sendiri dengan kalkulator.
          </p>
        }
        primaryHref="/#paket"
        primaryLabel="Mulai Diskusi"
        secondaryHref="/kalkulator"
        secondaryLabel="Buka Kalkulator"
      />
    </>
  );
}
