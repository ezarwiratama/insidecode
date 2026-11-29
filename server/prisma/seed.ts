import { PrismaClient, ProjectCategory } from "@prisma/client";

const prisma = new PrismaClient();

const projects = [
  {
    title: "Rasa Bumi — Katalog Kuliner & Checkout WhatsApp",
    slug: "rasa-bumi-katalog-kuliner",
    category: ProjectCategory.UMKM_WEB,
    clientType: "UMKM Kuliner · Semarang",
    summary:
      "Katalog digital untuk katering rumahan dengan alur pesan yang langsung masuk ke WhatsApp.",
    problem:
      "Pesanan masuk berserakan di DM dan brosur PDF. Admin sering kehilangan detail pesanan saat jam sibuk.",
    solution:
      "Katalog responsif dengan kategori menu, paket katering, dan checkout WhatsApp yang otomatis merangkum pesanan.",
    result:
      "Alur pesan kini terpusat: pembeli memilih menu di katalog, lalu detail pesanan tersusun otomatis di WhatsApp. Admin tidak lagi menyalin pesanan dari DM satu per satu.",
    techStack: ["Next.js", "Tailwind CSS", "WhatsApp Checkout", "SEO Lokal"],
    liveDemoUrl: "https://demo.insidecode.id/rasa-bumi",
    featured: true,
    displayOrder: 1,
  },
  {
    title: "Baja Karya Nusantara — Corporate Profile & Tender Desk",
    slug: "baja-karya-corporate-tender",
    category: ProjectCategory.CUSTOM_SYSTEM,
    clientType: "Kontraktor & Agribisnis · Jepara",
    summary:
      "Profil korporat dan portal tender untuk kontraktor agribisnis dengan alur pengajuan yang rapi.",
    problem:
      "Portofolio proyek tersebar di PDF dan sulit diperbarui. Calon klien harus menghubungi admin hanya untuk melihat dokumen tender.",
    solution:
      "Website korporat dengan arsip proyek terstruktur, halaman layanan, serta tender desk berlogin untuk mengelola dokumen dan status pengajuan.",
    result:
      "Dokumen tender dan arsip proyek kini berada di satu portal. Calon klien dapat menilai lingkup pekerjaan sebelum menghubungi admin, sementara tim internal memperbarui status pengajuan dari satu tempat.",
    techStack: ["Next.js", "Prisma", "PostgreSQL", "Role-based Access"],
    liveDemoUrl: "https://demo.insidecode.id/baja-karya",
    featured: true,
    displayOrder: 2,
  },
  {
    title: "AeroTani — Smart Environment Monitoring Dashboard",
    slug: "aerotani-smart-environment",
    category: ProjectCategory.IOT_DASHBOARD,
    clientType: "Agritech & Smart Farming · Ungaran",
    summary:
      "Dashboard real-time untuk membaca suhu, kelembapan, dan kualitas udara di rumah kaca.",
    problem:
      "Data sensor tersimpan di perangkat lokal dan baru dicek manual. Penyimpangan kondisi sering terlambat diketahui.",
    solution:
      "Gateway ESP32 mengirim data tiap lima detik ke dashboard real-time dengan grafik historis, ambang batas, dan notifikasi WhatsApp.",
    result:
      "Kondisi rumah kaca terbaca dari satu dashboard. Riwayat kelembapan tersimpan, dan ambang batas memicu notifikasi sebelum penyimpangan berlangsung lama.",
    techStack: ["ESP32", "MQTT", "Next.js", "Realtime API"],
    liveDemoUrl: "https://demo.insidecode.id/aerotani",
    featured: true,
    displayOrder: 3,
  },
];

const services = [
  {
    code: "01",
    name: "Starter UMKM",
    tagline:
      "Rumah digital pertama untuk bisnis kamu—rapi, cepat, dan tidak terasa seperti template.",
    targetMarket: "UMKM, F&B, jasa lokal, personal brand",
    startingPrice: "Rp 2.500.000",
    deliveryTime: "5–7 hari kerja",
    features: [
      "Landing page satu halaman yang responsif",
      "Copywriting dan struktur konten",
      "SEO on-page dasar + Google Business",
      "Tombol WhatsApp dan form kontak",
      "Setup domain dan hosting 1 tahun",
      "Dua kali revisi terarah",
    ],
    isHighlighted: false,
    displayOrder: 1,
  },
  {
    code: "02",
    name: "Business Growth",
    tagline:
      "Katalog, profil perusahaan, dan alur inquiry yang benar-benar bekerja untuk tim sales kamu.",
    targetMarket: "Perusahaan, agribisnis, kontraktor, klinik",
    startingPrice: "Rp 6.500.000",
    deliveryTime: "10–14 hari kerja",
    features: [
      "Hingga enam halaman editorial",
      "Katalog produk atau arsip proyek",
      "CMS ringan untuk update konten",
      "Integrasi WhatsApp dan email",
      "Analytics serta SEO lokal",
      "Garansi maintenance 30 hari",
    ],
    isHighlighted: true,
    displayOrder: 2,
  },
  {
    code: "03",
    name: "Custom System / IoT",
    tagline:
      "Sistem yang mengikuti alur kerja kamu, bukan sebaliknya. Dari kasir hingga sensor lapangan.",
    targetMarket: "Operasional bisnis, manufaktur, agritech",
    startingPrice: "Mulai Rp 15.000.000",
    deliveryTime: "3–6 minggu, bertahap",
    features: [
      "Workshop alur bisnis dan scope",
      "Dashboard admin, POS, atau inventory",
      "REST API dan database PostgreSQL",
      "Integrasi sensor dan dashboard IoT",
      "User acceptance testing",
      "Pendampingan rilis dua minggu",
    ],
    isHighlighted: false,
    displayOrder: 3,
  },
];

const faqs = [
  {
    category: "Umum",
    question: "Apa yang perlu saya siapkan sebelum memulai proyek?",
    answer:
      "Cukup penjelasan singkat tentang usaha, tujuan website atau sistem, dan siapa yang akan menggunakannya. Logo dan foto membantu, tetapi tidak harus lengkap di awal. Kami akan menyusun daftar bahan yang benar-benar dibutuhkan setelah ruang lingkup disepakati.",
    displayOrder: 1,
  },
  {
    category: "Umum",
    question: "Apakah bisa bekerja sama dari luar Semarang?",
    answer:
      "Bisa. Koordinasi berjalan lewat WhatsApp, email, dan panggilan video. Untuk proyek yang membutuhkan workshop alur bisnis, kami mengatur sesi daring atau pertemuan terencana di Semarang dan sekitarnya.",
    displayOrder: 2,
  },
  {
    category: "Umum",
    question: "Siapa yang akan mengerjakan proyek saya?",
    answer:
      "Tim kecil Inside Code. Orang yang membalas pesan Anda di awal juga terlibat langsung dalam perancangan dan pemeriksaan hasil. Kami sengaja membatasi jumlah proyek agar konteks tidak hilang di tengah jalan.",
    displayOrder: 3,
  },
  {
    category: "Harga & Pembayaran",
    question: "Bagaimana skema pembayarannya?",
    answer:
      "DP 50% setelah ruang lingkup dan estimasi disepakati, lalu pelunasan 50% sebelum serah terima penuh. Proyek sistem yang berjalan beberapa minggu dapat dibagi ke beberapa tahap pembayaran sesuai kesepakatan tertulis.",
    displayOrder: 1,
  },
  {
    category: "Harga & Pembayaran",
    question: "Apakah harga di halaman paket sudah final?",
    answer:
      "Belum. Angka tersebut adalah titik awal. Harga final menyesuaikan jumlah halaman, kompleksitas fitur, integrasi, dan kesiapan konten. Semua penyesuaian ditulis di penawaran sebelum pekerjaan dimulai.",
    displayOrder: 2,
  },
  {
    category: "Harga & Pembayaran",
    question: "Apakah ada biaya bulanan?",
    answer:
      "Tidak harus. Website statis bisa berjalan dengan biaya hosting yang rendah. Biaya bulanan baru muncul bila Anda memilih pendampingan, pemeliharaan, atau layanan pihak ketiga seperti email bisnis dan database terkelola.",
    displayOrder: 3,
  },
  {
    category: "Teknis",
    question: "Apakah source code menjadi milik saya?",
    answer:
      "Ya, setelah pelunasan. Kami menyerahkan akses repositori, aset desain, dan kredensial domain serta hosting. Anda bebas melanjutkan pengembangan dengan tim lain.",
    displayOrder: 1,
  },
  {
    category: "Teknis",
    question: "Apakah website bisa saya update sendiri?",
    answer:
      "Bisa. Pada paket yang membutuhkan pembaruan rutin, kami menyiapkan CMS ringan agar Anda dapat mengubah teks, gambar, dan daftar produk tanpa menyentuh kode. Sesi serah terima disertakan.",
    displayOrder: 2,
  },
  {
    category: "Teknis",
    question: "Bagaimana dengan kecepatan dan SEO?",
    answer:
      "Setiap halaman dibangun dengan struktur semantik, metadata yang benar, dan gambar teroptimasi. SEO teknis adalah fondasi; hasil jangka panjang tetap bergantung pada kualitas konten dan konsistensinya.",
    displayOrder: 3,
  },
  {
    category: "IoT",
    question: "Apakah saya harus membeli perangkat keras sendiri?",
    answer:
      "Kami bisa membantu memilih dan mengadakan komponen yang sesuai, atau menyesuaikan firmware dengan perangkat yang sudah Anda miliki. Keputusan diambil setelah melihat lokasi dan kebutuhan pemantauan.",
    displayOrder: 1,
  },
  {
    category: "IoT",
    question: "Bagaimana jika internet di lokasi tidak stabil?",
    answer:
      "Gateway dapat dirancang untuk menyimpan data sementara saat koneksi terputus, lalu mengirimkannya kembali ketika jaringan pulih. Untuk lokasi terpencil, kami mempertimbangkan modul seluler atau LoRa.",
    displayOrder: 2,
  },
  {
    category: "IoT",
    question: "Berapa lama data sensor disimpan?",
    answer:
      "Durasi ditentukan bersama. Data mentah beresolusi tinggi biasanya disimpan beberapa bulan, sementara ringkasan per jam atau per hari dapat disimpan lebih lama agar biaya penyimpanan tetap wajar.",
    displayOrder: 3,
  },
];

async function main() {
  console.log("Clearing existing seed records...");
  await prisma.inquiry.deleteMany();
  await prisma.faq.deleteMany();
  await prisma.project.deleteMany();
  await prisma.servicePackage.deleteMany();

  console.log("Seeding showcase projects...");
  for (const project of projects) {
    await prisma.project.create({ data: project });
  }

  console.log("Seeding service packages...");
  for (const service of services) {
    await prisma.servicePackage.create({ data: service });
  }

  console.log("Seeding FAQs...");
  await prisma.faq.createMany({ data: faqs });

  console.log(
    `Seed complete: ${projects.length} projects, ${services.length} service packages, ${faqs.length} FAQs.`,
  );
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
