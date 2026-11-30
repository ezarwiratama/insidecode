import type { FaqEntry } from "./faq-data";

export interface SegmentLine {
  text: string;
  accent?: boolean;
}

export interface SegmentConfig {
  slug: string;
  index: string;
  label: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: SegmentLine[];
  intro: string;
  audience: string;
  problems: { title: string; copy: string }[];
  deliverables: { title: string; copy: string }[];
  packageCode: string;
  packageNote: string;
  faq: FaqEntry[];
  ctaTitle: string;
  ctaCopy: string;
}

export const SEGMENTS: Record<string, SegmentConfig> = {
  "website-umkm": {
    slug: "website-umkm",
    index: "01",
    label: "Website UMKM",
    metaTitle: "Jasa Website UMKM",
    metaDescription:
      "Website untuk UMKM, F&B, dan jasa lokal: katalog rapi, checkout WhatsApp, dan struktur yang siap ditemukan di Google. Dibangun langsung oleh Inside Code di Semarang.",
    kicker: "Untuk usaha yang ingin terlihat serius tanpa terasa korporat.",
    title: [
      { text: "Rumah digital" },
      { text: "pertama untuk", accent: false },
      { text: "usaha kecil.", accent: true },
    ],
    intro:
      "Banyak UMKM sudah punya produk bagus, tetapi calon pembeli harus bertanya lewat DM satu per satu. Website UMKM yang kami bangun menyusun informasi, katalog, dan alur pemesanan agar orang bisa memahami usaha kamu dalam satu kunjungan—lalu menghubungi kamu dengan konteks yang jelas.",
    audience: "UMKM, F&B, jasa lokal, personal brand",
    problems: [
      {
        title: "Informasi tersebar di media sosial",
        copy: "Harga, jam buka, dan varian produk tercampur di unggahan lama. Calon pembeli menyerah sebelum sempat bertanya.",
      },
      {
        title: "Pesanan masuk tanpa struktur",
        copy: "Chat berisi pesanan, pertanyaan, dan keluhan dalam satu antrean. Detail penting mudah terlewat saat jam sibuk.",
      },
      {
        title: "Sulit ditemukan di Google",
        copy: "Nama usaha belum punya halaman yang bisa diindeks, sehingga pencarian lokal selalu berakhir di kompetitor.",
      },
    ],
    deliverables: [
      {
        title: "Landing page atau katalog ringkas",
        copy: "Satu sampai tiga halaman yang fokus pada produk unggulan, cerita usaha, dan cara membeli.",
      },
      {
        title: "Alur pesan ke WhatsApp",
        copy: "Tombol dan formulir yang otomatis merangkum produk, jumlah, dan catatan sebelum masuk ke WhatsApp kamu.",
      },
      {
        title: "Struktur SEO lokal",
        copy: "Judul, deskripsi, dan data usaha yang membantu Google memahami lokasi serta layanan kamu.",
      },
      {
        title: "Domain dan hosting tahun pertama",
        copy: "Kami bantu pengaturan teknis agar kamu bisa langsung fokus pada konten dan penjualan.",
      },
    ],
    packageCode: "01",
    packageNote:
      "Cocok untuk usaha yang baru memulai kehadiran digital dan ingin rilis cepat dengan biaya terkendali.",
    faq: [
      {
        index: "01",
        question: "Apakah bisa hanya satu halaman?",
        answer:
          "Bisa. Paket Starter UMKM memang dirancang untuk satu halaman yang padat dan terarah. Bila nanti produk bertambah, halaman katalog bisa ditambahkan tanpa membangun ulang semuanya.",
      },
      {
        index: "02",
        question: "Saya belum punya foto produk yang bagus.",
        answer:
          "Kita bisa mulai dengan foto yang ada dan menyusun komposisi yang membuatnya tetap layak tampil. Bila memungkinkan, kami akan memberi arahan sederhana untuk sesi foto ulang setelah website rilis.",
      },
      {
        index: "03",
        question: "Apakah bisa langsung menerima pembayaran online?",
        answer:
          "Bisa, tetapi butuh integrasi payment gateway dan verifikasi usaha. Untuk tahap awal, checkout WhatsApp biasanya lebih cepat dan tetap efektif.",
      },
    ],
    ctaTitle: "Mulai dari satu halaman yang benar.",
    ctaCopy:
      "Ceritakan produk unggulan dan target pembeli kamu. Kami akan membantu menyusun halaman pertama yang layak dibagikan.",
  },
  "website-company-profile": {
    slug: "website-company-profile",
    index: "02",
    label: "Company Profile",
    metaTitle: "Jasa Website Company Profile",
    metaDescription:
      "Website company profile untuk perusahaan, kontraktor, dan penyedia jasa: arsip proyek, halaman layanan, dan alur inquiry yang rapi. Dikerjakan Inside Code, Semarang.",
    kicker: "Untuk perusahaan yang dinilai dari kesan pertama.",
    title: [
      { text: "Profil yang" },
      { text: "menjelaskan" },
      { text: "kredibilitas.", accent: true },
    ],
    intro:
      "Company profile bukan sekadar brosur digital. Ia harus menjawab pertanyaan calon klien dalam hitungan detik: siapa kamu, apa yang sudah dikerjakan, dan bagaimana cara bekerja sama. Kami menyusun halaman yang membuat tim sales kamu tidak perlu mengulang penjelasan yang sama setiap hari.",
    audience: "Perusahaan jasa, kontraktor, agribisnis, klinik",
    problems: [
      {
        title: "Portofolio tersebar dalam PDF",
        copy: "Setiap calon klien meminta dokumen berbeda. Versi terbaru sering tertinggal di laptop seseorang.",
      },
      {
        title: "Situs lama sulit diperbarui",
        copy: "Menambah proyek atau mengubah layanan butuh bantuan developer, sehingga konten basi dibiarkan.",
      },
      {
        title: "Inquiry datang tanpa konteks",
        copy: "Pesan masuk hanya berisi salam. Tim harus bertanya ulang kebutuhan, anggaran, dan tenggat.",
      },
    ],
    deliverables: [
      {
        title: "Arsitektur halaman yang jelas",
        copy: "Beranda, tentang, layanan, arsip proyek, dan kontak yang saling terhubung tanpa halaman yatim.",
      },
      {
        title: "Arsip proyek terstruktur",
        copy: "Setiap proyek punya halaman ringkas dengan konteks masalah, solusi, dan lingkup pekerjaan.",
      },
      {
        title: "CMS ringan",
        copy: "Tim kamu dapat menambah proyek dan memperbarui layanan tanpa menyentuh kode.",
      },
      {
        title: "Formulir inquiry terarah",
        copy: "Pertanyaan yang tepat sejak awal membantu tim sales menyiapkan respons yang relevan.",
      },
    ],
    packageCode: "02",
    packageNote:
      "Paling sering dipilih perusahaan yang butuh arsip proyek, halaman layanan, dan pembaruan konten mandiri.",
    faq: [
      {
        index: "01",
        question: "Berapa banyak halaman yang bisa dibuat?",
        answer:
          "Paket Business Growth mencakup hingga enam halaman editorial. Bila kebutuhan bertambah, kami dapat menyusun penawaran terpisah dengan scope yang jelas.",
      },
      {
        index: "02",
        question: "Apakah bisa memakai bahasa Inggris juga?",
        answer:
          "Bisa. Struktur bilingual membutuhkan penambahan halaman dan pengelolaan konten. Kami akan memperhitungkannya sejak tahap penawaran agar tidak menjadi pekerjaan tambahan mendadak.",
      },
      {
        index: "03",
        question: "Siapa yang menulis kontennya?",
        answer:
          "Kami membantu menyusun kerangka dan menyunting copy yang kamu berikan. Untuk penulisan mendalam dari nol, kami bisa menyiapkan sesi wawancara dan penulisan terpisah.",
      },
    ],
    ctaTitle: "Bangun profil yang bekerja untuk tim sales.",
    ctaCopy:
      "Kirimkan daftar layanan dan proyek terbaik kamu. Kami bantu menyusunnya menjadi halaman yang meyakinkan.",
  },
  "sistem-informasi-custom": {
    slug: "sistem-informasi-custom",
    index: "03",
    label: "Sistem Informasi",
    metaTitle: "Jasa Sistem Informasi Custom",
    metaDescription:
      "Sistem informasi custom untuk operasional bisnis: dashboard admin, inventory, POS, dan alur kerja yang mengikuti cara tim kamu bekerja. Dikerjakan Inside Code, Semarang.",
    kicker: "Untuk proses yang tidak lagi muat di spreadsheet.",
    title: [
      { text: "Sistem yang" },
      { text: "mengikuti" },
      { text: "cara kamu bekerja.", accent: true },
    ],
    intro:
      "Saat pesanan, stok, dan laporan mulai saling bertabrakan, spreadsheet berhenti menjadi solusi. Kami merancang sistem informasi yang mengikuti alur nyata tim kamu—bukan memaksa tim mengubah kebiasaan hanya karena perangkat lunaknya begitu.",
    audience: "Operasional bisnis, manufaktur, distribusi, jasa",
    problems: [
      {
        title: "Data tersebar di banyak file",
        copy: "Satu tim menyimpan stok di spreadsheet, tim lain mencatat pesanan di buku, dan laporan disusun ulang setiap minggu.",
      },
      {
        title: "Keputusan menunggu rekap manual",
        copy: "Pemilik usaha baru tahu kondisi stok atau penjualan setelah staf menyelesaikan rekap yang memakan waktu.",
      },
      {
        title: "Software siap pakai terasa memaksa",
        copy: "Fitur yang tidak dipakai menumpuk, sementara satu proses penting justru tidak terakomodasi.",
      },
    ],
    deliverables: [
      {
        title: "Workshop alur bisnis",
        copy: "Kami memetakan proses yang berjalan, titik macet, dan prioritas sebelum menulis satu baris kode.",
      },
      {
        title: "Dashboard admin dan peran pengguna",
        copy: "Hak akses yang jelas untuk pemilik, admin, dan staf lapangan agar data tidak bocor ke sembarang orang.",
      },
      {
        title: "REST API dan database PostgreSQL",
        copy: "Fondasi data yang rapi, dapat diaudit, dan siap dihubungkan ke layanan lain di kemudian hari.",
      },
      {
        title: "Pengujian dan pendampingan rilis",
        copy: "User acceptance testing bersama tim kamu, lalu pendampingan dua minggu setelah sistem digunakan.",
      },
    ],
    packageCode: "03",
    packageNote:
      "Untuk kebutuhan yang tidak lagi cukup ditangani template. Scope disusun setelah workshop, bukan sebelum.",
    faq: [
      {
        index: "01",
        question: "Apakah harus mengganti semua sistem yang ada?",
        answer:
          "Tidak. Kami bisa mulai dari satu modul yang paling menyakitkan, lalu menghubungkannya dengan data lama. Pendekatan bertahap biasanya lebih aman daripada mengganti semuanya sekaligus.",
      },
      {
        index: "02",
        question: "Bagaimana kalau kebutuhan berubah di tengah jalan?",
        answer:
          "Perubahan kecil yang masih dalam semangat scope awal bisa dibahas. Perubahan besar akan dicatat sebagai fase berikutnya agar anggaran dan tenggat tetap realistis.",
      },
      {
        index: "03",
        question: "Apakah sistem bisa diakses dari luar kantor?",
        answer:
          "Bisa, dengan autentikasi dan hak akses yang sesuai. Untuk data sensitif, kami membahas kebutuhan keamanan dan kebijakan akses sejak awal.",
      },
    ],
    ctaTitle: "Mulai dari satu proses yang paling macet.",
    ctaCopy:
      "Ceritakan alur kerja yang paling merepotkan. Kami akan membantu memetakan apakah masalahnya bisa diselesaikan dengan sistem yang lebih sederhana.",
  },
  "dashboard-iot": {
    slug: "dashboard-iot",
    index: "04",
    label: "Dashboard IoT",
    metaTitle: "Jasa Dashboard IoT & Monitoring",
    metaDescription:
      "Dashboard IoT untuk memantau sensor, suhu, kelembapan, dan kondisi lapangan secara real-time. Dari perangkat hingga grafik yang bisa dibaca tim operasional.",
    kicker: "Untuk kondisi lapangan yang tidak boleh dicek manual.",
    title: [
      { text: "Data lapangan," },
      { text: "terbaca" },
      { text: "dalam satu layar.", accent: true },
    ],
    intro:
      "Sensor yang baik tidak berguna bila datanya hanya tersimpan di perangkat. Kami menghubungkan pembacaan lapangan ke dashboard yang menampilkan kondisi terkini, riwayat, dan peringatan—sehingga tim kamu tahu kapan harus bertindak, bukan menebak.",
    audience: "Agritech, manufaktur, gudang, fasilitas operasional",
    problems: [
      {
        title: "Pengecekan masih manual",
        copy: "Staf harus mendatangi lokasi untuk membaca alat ukur, sementara perubahan kondisi bisa terjadi kapan saja.",
      },
      {
        title: "Data historis tidak tersimpan",
        copy: "Angka di layar perangkat hilang setelah sesi berakhir, sehingga pola dan anomali sulit dianalisis.",
      },
      {
        title: "Peringatan datang terlambat",
        copy: "Kerusakan baru diketahui setelah dampaknya terjadi, bukan ketika tanda awal muncul.",
      },
    ],
    deliverables: [
      {
        title: "Pemilihan sensor dan gateway",
        copy: "Komponen disesuaikan dengan lingkungan, jarak, dan kestabilan jaringan di lokasi.",
      },
      {
        title: "Dashboard real-time",
        copy: "Angka utama, grafik historis, dan status perangkat yang bisa dibaca tanpa pelatihan panjang.",
      },
      {
        title: "Ambang batas dan notifikasi",
        copy: "Peringatan otomatis melalui WhatsApp atau email ketika kondisi melewati batas yang kamu tentukan.",
      },
      {
        title: "Panduan perawatan perangkat",
        copy: "Dokumen ringkas untuk pemeriksaan rutin agar pembacaan sensor tetap akurat.",
      },
    ],
    packageCode: "03",
    packageNote:
      "Digabungkan dengan sistem informasi bila data sensor perlu terhubung ke pencatatan operasional.",
    faq: [
      {
        index: "01",
        question: "Apakah harus membeli perangkat dari kamu?",
        answer:
          "Tidak wajib. Kami bisa bekerja dengan perangkat yang sudah ada bila protokolnya memungkinkan. Bila belum ada, kami membantu memilih komponen yang sesuai kebutuhan dan anggaran.",
      },
      {
        index: "02",
        question: "Bagaimana jika jaringan di lokasi terputus?",
        answer:
          "Gateway dapat menyimpan data sementara dan mengirimkannya kembali saat koneksi pulih. Untuk lokasi terpencil, kami mempertimbangkan modul seluler atau LoRa.",
      },
      {
        index: "03",
        question: "Apakah dashboard bisa diakses lewat ponsel?",
        answer:
          "Bisa. Tampilan dashboard dirancang responsif, dengan ringkasan angka dan peringatan yang tetap terbaca di layar kecil.",
      },
    ],
    ctaTitle: "Buat kondisi lapangan bisa dipantau tanpa menebak.",
    ctaCopy:
      "Ceritakan apa yang ingin kamu pantau dan seberapa sering. Kami akan membantu menilai apakah solusi IoT masuk akal untuk kebutuhan tersebut.",
  },
};

export const SEGMENT_SLUGS = Object.keys(SEGMENTS);

export function getSegment(slug: string): SegmentConfig {
  const segment = SEGMENTS[slug];
  if (!segment) {
    throw new Error(`Unknown segment: ${slug}`);
  }
  return segment;
}
