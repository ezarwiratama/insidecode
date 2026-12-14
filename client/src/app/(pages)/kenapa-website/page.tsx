import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CtaBand } from "@/components/pages/CtaBand";
import { PageHero } from "@/components/pages/PageHero";
import { StickyToc, type TocItem } from "@/components/pages/StickyToc";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kenapa Butuh Website",
  description:
    "Esai panjang tentang mengapa bisnis membutuhkan website, kapan sistem informasi custom masuk akal, dan bagaimana dashboard IoT mengubah cara memantau operasional.",
  alternates: { canonical: "/kenapa-website" },
  openGraph: {
    title: "Kenapa Butuh Website — Inside Code",
    description:
      "Website, sistem informasi, dan dashboard IoT: kapan masing-masing dibutuhkan, dan kapan tidak.",
    url: `${SITE.url}/kenapa-website`,
    type: "article",
  },
};

interface EssaySection {
  id: string;
  index: string;
  label: string;
  title: string;
  content: ReactNode;
}

const toc: TocItem[] = [
  { id: "kartu-nama", index: "01", label: "Bukan sekadar kartu nama" },
  { id: "kepercayaan", index: "02", label: "Kepercayaan sebelum percakapan" },
  { id: "pertanyaan-berulang", index: "03", label: "Pertanyaan yang berulang" },
  { id: "sistem", index: "04", label: "Kapan butuh sistem" },
  { id: "iot", index: "05", label: "Data lapangan" },
  { id: "tidak-dijanjikan", index: "06", label: "Yang tidak kami janjikan" },
  { id: "mulai", index: "07", label: "Mulai dengan tenang" },
];

const sections: EssaySection[] = [
  {
    id: "kartu-nama",
    index: "01",
    label: "Fondasi",
    title: "Website bukan sekadar kartu nama digital.",
    content: (
      <>
        <p>
          Ada anggapan bahwa website hanya diperlukan oleh perusahaan besar.
          Untuk usaha kecil, cukup satu akun media sosial dan nomor WhatsApp.
          Anggapan itu masuk akal sampai calon pembeli mulai bertanya hal yang
          sama berulang kali: harga, jam buka, cara pengiriman, dan apakah
          usaha ini benar-benar ada.
        </p>
        <p>
          Media sosial memang tempat orang menemukan kamu. Namun percakapan di
          sana cepat tenggelam oleh unggahan baru. Website melakukan pekerjaan
          yang berbeda: ia menampung informasi yang tidak berubah setiap hari
          dan menyajikannya dalam urutan yang kamu kendalikan. Satu tautan bisa
          menjawab pertanyaan yang biasanya membutuhkan sepuluh balasan chat.
        </p>
        <p>
          Di Inside Code, kami tidak membangun website karena semua orang
          memilikinya. Kami membangunnya ketika ada jarak antara kualitas usaha
          dan cara usaha itu terlihat secara online—dan jarak itu mulai
          kehilangan pelanggan.
        </p>
      </>
    ),
  },
  {
    id: "kepercayaan",
    index: "02",
    label: "Persepsi",
    title: "Kepercayaan terbentuk sebelum percakapan pertama.",
    content: (
      <>
        <p>
          Sebagian besar calon klien tidak menghubungi kamu langsung. Mereka
          membuka beberapa tab, membandingkan, lalu memutuskan mana yang
          terasa paling meyakinkan. Dalam proses itu, website bekerja seperti
          etalase: bukan satu-satunya faktor, tetapi sering menjadi penentu
          apakah orang mau melangkah masuk.
        </p>
        <p>
          Yang membuat meyakinkan bukan animasi mahal. Yang meyakinkan adalah
          kejelasan—apa yang kamu jual, untuk siapa, dengan harga dan proses
          seperti apa. Website yang jujur tentang batasan justru lebih dipercaya
          daripada website yang menjanjikan segalanya.
        </p>
        <p>
          Karena itu kami menolak mengisi halaman dengan logo klien yang belum
          pernah bekerja sama, atau testimoni yang tidak bisa ditunjukkan
          sumbernya. Kepercayaan dibangun dari bukti kecil yang konsisten, bukan
          dari klaim besar yang tidak bisa diverifikasi.
        </p>
      </>
    ),
  },
  {
    id: "pertanyaan-berulang",
    index: "03",
    label: "Operasional",
    title: "Setiap pertanyaan yang berulang adalah biaya.",
    content: (
      <>
        <p>
          Hitung berapa kali dalam seminggu kamu atau tim menjawab pertanyaan
          yang sama. Bila jawabannya bisa diringkas menjadi satu halaman,
          website akan menghemat waktu yang lebih besar daripada yang terlihat.
          Admin tidak perlu mengetik ulang, dan calon pembeli tidak perlu
          menunggu balasan.
        </p>
        <p>
          Untuk UMKM, bentuk paling sederhana adalah katalog dengan tombol
          pesan yang otomatis merangkum pilihan. Untuk perusahaan jasa, bentuknya
          bisa berupa arsip proyek dan halaman layanan yang menjelaskan ruang
          lingkup. Keduanya berangkat dari prinsip yang sama: pindahkan
          informasi yang stabil ke tempat yang bisa diakses kapan saja.
        </p>
        <p>
          Yang perlu dihindari adalah membuat website hanya karena ingin
          “terlihat modern”, lalu membiarkannya kosong. Website yang tidak
          dirawat lebih buruk daripada tidak punya website sama sekali—ia
          memberi kesan bahwa usaha kamu sudah berhenti bergerak.
        </p>
      </>
    ),
  },
  {
    id: "sistem",
    index: "04",
    label: "Sistem",
    title: "Kapan website saja tidak cukup.",
    content: (
      <>
        <p>
          Website menjawab pertanyaan dari luar. Sistem informasi menjawab
          pertanyaan dari dalam: stok mana yang hampir habis, pesanan mana yang
          belum diproses, siapa yang terakhir mengubah data. Ketika jawabannya
          hanya bisa diperoleh dengan membuka beberapa spreadsheet sekaligus,
          masalahnya bukan lagi soal tampilan.
        </p>
        <p>
          Sistem custom masuk akal ketika alur kerja kamu punya kekhasan yang
          tidak muat di perangkat lunak siap pakai. Misalnya kombinasi
          penjualan, produksi, dan pengiriman yang saling bergantung, atau
          kebutuhan audit yang menuntut catatan perubahan. Dalam kondisi seperti
          itu, memaksakan software generik justru menambah pekerjaan.
        </p>
        <p>
          Namun kami tidak menyarankan sistem besar di awal. Mulailah dari satu
          modul yang paling menyakitkan, ukur apakah perubahannya terasa, lalu
          perluas. Pendekatan bertahap lebih murah, lebih aman, dan lebih mudah
          diterima tim yang sudah terbiasa dengan cara lama.
        </p>
      </>
    ),
  },
  {
    id: "iot",
    index: "05",
    label: "IoT",
    title: "Kondisi lapangan tidak seharusnya dicek dengan berjalan kaki.",
    content: (
      <>
        <p>
          Di rumah kaca, gudang, atau fasilitas produksi, perubahan suhu dan
          kelembapan bisa terjadi lebih cepat daripada jadwal pemeriksaan
          manual. Sensor yang mengirim data secara berkala memberi kamu
          gambaran yang tidak bisa diberikan oleh pengecekan sesekali.
        </p>
        <p>
          Nilai sebenarnya bukan pada grafik yang bergerak, melainkan pada
          kemampuan mengambil keputusan lebih awal. Ketika kelembapan melewati
          ambang batas, notifikasi memungkinkan seseorang bertindak sebelum
          tanaman rusak atau produk terkontaminasi. Dashboard hanyalah cara
          membaca; tindakan tetap di tangan tim kamu.
        </p>
        <p>
          Karena itu kami selalu mulai dari pertanyaan: apa yang ingin dipantau,
          seberapa sering, dan apa yang akan dilakukan ketika angkanya tidak
          wajar. Tanpa jawaban atas pertanyaan terakhir, dashboard IoT hanya
          menjadi hiasan mahal.
        </p>
      </>
    ),
  },
  {
    id: "tidak-dijanjikan",
    index: "06",
    label: "Kejujuran",
    title: "Yang tidak kami janjikan.",
    content: (
      <>
        <p>
          Kami tidak menjanjikan peringkat pertama di Google dalam seminggu.
          Kami tidak menjanjikan penjualan berlipat hanya karena website baru.
          Kami juga tidak menjanjikan bahwa setiap bisnis membutuhkan sistem
          custom—sebagian justru lebih baik memulai dengan satu halaman
          sederhana.
        </p>
        <p>
          Yang kami janjikan adalah proses yang jelas: ruang lingkup tertulis,
          harga yang disepakati sebelum kerja, batas perubahan yang jelas,
          dan serah terima penuh di akhir. Bila di tengah proses kami menemukan
          bahwa solusi yang disepakati bukan yang terbaik, kami akan
          mengatakannya—meskipun berarti ruang lingkupnya mengecil.
        </p>
        <p>
          Kejujuran ini bukan gaya pemasaran. Ia adalah cara kami menjaga agar
          proyek tidak berakhir dengan kekecewaan yang sebenarnya bisa
          dihindari sejak percakapan pertama.
        </p>
      </>
    ),
  },
  {
    id: "mulai",
    index: "07",
    label: "Penutup",
    title: "Mulai dari satu pertanyaan yang benar.",
    content: (
      <>
        <p>
          Sebelum memikirkan fitur, tanyakan: masalah apa yang ingin
          diselesaikan, dan bagaimana kamu tahu masalah itu sudah membaik?
          Jawaban atas dua pertanyaan ini akan menentukan apakah kamu butuh
          website, sistem, dashboard, atau cukup memperbaiki satu halaman yang
          sudah ada.
        </p>
        <p>
          Bila kamu belum yakin, tidak masalah. Justru di situlah percakapan
          paling berguna terjadi. Kami lebih senang membantu kamu memilih
          langkah kecil yang tepat daripada membangun sesuatu yang besar tetapi
          tidak pernah dipakai.
        </p>
        <p>
          Website, sistem, dan IoT hanyalah alat. Yang membuatnya berarti adalah
          keputusan yang kamu ambil setelah alat itu bekerja.
        </p>
      </>
    ),
  },
];

export default function WhyWebsitePage() {
  return (
    <>
      <PageHero
        index="04"
        label="Kenapa Butuh Website"
        title={[
          <span key="w-1">Alat hanyalah alat.</span>,
          <span key="w-2">Yang membuatnya berarti</span>,
          <span key="w-3">
            <span className="font-serif font-normal italic text-lime">
              adalah keputusan kamu.
            </span>
          </span>,
        ]}
        intro={
          <p>
            Esai panjang tentang website, sistem informasi, dan dashboard IoT:
            kapan masing-masing dibutuhkan, kapan tidak, dan bagaimana
            memulainya tanpa membuang anggaran.
          </p>
        }
        meta={[
          { label: "Waktu baca", value: "± 9 menit" },
          { label: "Bagian", value: "07 bagian" },
          { label: "Penulis", value: "Inside Code" },
          { label: "Terbit", value: "2026" },
        ]}
      />

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <StickyToc items={toc} label="Daftar isi" />
            </div>

            <div className="min-w-0 lg:col-span-9">
              <div className="border-t border-ink/15 pt-6">
                <p className="mono-label flex items-center gap-3 text-ink/50">
                  <span className="h-1.5 w-1.5 bg-royal" />
                  Esai / Inside Code
                </p>
                <p className="mt-6 max-w-2xl text-[clamp(1.15rem,2.1vw,1.5rem)] font-medium leading-[1.55] tracking-[-0.02em] text-ink/80 text-pretty">
                  Sebagian bisnis tumbuh bukan karena memiliki lebih banyak
                  alat, tetapi karena alat yang dimilikinya benar-benar
                  dipakai. Tulisan ini mencoba memisahkan kebutuhan dari
                  kebiasaan mengikuti tren.
                </p>
              </div>

              <div className="mt-14 space-y-16 lg:space-y-24">
                {sections.map((section, index) => (
                  <article
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 border-t border-ink/15 pt-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <p className="mono-label flex items-center gap-3 text-ink/45">
                        <span className="text-royal">
                          {section.index} /
                        </span>
                        {section.label}
                      </p>
                      <span className="font-mono text-[9px] tracking-[0.12em] text-ink/25">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(sections.length).padStart(2, "0")}
                      </span>
                    </div>

                    <h2 className="mt-5 max-w-[24ch] text-[clamp(1.65rem,3.2vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.04em]">
                      {section.title}
                    </h2>

                    <div
                      className={
                        index === 0
                          ? "mt-6 max-w-2xl space-y-5 text-[15px] leading-[1.85] text-ink/70 text-pretty first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.2rem] first-letter:italic first-letter:leading-[0.78] first-letter:text-royal"
                          : "mt-6 max-w-2xl space-y-5 text-[15px] leading-[1.85] text-ink/70 text-pretty"
                      }
                    >
                      {section.content}
                    </div>

                    {section.id === "pertanyaan-berulang" ? (
                      <div className="mt-8 max-w-2xl border-l-2 border-lime bg-ink p-5 text-white">
                        <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-lime">
                          Ringkas
                        </p>
                        <p className="mt-2 font-serif text-[clamp(1.2rem,2.2vw,1.6rem)] italic leading-[1.4] text-white/85">
                          “Bila jawabannya bisa diringkas menjadi satu
                          halaman, website akan menghemat lebih banyak waktu
                          daripada yang terlihat.”
                        </p>
                      </div>
                    ) : null}

                    {section.id === "tidak-dijanjikan" ? (
                      <div className="mt-8 grid max-w-2xl gap-4 border-y border-ink/15 py-5 sm:grid-cols-3">
                        {[
                          ["Tanpa", "janji peringkat instan"],
                          ["Tanpa", "klaim penjualan palsu"],
                          ["Dengan", "scope dan harga tertulis"],
                        ].map(([label, value]) => (
                          <div key={value}>
                            <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-ink/35">
                              {label}
                            </p>
                            <p className="mt-1 text-[12px] leading-[1.5] text-ink/70">
                              {value}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>

              <div className="mt-16 border-t border-ink/15 pt-6">
                <p className="max-w-2xl text-[13px] leading-[1.75] text-ink/50">
                  Tulisan ini adalah pandangan tim Inside Code, bukan jaminan
                  hasil. Setiap bisnis punya konteks yang berbeda; keputusan
                  terbaik biasanya lahir dari percakapan, bukan dari daftar
                  fitur.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href="/start"
                    className="group inline-flex items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-royal transition-colors hover:text-ink"
                  >
                    Diskusikan kebutuhan kamu
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                  <a
                    href="/cara-pesan"
                    className="group inline-flex items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-ink/50 transition-colors hover:text-ink"
                  >
                    Lihat cara pesan
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        index="05"
        label="Kenapa Butuh Website"
        title={
          <>
            Sudah menemukan{" "}
            <span className="font-serif font-normal italic text-lime">
              masalahnya?
            </span>
          </>
        }
        copy={
          <p>
            Ceritakan satu hal yang paling ingin kamu perbaiki. Kami akan
            membantu menilai solusi paling sederhana yang masuk akal.
          </p>
        }
        primaryHref="/start"
        primaryLabel="Mulai Diskusi"
        secondaryHref="/portofolio"
        secondaryLabel="Lihat Portofolio"
      />
    </>
  );
}
