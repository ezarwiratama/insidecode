import type { FaqEntry } from "./faq-data";

export interface ServiceLine {
  text: string;
  accent?: boolean;
}

export interface ServiceType {
  id: string;
  label: string;
  copy: string;
  points: string[];
}

export interface ServiceDeliverable {
  title: string;
  copy: string;
}

export interface ServiceConfig {
  slug: "website" | "sistem-dashboard" | "iot";
  index: string;
  label: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: ServiceLine[];
  intro: string;
  audience: string;
  types?: ServiceType[];
  problems: { title: string; copy: string }[];
  deliverables: ServiceDeliverable[];
  packageCode: string;
  packageNote: string;
  faq: FaqEntry[];
  ctaTitle: string;
  ctaCopy: string;
}

/**
 * Single source of truth for the three service lines, their landing pages,
 * the homepage service rows, and the footer/nav labels.
 */
export const SERVICES: Record<ServiceConfig["slug"], ServiceConfig> = {
  website: {
    slug: "website",
    index: "01",
    label: "Website & SEO",
    tagline: "Website yang muncul saat orang mencari usahamu.",
    metaTitle: "Jasa Website & SEO",
    metaDescription:
      "Website UMKM, company profile, dan portofolio yang mudah ditemukan di Google: struktur rapi, tombol WhatsApp, dan deploy ke domain. Dikerjakan Inside Code di Semarang.",
    kicker: "Untuk usaha yang ingin ditemukan, bukan hanya terlihat.",
    title: [
      { text: "Website yang" },
      { text: "bekerja saat" },
      { text: "orang mencari.", accent: true },
    ],
    intro:
      "Website bukan sekadar kartu nama digital. Ia harus menjelaskan usaha kamu dalam hitungan detik, memudahkan calon pembeli menghubungi, dan memberi fondasi teknis yang benar agar Google memahami halamanmu. Kami menyusun ketiganya tanpa janji peringkat yang tidak bisa dibuktikan.",
    audience: "UMKM, company profile, portofolio profesional",
    types: [
      {
        id: "umkm",
        label: "UMKM",
        copy: "Katalog ringkas, informasi usaha, dan alur pesan WhatsApp untuk pembeli lokal.",
        points: [
          "Halaman produk atau layanan yang mudah dipindai",
          "Tombol WhatsApp dengan ringkasan pesanan",
          "Struktur SEO lokal dan Google Business",
        ],
      },
      {
        id: "company-profile",
        label: "Company Profile",
        copy: "Profil perusahaan, halaman layanan, dan arsip proyek untuk membangun kepercayaan.",
        points: [
          "Arsitektur halaman yang saling terhubung",
          "Arsip proyek atau studi kasus",
          "Formulir inquiry yang terarah",
        ],
      },
      {
        id: "portofolio",
        label: "Website Portofolio",
        copy: "Etalase karya untuk freelancer, studio, dan profesional kreatif.",
        points: [
          "Galeri karya dengan konteks singkat",
          "Halaman tentang dan kontak yang jelas",
          "Struktur ringan dan cepat dibuka",
        ],
      },
    ],
    problems: [
      {
        title: "Informasi tersebar di media sosial",
        copy: "Harga, jam buka, dan layanan tercampur di unggahan lama. Calon pembeli menyerah sebelum sempat bertanya.",
      },
      {
        title: "Sulit ditemukan di Google",
        copy: "Nama usaha belum punya halaman yang bisa diindeks, sehingga pencarian lokal selalu berakhir di kompetitor.",
      },
      {
        title: "Pesan masuk tanpa konteks",
        copy: "Chat hanya berisi salam. Kamu harus bertanya ulang kebutuhan, produk, dan anggaran satu per satu.",
      },
    ],
    deliverables: [
      {
        title: "Desain responsif",
        copy: "Tampilan yang tetap rapi dan mudah dibaca di ponsel, tablet, dan desktop.",
      },
      {
        title: "SEO dasar",
        copy: "Struktur judul, meta, kecepatan halaman, Google Business, dan konten lokal yang benar.",
      },
      {
        title: "Tombol WhatsApp",
        copy: "Pembeli bisa menghubungi kamu dengan pesan yang sudah berisi konteks.",
      },
      {
        title: "Deploy ke domain",
        copy: "Website dipasang dan dicek sampai aktif di domain kamu.",
      },
    ],
    packageCode: "01",
    packageNote:
      "Cocok untuk usaha yang ingin hadir online dengan fondasi teknis yang benar dan biaya terkendali.",
    faq: [
      {
        index: "01",
        question: "Apakah dijamin nomor 1 di Google?",
        answer:
          "Tidak ada yang bisa menjamin. Kami memastikan fondasi teknis dan kontennya benar. Peringkat butuh waktu.",
      },
      {
        index: "02",
        question: "Apakah bisa hanya satu halaman?",
        answer:
          "Bisa. Paket Starter UMKM dirancang untuk satu halaman yang padat dan terarah. Bila produk bertambah, halaman katalog bisa ditambahkan tanpa membangun ulang semuanya.",
      },
      {
        index: "03",
        question: "Saya belum punya foto produk yang bagus.",
        answer:
          "Kita bisa mulai dengan foto yang ada dan menyusun komposisi yang membuatnya tetap layak tampil. Bila memungkinkan, kami memberi arahan sederhana untuk sesi foto ulang setelah website rilis.",
      },
      {
        index: "04",
        question: "Apakah bisa langsung menerima pembayaran online?",
        answer:
          "Bisa, tetapi butuh integrasi payment gateway dan verifikasi usaha. Untuk tahap awal, checkout WhatsApp biasanya lebih cepat dan tetap efektif.",
      },
    ],
    ctaTitle: "Mulai dari halaman yang benar.",
    ctaCopy:
      "Ceritakan produk unggulan dan target pembeli kamu. Kami bantu menyusun halaman pertama yang layak dibagikan.",
  },

  "sistem-dashboard": {
    slug: "sistem-dashboard",
    index: "02",
    label: "Sistem & Dashboard",
    tagline: "Operasional usaha dalam satu layar.",
    metaTitle: "Jasa Sistem Informasi & Dashboard",
    metaDescription:
      "Sistem informasi custom untuk operasional bisnis: POS, inventaris, dashboard admin, dan laporan yang mengikuti cara tim kamu bekerja. Dikerjakan Inside Code, Semarang.",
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
        title: "POS",
        copy: "Transaksi penjualan, struk, dan rekap harian yang terhubung ke stok.",
      },
      {
        title: "Inventaris",
        copy: "Pencatatan stok masuk dan keluar dengan riwayat yang bisa ditelusuri.",
      },
      {
        title: "Dashboard admin",
        copy: "Ringkasan data dan aksi operasional harian dalam satu layar.",
      },
      {
        title: "Laporan",
        copy: "Laporan penjualan, stok, dan aktivitas yang siap dibaca tim.",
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
          "Perubahan kecil yang masih dalam semangat scope awal bisa dibahas. Perubahan besar dicatat sebagai fase berikutnya agar anggaran dan tenggat tetap realistis.",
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
      "Ceritakan alur kerja yang paling merepotkan. Kami bantu memetakan apakah masalahnya bisa diselesaikan dengan sistem yang lebih sederhana.",
  },

  iot: {
    slug: "iot",
    index: "03",
    label: "IoT Terintegrasi",
    tagline: "Dari sensor ke layar.",
    metaTitle: "Jasa IoT Terintegrasi & Monitoring",
    metaDescription:
      "Solusi IoT dari sensor dan ESP32 sampai dashboard web real-time: gateway MQTT, monitoring, dan otomasi untuk kebutuhan operasional.",
    kicker: "Untuk kondisi lapangan yang tidak boleh dicek manual.",
    title: [
      { text: "Dari sensor" },
      { text: "ke layar," },
      { text: "tanpa menebak.", accent: true },
    ],
    intro:
      "Sensor yang baik tidak berguna bila datanya hanya tersimpan di perangkat. Kami menghubungkan pembacaan lapangan ke dashboard yang menampilkan kondisi terkini, riwayat, dan peringatan—sehingga tim kamu tahu kapan harus bertindak.",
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
        title: "Sensor + mikrokontroler (ESP32)",
        copy: "Pemilihan komponen yang sesuai lingkungan, jarak, dan kestabilan jaringan di lokasi.",
      },
      {
        title: "Gateway / MQTT",
        copy: "Jalur komunikasi antara perangkat lapangan dan server, termasuk penyimpanan sementara saat koneksi terputus.",
      },
      {
        title: "Dashboard web real-time",
        copy: "Angka utama, grafik historis, dan status perangkat yang bisa dibaca tanpa pelatihan panjang.",
      },
      {
        title: "Monitoring dan otomasi",
        copy: "Ambang batas, notifikasi, dan aksi otomatis ketika kondisi melewati batas yang ditentukan.",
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
      "Ceritakan apa yang ingin kamu pantau dan seberapa sering. Kami bantu menilai apakah solusi IoT masuk akal untuk kebutuhan tersebut.",
  },
};

export const SERVICE_SLUGS = Object.keys(SERVICES) as ServiceConfig["slug"][];

export function getService(slug: string): ServiceConfig {
  const service = SERVICES[slug as ServiceConfig["slug"]];
  if (!service) {
    throw new Error(`Unknown service: ${slug}`);
  }
  return service;
}
