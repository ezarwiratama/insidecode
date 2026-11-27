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

async function main() {
  console.log("Clearing existing seed records...");
  await prisma.inquiry.deleteMany();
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

  console.log(
    `Seed complete: ${projects.length} projects, ${services.length} service packages.`,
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
