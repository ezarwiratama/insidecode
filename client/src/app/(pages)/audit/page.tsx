import type { Metadata } from "next";
import { Check } from "lucide-react";
import { AuditForm } from "@/components/pages/AuditForm";
import { CtaBand } from "@/components/pages/CtaBand";
import { PageHero } from "@/components/pages/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Audit Website Gratis",
  description:
    "Minta audit ringkas untuk website kamu: struktur, kecepatan, SEO dasar, dan alur konversi. Gratis, tanpa langganan, dibalas lewat WhatsApp.",
  alternates: { canonical: "/audit" },
  openGraph: {
    title: "Audit Website Gratis — Inside Code",
    description:
      "Kirim alamat website kamu dan kami tinjau bagian yang paling perlu diperbaiki lebih dulu. Tanpa biaya.",
    url: `${SITE.url}/audit`,
    locale: "id_ID",
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Audit Website Gratis — Inside Code",
    description:
      "Struktur, kecepatan, SEO dasar, dan alur konversi. Audit ringkas tanpa biaya.",
  },
};

const checks = [
  {
    title: "Struktur & kejelasan pesan",
    body: "Apakah pengunjung langsung paham apa yang kamu tawarkan dan untuk siapa.",
  },
  {
    title: "Kecepatan & performa dasar",
    body: "Ukuran gambar, render awal, dan hal-hal yang membuat halaman terasa berat.",
  },
  {
    title: "SEO teknis",
    body: "Judul halaman, deskripsi, struktur heading, dan apakah halaman bisa terindeks.",
  },
  {
    title: "Alur konversi",
    body: "Kemudahan menghubungi kamu lewat WhatsApp, telepon, atau formulir.",
  },
  {
    title: "Tampilan ponsel",
    body: "Apakah teks, tombol, dan navigasi tetap nyaman dipakai di layar kecil.",
  },
];

const expectations = [
  {
    index: "01",
    title: "Kirim alamatnya",
    body: "Cukup URL, nama, dan WhatsApp. Tidak perlu akses admin atau dokumen internal.",
  },
  {
    index: "02",
    title: "Kami tinjau manual",
    body: "Audit ringkas dikerjakan manusia, bukan skor otomatis yang tidak menjelaskan apa pun.",
  },
  {
    index: "03",
    title: "Terima temuan utama",
    body: "Kamu mendapat catatan prioritas dan saran langkah berikutnya lewat WhatsApp.",
  },
];

export default function AuditPage() {
  return (
    <>
      <PageHero
        index="08"
        label="Audit Website Gratis"
        title={[
          <span key="a-1">Sebelum menambah</span>,
          <span key="a-2">fitur baru,</span>,
          <span key="a-3">
            <span className="font-serif font-normal italic text-lime">
              periksa yang sudah ada.
            </span>
          </span>,
        ]}
        intro={
          <p>
            Kirim alamat website kamu. Kami tinjau struktur, kecepatan, SEO
            dasar, dan alur konversi—lalu sampaikan bagian mana yang paling
            perlu diperbaiki lebih dulu.
          </p>
        }
        meta={[
          { label: "Biaya", value: "Gratis" },
          { label: "Respons", value: "< 2 hari kerja" },
          { label: "Bentuk", value: "Catatan ringkas" },
          { label: "Lewat", value: "WhatsApp" },
        ]}
      />

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside className="min-w-0 lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="mono-label flex items-center gap-3 text-ink/55">
                  <span className="h-1.5 w-1.5 bg-royal" />
                  Apa yang kami lihat
                </p>
                <h2 className="mt-5 max-w-[18ch] text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
                  Audit ringkas,{" "}
                  <span className="font-serif font-normal italic text-royal">
                    bukan vonis.
                  </span>
                </h2>
                <p className="mt-4 max-w-md text-[13px] leading-[1.75] text-ink/60 text-pretty">
                  Ini bukan audit menyeluruh atau uji penetrasi. Fokusnya
                  menemukan hambatan yang paling terasa bagi pengunjung dan
                  pemilik usaha.
                </p>

                <ul className="mt-7 border-t border-ink/15">
                  {checks.map((check) => (
                    <li
                      key={check.title}
                      className="flex items-start gap-3 border-b border-ink/10 py-4"
                    >
                      <Check
                        size={12}
                        strokeWidth={2.5}
                        className="mt-1 shrink-0 text-royal"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium leading-[1.4] text-ink">
                          {check.title}
                        </p>
                        <p className="mt-1 text-[11px] leading-[1.65] text-ink/50">
                          {check.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-[11px] leading-[1.65] text-ink/40">
                  Bila website kamu belum ada, lewati audit dan langsung isi
                  brief proyek. Kami akan mulai dari kebutuhan, bukan dari
                  masalah lama.
                </p>
              </div>
            </aside>

            <div className="min-w-0 lg:col-span-7">
              <AuditForm />
            </div>
          </div>

          <div className="mt-14 grid gap-6 border-t border-ink/15 pt-8 sm:grid-cols-3 lg:mt-20">
            {expectations.map((item) => (
              <div key={item.index} className="min-w-0">
                <p className="font-mono text-[9px] tracking-[0.12em] text-royal">
                  {item.index} /
                </p>
                <h3 className="mt-3 text-[15px] font-semibold leading-[1.3] tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-sm text-[12px] leading-[1.7] text-ink/55">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        index="02"
        label="Langkah berikutnya"
        title={
          <>
            Sudah tahu masalahnya?{" "}
            <span className="font-serif font-normal italic text-lime">
              Mari susun solusinya.
            </span>
          </>
        }
        copy={
          <p>
            Bila audit menemukan hal yang perlu dibangun ulang, brief proyek
            adalah tempat terbaik untuk memulai percakapan yang terarah.
          </p>
        }
        primaryHref="/start"
        primaryLabel="Mulai Diskusi"
        secondaryHref="/kalkulator"
        secondaryLabel="Hitung Estimasi"
      />
    </>
  );
}
