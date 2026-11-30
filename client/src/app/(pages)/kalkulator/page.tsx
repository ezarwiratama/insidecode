import type { Metadata } from "next";
import { CostEstimator } from "@/components/pages/CostEstimator";
import { CtaBand } from "@/components/pages/CtaBand";
import { PageHero } from "@/components/pages/PageHero";
import { PRICE_DISCLAIMER } from "@/lib/pricing";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kalkulator Biaya",
  description:
    "Hitung estimasi biaya website UMKM, company profile, custom web app, atau dashboard IoT. Pilih layanan, ukuran, fitur, dan kecepatan pengerjaan.",
  alternates: { canonical: "/kalkulator" },
  openGraph: {
    title: "Kalkulator Biaya — Inside Code",
    description:
      "Estimasi awal biaya website dan sistem custom dalam hitungan detik, lalu bawa hasilnya ke brief proyek.",
    url: `${SITE.url}/kalkulator`,
    locale: "id_ID",
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalkulator Biaya — Inside Code",
    description:
      "Pilih layanan, ukuran, fitur, dan kecepatan. Lihat rentang biaya sebelum memulai diskusi.",
  },
};

const notes = [
  {
    index: "01",
    title: "Rentang, bukan patokan mati",
    body: "Setiap fitur punya batas bawah dan atas. Angka akhir bergantung pada integrasi, kesiapan konten, dan detail yang baru muncul saat bedah kebutuhan.",
  },
  {
    index: "02",
    title: "Tanpa data pribadi",
    body: "Kalkulator berjalan di browser kamu. Tidak ada data yang dikirim atau disimpan sampai kamu memilih membawa hasilnya ke formulir brief.",
  },
  {
    index: "03",
    title: "Bisa langsung dibawa",
    body: "Hasil estimasi mengisi brief proyek secara otomatis. Kamu tetap bisa mengubah rinciannya sebelum mengirim ke tim Inside Code.",
  },
];

export default function KalkulatorPage() {
  return (
    <>
      <PageHero
        index="06"
        label="Kalkulator Biaya"
        title={[
          <span key="k-1">Sebelum bicara</span>,
          <span key="k-2">angka,</span>,
          <span key="k-3">
            <span className="font-serif font-normal italic text-lime">
              lihat kisarannya.
            </span>
          </span>,
        ]}
        intro={
          <p>
            Pilih jenis pekerjaan, ukuran, fitur, dan kecepatan. Kalkulator
            menyusun rentang biaya yang masuk akal—bukan janji harga yang
            belum tentu bisa ditepati.
          </p>
        }
        meta={[
          { label: "Waktu", value: "± 1 menit" },
          { label: "Langkah", value: "4 bagian" },
          { label: "Data", value: "Tidak disimpan" },
          { label: "Output", value: "Brief otomatis" },
        ]}
      />

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-8 border-t border-ink/15 pt-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mono-label flex items-center gap-3 text-ink/60">
                <span className="text-royal">01 /</span>
                Susun estimasi
              </p>
              <h2 className="mt-6 max-w-[20ch] text-[clamp(1.9rem,3.8vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                Empat langkah,{" "}
                <span className="font-serif font-normal italic text-royal">
                  satu rentang yang jujur.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-md text-sm leading-[1.75] text-ink/60 text-pretty lg:ml-auto">
                {PRICE_DISCLAIMER} Semua angka di bawah adalah alat bantu
                diskusi, bukan penawaran resmi.
              </p>
            </div>
          </div>

          <div className="mt-12 lg:mt-16">
            <CostEstimator />
          </div>

          <div className="mt-14 grid gap-6 border-t border-ink/15 pt-8 sm:grid-cols-3 lg:mt-20">
            {notes.map((note) => (
              <div key={note.index} className="min-w-0">
                <p className="font-mono text-[9px] tracking-[0.12em] text-royal">
                  {note.index} /
                </p>
                <h3 className="mt-3 text-[15px] font-semibold leading-[1.3] tracking-[-0.02em]">
                  {note.title}
                </h3>
                <p className="mt-2 max-w-sm text-[12px] leading-[1.7] text-ink/55">
                  {note.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        index="02"
        label="Setelah estimasi"
        title={
          <>
            Angka sudah terlihat.{" "}
            <span className="font-serif font-normal italic text-lime">
              Saatnya bicara ruang lingkup.
            </span>
          </>
        }
        copy={
          <p>
            Bawa hasil kalkulator ke formulir brief, atau minta kami memeriksa
            kebutuhan kamu terlebih dahulu tanpa biaya.
          </p>
        }
        primaryHref="/start"
        primaryLabel="Mulai Diskusi"
        secondaryHref="/pilih-paket"
        secondaryLabel="Bingung Pilih Paket"
      />
    </>
  );
}
