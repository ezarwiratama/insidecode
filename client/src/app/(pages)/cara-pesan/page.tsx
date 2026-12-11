import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CtaBand } from "@/components/pages/CtaBand";
import { PageHero } from "@/components/pages/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { EditorialButton } from "@/components/motion/EditorialButton";
import { SITE } from "@/lib/site";
import { WORKFLOW_STEPS } from "@/lib/workflow";

export const metadata: Metadata = {
  title: "Cara Pesan",
  description:
    "Alur pemesanan website dan sistem di Inside Code dalam empat tahap: bedah kebutuhan, desain, development, lalu peluncuran. Lengkap dengan hal yang perlu kamu siapkan.",
  alternates: { canonical: "/cara-pesan" },
  openGraph: {
    title: "Cara Pesan — Inside Code",
    description:
      "Empat tahap kerja yang jelas, dari brief awal sampai serah terima.",
    url: `${SITE.url}/cara-pesan`,
  },
};

const steps = [
  {
    ...WORKFLOW_STEPS[0],
    duration: "1–2 hari",
    lead: "Kita memastikan masalahnya benar sebelum menulis solusi.",
    points: [
      "Sesi 30–45 menit lewat panggilan atau pertemuan di Semarang.",
      "Pemetaan tujuan bisnis, pengguna, dan fitur yang benar-benar dipakai.",
      "Rekomendasi paket, estimasi biaya, dan draf ruang lingkup tertulis.",
    ],
    prepare: [
      "Ringkasan usaha dalam 3–5 kalimat.",
      "Tujuan utama website atau sistem ini.",
      "Dua atau tiga contoh situs yang kamu sukai—dan alasannya.",
      "Daftar fitur yang wajib ada, bukan sekadar nice to have.",
    ],
    output: "Dokumen ruang lingkup dan penawaran.",
  },
  {
    ...WORKFLOW_STEPS[1],
    duration: "2–4 hari",
    lead: "Arah visual dan struktur halaman disepakati sebelum coding.",
    points: [
      "Wireframe untuk halaman utama dan alur penting.",
      "Arah visual: tipografi, warna, komposisi, dan ritme konten.",
      "Jumlah revisi disepakati di awal dan ditulis di penawaran.",
    ],
    prepare: [
      "Logo dalam format vektor bila tersedia.",
      "Foto produk, tempat, atau tim dengan resolusi terbaik.",
      "Konten dasar: profil singkat, daftar layanan, dan harga bila dipublikasikan.",
      "Akses domain dan hosting, bila sudah ada.",
    ],
    output: "Desain disetujui dan konten siap diproduksi.",
  },
  {
    ...WORKFLOW_STEPS[2],
    duration: "Sesuai scope",
    lead: "Kode ditulis dengan preview yang bisa kamu buka kapan saja.",
    points: [
      "Pembangunan halaman, sistem, atau dashboard sesuai scope.",
      "Preview staging untuk mengecek progres dan memberi catatan.",
      "Quality check: responsivitas, kecepatan, SEO dasar, dan aksesibilitas.",
    ],
    prepare: [
      "Waktu untuk meninjau preview, minimal dua kali.",
      "Data produk, harga, dan informasi kontak yang final.",
      "Kredensial integrasi bila memakai layanan pihak ketiga.",
      "Satu narahubung yang berwenang memberi persetujuan.",
    ],
    output: "Versi siap uji dengan catatan revisi yang terdokumentasi.",
  },
  {
    ...WORKFLOW_STEPS[3],
    duration: "1–2 hari + 30 hari",
    lead: "Rilis ke domain resmi, lalu kami tetap ada untuk perbaikan.",
    points: [
      "Peluncuran ke domain, pengaturan DNS, dan pemeriksaan akhir.",
      "Serah terima akses, repositori, dan aset desain.",
      "Pendampingan 30 hari untuk error atau bug setelah rilis.",
    ],
    prepare: [
      "Persetujuan akhir sebelum peluncuran.",
      "Waktu untuk sesi serah terima singkat dengan tim internal.",
      "Rencana siapa yang akan memperbarui konten.",
      "Daftar pertanyaan yang muncul saat tim mulai memakai.",
    ],
    output: "Website aktif, akses diserahkan, dan pendampingan berjalan.",
  },
];

export default function OrderingGuidePage() {
  return (
    <>
      <PageHero
        index="03"
        label="Cara Pesan"
        title={[
          <span key="c-1">Empat tahap,</span>,
          <span key="c-2">tanpa kejutan</span>,
          <span key="c-3">
            <span className="font-serif font-normal italic text-lime">
              di tengah jalan.
            </span>
          </span>,
        ]}
        intro={
          <p>
            Proses yang baik bukan yang paling cepat, tetapi yang membuat
            kamu tahu sedang berada di mana. Berikut alur kerja kami,
            termasuk hal yang perlu kamu siapkan di setiap tahap.
          </p>
        }
        actions={
          <EditorialButton href="/start" variant="lime" size="md">
            Mulai Diskusi
          </EditorialButton>
        }
        meta={[
          { label: "Tahap", value: "04 langkah" },
          { label: "Tenggat", value: "Sesuai scope" },
          { label: "Revisi", value: "2 kali terarah" },
          { label: "Pendampingan", value: "30 hari" },
        ]}
      />

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-8 border-t border-ink/15 pt-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mono-label flex items-center gap-3 text-ink/60">
                <span className="text-royal">01 /</span>
                Alur kerja
              </p>
              <h2 className="mt-6 max-w-[18ch] text-[clamp(1.9rem,3.8vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                Yang kami kerjakan,{" "}
                <span className="font-serif font-normal italic text-royal">
                  dan yang kami minta.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-md text-sm leading-[1.75] text-ink/60 text-pretty lg:ml-auto">
                Kami tidak akan meminta DP sebelum ruang lingkup jelas.
                Sebaliknya, kami juga perlu bahan dari kamu agar tahap
                berikutnya tidak tertahan.
              </p>
            </div>
          </div>

          <div className="mt-14 lg:mt-20">
            {steps.map((step, index) => (
              <Reveal key={step.index} delay={index * 0.04}>
                <article className="border-t border-ink/20 py-9 lg:py-12">
                  <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-5">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-mono text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1] tracking-[-0.055em] text-royal">
                          {step.index}
                        </span>
                        <span className="shrink-0 border border-ink/15 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.1em] text-ink/45">
                          {step.duration}
                        </span>
                      </div>
                      <h3 className="mt-6 text-[clamp(1.5rem,2.8vw,2.2rem)] font-semibold leading-[1.08] tracking-[-0.04em]">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-md text-[14px] leading-[1.7] text-ink/60 text-pretty">
                        {step.lead}
                      </p>
                      <ul className="mt-6 space-y-2.5">
                        {step.points.map((point) => (
                          <li
                            key={point}
                            className="flex min-w-0 items-start gap-2.5 text-[12px] leading-[1.65] text-ink/65"
                          >
                            <Check
                              size={11}
                              strokeWidth={2}
                              className="mt-[4px] shrink-0 text-royal"
                              aria-hidden="true"
                            />
                            <span className="min-w-0">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-7">
                      <div className="grid gap-6 sm:grid-cols-2">
                        <div className="border border-ink/15 p-5">
                          <p className="mono-label flex items-center gap-2.5 text-ink">
                            <span className="h-1.5 w-1.5 bg-lime" />
                            kamu siapkan
                          </p>
                          <ul className="mt-4 space-y-2.5">
                            {step.prepare.map((item) => (
                              <li
                                key={item}
                                className="flex min-w-0 items-start gap-2.5 text-[12px] leading-[1.6] text-ink/60"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-[7px] h-1 w-1 shrink-0 bg-ink/30"
                                />
                                <span className="min-w-0">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-col justify-between border border-ink/15 bg-ink p-5 text-white">
                          <div>
                            <p className="mono-label flex items-center gap-2.5 text-white/60">
                              <span className="h-1.5 w-1.5 bg-royal" />
                              Keluaran
                            </p>
                            <p className="mt-4 text-[15px] font-medium leading-[1.5] text-white">
                              {step.output}
                            </p>
                          </div>
                          <p className="mt-6 font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">
                            Tahap {step.index} / {steps.length}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-4 grid gap-5 border-y border-ink/15 py-6 sm:grid-cols-2">
              <p className="text-sm leading-[1.75] text-ink/60 text-pretty">
                <span className="font-medium text-ink">Catatan jujur:</span>{" "}
                tenggat bisa bergeser bila bahan dari klien terlambat. Kami
                akan memberi tahu lebih awal, bukan mendadak di hari
                peluncuran.
              </p>
              <div className="sm:text-right">
                <EditorialButton
                  href="/start"
                  variant="lime"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  Mulai Sekarang
                </EditorialButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        index="02"
        label="Cara Pesan"
        title={
          <>
            Siap memulai{" "}
            <span className="font-serif font-normal italic text-lime">
              tahap pertama?
            </span>
          </>
        }
        copy={
          <p>
            Isi brief singkat. Kami akan menghubungi kamu untuk menjadwalkan
            sesi bedah kebutuhan—tanpa biaya dan tanpa kewajiban.
          </p>
        }
        primaryHref="/start"
        primaryLabel="Mulai Diskusi"
        secondaryHref="/faq"
        secondaryLabel="Baca FAQ"
      />
    </>
  );
}
