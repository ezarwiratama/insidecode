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
    // TODO: confirm who pays the domain fee after the first year.
    answer:
      "Kami membantu deploy website sampai aktif di domain kamu dan memastikan pengaturan teknisnya benar. Biaya domain dan hosting mengikuti kesepakatan paket; detailnya ditulis di penawaran sebelum pekerjaan dimulai.",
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
    // TODO: confirm revision count with the studio before publishing.
    answer:
      "Jumlah revisi disepakati di awal dan ditulis di penawaran. Revisi dilakukan sebelum rilis agar perubahan tidak menumpuk. Permintaan di luar ruang lingkup akan dihitung sebagai penambahan yang disepakati bersama.",
  },
  {
    index: "05",
    question: "Siapa pemilik kode dan aset digitalnya?",
    answer:
      "Kamu. Full source code diserahkan saat serah terima.",
  },
  {
    index: "06",
    question: "Bagaimana cara kerja dashboard IoT?",
    answer:
      "Sensor di lapangan mengirim data lewat gateway ke server, lalu dashboard menampilkannya secara real-time. Kamu bisa melihat riwayat, mengatur ambang batas, dan menerima notifikasi ketika kondisi di luar batas wajar.",
  },
  {
    index: "07",
    question: "Apakah ada maintenance setelah rilis?",
    // TODO: confirm pricing for the maintenance package.
    answer:
      "30 hari pendampingan setelah launching untuk error atau bug. Setelah itu tersedia paket perawatan.",
  },
];

export function FaqSection() {
  return (
    <section
      id="faq"
      data-theme="white"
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
            <span key="f-2">
              <span className="font-serif font-normal italic text-royal">
                sering muncul.
              </span>
            </span>,
          ]}
        />

        <FaqAccordion items={faqs} />

        <Reveal>
          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-ink/15 pt-5 sm:flex-row sm:items-center">
            <p className="flex items-center gap-3 text-secondary text-ink/70">
              <span className="h-1.5 w-1.5 shrink-0 bg-lime" />
              Masih ada yang ingin ditanyakan?
            </p>
            <a
              href="/faq"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-label font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:text-royal"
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
