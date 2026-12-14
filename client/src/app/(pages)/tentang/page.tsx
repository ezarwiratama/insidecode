import type { Metadata } from "next";
import { CtaBand } from "@/components/pages/CtaBand";
import { PageHero } from "@/components/pages/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Inside Code adalah studio digital dari Semarang yang membangun website, sistem informasi, dan dashboard IoT. Ini filosofi, cerita, nilai, dan prinsip kerja kami.",
  alternates: { canonical: "/tentang" },
  openGraph: {
    title: "Tentang Inside Code",
    description:
      "Filosofi, cerita studio di Semarang, nilai, dan prinsip kerja Inside Code.",
    url: `${SITE.url}/tentang`,
  },
};

const values = [
  {
    index: "01",
    title: "Jelas sebelum canggih",
    copy: "Struktur yang mudah dipahami lebih berharga daripada animasi yang memukau. Kami memilih kejelasan lebih dulu, lalu menambahkan lapisan visual yang mendukungnya.",
  },
  {
    index: "02",
    title: "Jujur soal batasan",
    copy: "Bila sebuah fitur belum layak dibangun, kami akan mengatakannya. Bila hasilnya belum bisa diukur, kami tidak akan mengarang angka untuk meyakinkan kamu.",
  },
  {
    index: "03",
    title: "Milik kamu sepenuhnya",
    copy: "Domain, kode, dan aset digital diserahkan atas nama kamu. Kami tidak ingin mengunci klien dengan ketergantungan yang tidak perlu.",
  },
  {
    index: "04",
    title: "Kecil tapi tuntas",
    copy: "Kami lebih memilih mengerjakan sedikit proyek dengan perhatian penuh daripada mengambil banyak pekerjaan lalu kehilangan detail.",
  },
];

const principles = [
  {
    index: "01",
    title: "Tulis dulu, baru bangun",
    copy: "Ruang lingkup, harga, dan batas perubahan ditulis sebelum pekerjaan dimulai. Kesepakatan lisan mudah berubah menjadi ekspektasi yang berbeda.",
  },
  {
    index: "02",
    title: "Tunjukkan progres, bukan janji",
    copy: "Preview staging dibuka sejak tahap awal. Kamu bisa melihat apa yang sedang dikerjakan, bukan menunggu laporan di akhir.",
  },
  {
    index: "03",
    title: "Perubahan terarah, bukan tanpa batas",
    // TODO: confirm revision count with the studio before publishing.
    copy: "Jumlah revisi disepakati di awal dan ditulis di penawaran. Perubahan tambahan selalu dibicarakan dengan scope yang jelas.",
  },
  {
    index: "04",
    title: "Serahkan dengan lengkap",
    copy: "Akses repositori, kredensial, dan panduan singkat diserahkan saat peluncuran. Proyek selesai ketika kamu bisa merawatnya sendiri.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="06"
        label="Tentang"
        title={[
          <span key="t-1">Studio kecil</span>,
          <span key="t-2">di Semarang,</span>,
          <span key="t-3">
            <span className="font-serif font-normal italic text-lime">
              dengan niat yang jelas.
            </span>
          </span>,
        ]}
        intro={
          <p>
            Kami membangun website, sistem informasi, dan dashboard IoT untuk
            bisnis yang ingin bergerak lebih pasti—tanpa jargon berlebihan dan
            tanpa janji yang tidak bisa ditepati.
          </p>
        }
        meta={[
          { label: "Basis", value: "Semarang, Jawa Tengah" },
          { label: "Fokus", value: "Website · Sistem · IoT" },
          { label: "Cara kerja", value: "Studio kecil, langsung" },
          { label: "Status", value: "Open for projects" },
        ]}
      />

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <div className="lg:sticky lg:top-28">
                <p className="mono-label flex items-center gap-3 text-ink/55">
                  <span className="h-1.5 w-1.5 bg-royal" />
                  Filosofi
                </p>
                <p className="mt-4 max-w-[220px] font-serif text-[clamp(1.4rem,2.4vw,1.9rem)] italic leading-[1.25] text-ink/70">
                  “Alat yang baik tidak berteriak. Ia bekerja, lalu
                  menghilang di balik hasilnya.”
                </p>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-9">
              <div className="border-t border-ink/15 pt-6">
                <p className="mono-label flex items-center gap-3 text-ink/50">
                  <span className="text-royal">01 /</span>
                  Pembuka
                </p>

                <div className="mt-6 max-w-3xl space-y-5 text-[15px] leading-[1.85] text-ink/70 text-pretty">
                  <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.6rem] first-letter:italic first-letter:leading-[0.78] first-letter:text-royal">
                    Inside Code lahir dari satu pengamatan sederhana: banyak
                    usaha yang kualitasnya baik, tetapi cara mereka hadir
                    secara digital tidak mencerminkan hal itu. Foto produk
                    tersebar, informasi harga berubah-ubah di kolom komentar,
                    dan calon pembeli harus bertanya berkali-kali hanya untuk
                    memahami apa yang dijual.
                  </p>
                  <p>
                    Kami percaya website bukan sekadar pajangan. Ia adalah
                    tempat kerja: menjawab pertanyaan, menyusun katalog,
                    menerima brief, dan kadang menghubungkan data lapangan ke
                    keputusan yang lebih cepat. Karena itu kami tidak memulai
                    dari template, tetapi dari pertanyaan tentang bagaimana
                    usaha kamu benar-benar berjalan.
                  </p>
                  <p>
                    Kami memilih tetap kecil. Dengan begitu, orang yang
                    berbicara dengan kamu di awal adalah orang yang juga
                    menulis kode dan memeriksa hasilnya sebelum rilis. Tidak
                    ada estafet panjang yang membuat konteks hilang di tengah
                    jalan.
                  </p>
                </div>
              </div>

              <Reveal>
                <div className="mt-14 border-t border-ink/15 pt-6">
                  <p className="mono-label flex items-center gap-3 text-ink/50">
                    <span className="text-royal">02 /</span>
                    Nilai
                  </p>
                  <div className="mt-8 grid gap-x-8 gap-y-9 sm:grid-cols-2">
                    {values.map((value) => (
                      <div key={value.index} className="min-w-0">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-[10px] tracking-[0.12em] text-royal">
                            {value.index} /
                          </span>
                          <h2 className="text-lg font-semibold tracking-[-0.025em]">
                            {value.title}
                          </h2>
                        </div>
                        <p className="mt-2.5 text-[13px] leading-[1.7] text-ink/60 text-pretty">
                          {value.copy}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="mt-16 border-t border-ink/15 pt-6">
                  <p className="mono-label flex items-center gap-3 text-ink/50">
                    <span className="text-royal">03 /</span>
                    Cerita
                  </p>

                  <div className="mt-8 grid gap-6 border-t border-ink/15 pt-6 sm:grid-cols-[180px_1fr] sm:items-start sm:gap-8">
                    {/* TODO: ganti kotak ini dengan foto founder asli (aspect 4/5). */}
                    <div className="relative aspect-[4/5] w-full max-w-[180px] border border-ink/15 bg-ink/[0.04]">
                      <span className="absolute inset-0 flex items-center justify-center px-3 text-center font-mono text-label uppercase tracking-[0.12em] text-ink/40">
                        Foto founder
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="mono-label text-royal">Pendiri</p>
                      {/* TODO: ganti dengan nama founder asli. */}
                      <p className="mt-2 text-xl font-semibold tracking-[-0.02em]">
                        Nama Founder
                      </p>
                      {/* TODO: ganti dengan peran dan fokus founder. */}
                      <p className="mt-1 font-mono text-label uppercase tracking-[0.1em] text-ink/50">
                        Peran / fokus
                      </p>
                      {/* TODO: tulis latar belakang singkat pendiri. */}
                      <p className="mt-4 max-w-xl text-body leading-[1.65] text-ink/70 text-pretty">
                        Ceritakan singkat latar belakang pendiri dan alasan
                        Inside Code berdiri.
                      </p>
                    </div>
                  </div>

                  <h2 className="mt-12 max-w-[22ch] text-[clamp(1.7rem,3.2vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.04em]">
                    Semarang, kota yang{" "}
                    <span className="font-serif font-normal italic text-royal">
                      tidak buru-buru.
                    </span>
                  </h2>
                  <div className="mt-6 max-w-3xl space-y-5 text-[15px] leading-[1.85] text-ink/70 text-pretty">
                    <p>
                      Bekerja dari Semarang memberi kami jarak yang sehat dari
                      kebisingan tren. Kami bisa melihat bagaimana usaha lokal
                      berdagang, bagaimana koperasi mencatat stok, dan
                      bagaimana tim lapangan memeriksa alat. Persoalan nyata
                      di sekitar kami sering kali lebih rumit—dan lebih
                      menarik—daripada studi kasus di konferensi.
                    </p>
                    <p>
                      Kota ini juga mengajarkan soal ritme. Tidak semua hal
                      harus selesai dalam semalam. Website yang baik butuh
                      waktu untuk memahami isi, sistem yang baik butuh waktu
                      untuk diuji. Kami memilih menghormati proses itu
                      daripada mengejar tenggat yang tidak masuk akal.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="mt-16 border-t border-ink/15 pt-6">
                  <p className="mono-label flex items-center gap-3 text-ink/50">
                    <span className="text-royal">04 /</span>
                    Prinsip kerja
                  </p>
                  <div className="mt-8">
                    {principles.map((principle) => (
                      <div
                        key={principle.index}
                        className="grid gap-3 border-t border-ink/10 py-5 sm:grid-cols-12 sm:gap-6"
                      >
                        <div className="sm:col-span-4">
                          <p className="flex items-baseline gap-3 text-[15px] font-semibold tracking-[-0.02em]">
                            <span className="font-mono text-[9px] tracking-[0.12em] text-royal">
                              {principle.index}
                            </span>
                            {principle.title}
                          </p>
                        </div>
                        <p className="max-w-xl text-[13px] leading-[1.75] text-ink/60 text-pretty sm:col-span-8">
                          {principle.copy}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="mt-14 border-t border-ink/15 pt-6">
                  <p className="max-w-2xl text-[15px] leading-[1.85] text-ink/70 text-pretty">
                    Bila kamu mencari vendor yang bisa mengeksekusi daftar
                    fitur tanpa bertanya, kami mungkin bukan pilihan yang
                    tepat. Bila kamu ingin berdiskusi tentang masalah, bujet,
                    dan langkah paling masuk akal, kami senang memulainya
                    dari percakapan singkat.
                  </p>
                  <p className="mt-6 font-serif text-[clamp(1.4rem,2.6vw,2rem)] italic leading-[1.3] text-royal">
                    — Tim Inside Code, Semarang
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        index="07"
        label="Tentang"
        title={
          <>
            Ada masalah yang{" "}
            <span className="font-serif font-normal italic text-lime">
              layak dibicarakan?
            </span>
          </>
        }
        copy={
          <p>
            Kami membuka ruang untuk proyek yang jelas tujuannya, sekecil apa
            pun tahap awalnya.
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
