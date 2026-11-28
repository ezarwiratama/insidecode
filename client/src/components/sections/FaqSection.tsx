import { FaqAccordion } from "@/components/motion/FaqAccordion";
import type { FaqItem } from "@/components/motion/FaqAccordion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

const faqs: FaqItem[] = [
  {
    index: "01",
    question: "Berapa lama pengerjaan sebuah website?",
    answer:
      "Website UMKM biasanya selesai dalam 5–14 hari kerja, tergantung jumlah halaman dan kesiapan konten. Sistem custom dan dashboard IoT berjalan bertahap, umumnya 3–6 minggu, dengan progres yang bisa dipantau di setiap tahap.",
  },
  {
    index: "02",
    question: "Apa saja yang termasuk domain dan hosting?",
    answer:
      "Untuk paket website, kami membantu pembelian dan pengaturan domain serta hosting satu tahun pertama. Domain didaftarkan atas nama Anda, bukan nama kami, sehingga kendali tetap di tangan pemilik usaha.",
  },
  {
    index: "03",
    question: "Bagaimana skema pembayarannya?",
    answer:
      "DP 50% setelah ruang lingkup disepakati, pelunasan saat proyek siap rilis. Untuk sistem custom, pembayaran mengikuti tahapan pekerjaan yang tertulis di proposal, bukan sekaligus di awal.",
  },
  {
    index: "04",
    question: "Berapa kali revisi yang diberikan?",
    answer:
      "Paket website mendapat dua kali revisi terarah pada tahap desain dan konten. Revisi dilakukan sebelum rilis agar perubahan tidak menumpuk. Permintaan di luar ruang lingkup akan dihitung sebagai penambahan yang disepakati bersama.",
  },
  {
    index: "05",
    question: "Siapa pemilik kode dan aset digitalnya?",
    answer:
      "Anda. Setelah pelunasan, source code, desain, domain, dan aset lain diserahkan sepenuhnya kepada klien. Kami tidak mengunci usaha Anda di platform yang hanya bisa kami kelola.",
  },
  {
    index: "06",
    question: "Bagaimana cara kerja dashboard IoT?",
    answer:
      "Sensor di lapangan mengirim data lewat gateway ke server, lalu dashboard menampilkannya secara real-time. Anda bisa melihat riwayat, mengatur ambang batas, dan menerima notifikasi ketika kondisi di luar batas wajar.",
  },
  {
    index: "07",
    question: "Apakah ada maintenance setelah rilis?",
    answer:
      "Ada masa garansi maintenance 30 hari untuk perbaikan bug dan penyesuaian kecil. Setelah itu, tersedia paket pendampingan bulanan bila Anda ingin situs tetap diperbarui, dipantau, dan dikembangkan.",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      className="section-pad relative bg-white text-ink"
      aria-labelledby="faq-title"
    >
      <div className="container-editorial">
        <SectionIntro
          index="06"
          label="FAQ"
          headingId="faq-title"
          titleLines={[
            <span key="f-1">Pertanyaan yang</span>,
            <span key="f-2">biasanya muncul</span>,
            <span key="f-3">
              <span className="font-serif font-normal italic text-royal">
                sebelum mulai.
              </span>
            </span>,
          ]}
          aside={
            <p>
              Jawaban singkat dan jujur. Sisanya bisa kita bahas lewat
              percakapan.
            </p>
          }
        />

        <FaqAccordion items={faqs} />

        <Reveal>
          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-ink/15 pt-5 sm:flex-row sm:items-center">
            <p className="flex items-center gap-3 text-sm text-ink/65">
              <span className="h-1.5 w-1.5 shrink-0 bg-lime" />
              Masih ada yang ingin ditanyakan?
            </p>
            <a
              href="/faq"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:text-royal"
            >
              Lihat semua FAQ
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
