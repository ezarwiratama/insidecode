/**
 * Single source of truth for the /kalkulator cost estimator.
 *
 * TODO(pricing): Replace every range below with the final 2026 rate card
 * once scope templates are confirmed. Keep the shape stable so the UI and
 * the generated brief stay in sync.
 * TODO(pricing): Decide whether hardware (sensors, gateways, enclosures) is
 * quoted as pass-through cost instead of being folded into these ranges.
 * TODO(pricing): Confirm whether domain, hosting, and tax are included in the
 * displayed estimate. Currently they are excluded and disclosed in the UI.
 */

export type EstimatorServiceId =
  | "website-umkm"
  | "company-profile"
  | "custom-web-app"
  | "iot-dashboard";

export interface PricingFeature {
  id: string;
  label: string;
  description: string;
  min: number;
  max: number;
}

export interface EstimatorService {
  id: EstimatorServiceId;
  label: string;
  blurb: string;
  packageCode: string;
  unitLabel: string;
  unitHelper: string;
  includedUnits: number;
  maxUnits: number;
  baseMin: number;
  baseMax: number;
  unitMin: number;
  unitMax: number;
  features: PricingFeature[];
}

export interface SpeedOption {
  id: "reguler" | "dipercepat" | "prioritas";
  label: string;
  note: string;
  multiplier: number;
}

export const ESTIMATOR_SERVICES: EstimatorService[] = [
  {
    id: "website-umkm",
    label: "Website UMKM",
    blurb:
      "Landing page atau katalog ringkas dengan alur pesan yang jelas.",
    packageCode: "01",
    unitLabel: "halaman",
    unitHelper: "Halaman tambahan di luar halaman utama.",
    includedUnits: 1,
    maxUnits: 8,
    baseMin: 2_500_000,
    baseMax: 4_000_000,
    unitMin: 400_000,
    unitMax: 700_000,
    features: [
      {
        id: "wa-checkout",
        label: "Checkout WhatsApp",
        description: "Pesanan otomatis dirangkum sebelum masuk WhatsApp.",
        min: 300_000,
        max: 600_000,
      },
      {
        id: "seo-lokal",
        label: "SEO lokal",
        description: "Struktur halaman dan data usaha untuk pencarian lokal.",
        min: 400_000,
        max: 800_000,
      },
      {
        id: "admin-panel",
        label: "Admin panel ringan",
        description: "Kelola produk dan konten tanpa menyentuh kode.",
        min: 1_500_000,
        max: 2_500_000,
      },
      {
        id: "copywriting",
        label: "Copywriting dasar",
        description: "Penyuntingan teks dan struktur pesan per halaman.",
        min: 500_000,
        max: 1_000_000,
      },
    ],
  },
  {
    id: "company-profile",
    label: "Company Profile",
    blurb:
      "Profil perusahaan, arsip proyek, dan alur inquiry untuk tim sales.",
    packageCode: "02",
    unitLabel: "halaman",
    unitHelper: "Halaman tambahan di luar empat halaman inti.",
    includedUnits: 4,
    maxUnits: 12,
    baseMin: 6_500_000,
    baseMax: 9_000_000,
    unitMin: 700_000,
    unitMax: 1_200_000,
    features: [
      {
        id: "cms",
        label: "CMS ringan",
        description: "Tim Anda dapat memperbarui proyek dan layanan sendiri.",
        min: 2_000_000,
        max: 3_500_000,
      },
      {
        id: "seo-lokal",
        label: "SEO lokal",
        description: "Metadata, struktur, dan halaman layasan yang terindeks.",
        min: 600_000,
        max: 1_200_000,
      },
      {
        id: "wa-inquiry",
        label: "Inquiry WhatsApp",
        description: "Formulir terarah yang merangkum kebutuhan calon klien.",
        min: 300_000,
        max: 600_000,
      },
      {
        id: "bilingual",
        label: "Bilingual ID / EN",
        description: "Struktur konten dua bahasa dengan pengelolaan terpisah.",
        min: 1_500_000,
        max: 2_500_000,
      },
      {
        id: "analytics",
        label: "Analytics",
        description: "Pelacakan kunjungan dan sumber inquiry.",
        min: 500_000,
        max: 900_000,
      },
    ],
  },
  {
    id: "custom-web-app",
    label: "Custom Web App",
    blurb:
      "Sistem internal, dashboard admin, POS, atau alur kerja khusus.",
    packageCode: "03",
    unitLabel: "modul",
    unitHelper: "Modul tambahan di luar dua modul inti.",
    includedUnits: 2,
    maxUnits: 10,
    baseMin: 15_000_000,
    baseMax: 25_000_000,
    unitMin: 3_000_000,
    unitMax: 6_000_000,
    features: [
      {
        id: "admin-panel",
        label: "Dashboard admin",
        description: "Ringkasan data, pencarian, dan aksi operasional harian.",
        min: 4_000_000,
        max: 7_000_000,
      },
      {
        id: "payment",
        label: "Payment gateway",
        description: "Integrasi pembayaran online dan rekonsiliasi dasar.",
        min: 3_000_000,
        max: 5_000_000,
      },
      {
        id: "inventory-pos",
        label: "Inventory / POS",
        description: "Stok, transaksi, dan laporan yang saling terhubung.",
        min: 5_000_000,
        max: 9_000_000,
      },
      {
        id: "api-integration",
        label: "Integrasi API",
        description: "Menghubungkan sistem dengan layanan pihak ketiga.",
        min: 2_000_000,
        max: 4_000_000,
      },
      {
        id: "role-access",
        label: "Hak akses per peran",
        description: "Pembatasan data untuk pemilik, admin, dan staf.",
        min: 2_000_000,
        max: 3_500_000,
      },
    ],
  },
  {
    id: "iot-dashboard",
    label: "IoT Dashboard",
    blurb:
      "Pemantauan sensor, grafik real-time, dan peringatan kondisi lapangan.",
    packageCode: "03",
    unitLabel: "jenis sensor",
    unitHelper: "Jenis sensor tambahan di luar satu sensor utama.",
    includedUnits: 1,
    maxUnits: 6,
    baseMin: 15_000_000,
    baseMax: 25_000_000,
    unitMin: 2_500_000,
    unitMax: 5_000_000,
    features: [
      {
        id: "realtime-dashboard",
        label: "Dashboard real-time",
        description: "Angka terkini dan grafik yang diperbarui otomatis.",
        min: 3_000_000,
        max: 6_000_000,
      },
      {
        id: "alerts",
        label: "Notifikasi ambang batas",
        description: "Peringatan WhatsApp atau email saat kondisi menyimpang.",
        min: 1_500_000,
        max: 3_000_000,
      },
      {
        id: "history",
        label: "Riwayat & ekspor data",
        description: "Penyimpanan historis dan unduhan untuk analisis.",
        min: 2_000_000,
        max: 4_000_000,
      },
      {
        id: "hardware",
        label: "Integrasi perangkat",
        description: "Konfigurasi gateway, firmware, dan koneksi sensor.",
        min: 4_000_000,
        max: 8_000_000,
      },
      {
        id: "mobile-view",
        label: "Tampilan ponsel",
        description: "Ringkasan lapangan yang nyaman dibaca di layar kecil.",
        min: 1_500_000,
        max: 2_500_000,
      },
    ],
  },
];

export const SPEED_OPTIONS: SpeedOption[] = [
  {
    id: "reguler",
    label: "Reguler",
    note: "Masuk antrean normal, fokus pada hasil.",
    multiplier: 1,
  },
  {
    id: "dipercepat",
    label: "Dipercepat",
    note: "Alokasi tim lebih padat untuk tenggat lebih pendek.",
    multiplier: 1.2,
  },
  {
    id: "prioritas",
    label: "Prioritas",
    note: "Pengerjaan didahulukan, koordinasi harian.",
    multiplier: 1.45,
  },
];

export const PRICE_DISCLAIMER =
  "Estimasi awal, harga final setelah bedah kebutuhan.";

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function roundTo(value: number, step = 100_000): number {
  return Math.round(value / step) * step;
}

export function calculateEstimate(input: {
  service: EstimatorService;
  units: number;
  featureIds: string[];
  speed: SpeedOption;
}): { min: number; max: number } {
  const { service, units, featureIds, speed } = input;
  const extraUnits = Math.max(0, units - service.includedUnits);
  const selected = service.features.filter((feature) =>
    featureIds.includes(feature.id),
  );

  const rawMin =
    service.baseMin +
    extraUnits * service.unitMin +
    selected.reduce((total, feature) => total + feature.min, 0);

  const rawMax =
    service.baseMax +
    extraUnits * service.unitMax +
    selected.reduce((total, feature) => total + feature.max, 0);

  return {
    min: roundTo(rawMin * speed.multiplier),
    max: roundTo(rawMax * speed.multiplier),
  };
}

export function toBudgetBucket(max: number): string {
  if (max < 3_000_000) return "Di bawah Rp 3 juta";
  if (max < 7_000_000) return "Rp 3–7 juta";
  if (max < 15_000_000) return "Rp 7–15 juta";
  if (max < 30_000_000) return "Rp 15–30 juta";
  return "Di atas Rp 30 juta";
}

export function buildEstimateBrief(input: {
  service: EstimatorService;
  units: number;
  featureIds: string[];
  speed: SpeedOption;
  estimate: { min: number; max: number };
}): string {
  const { service, units, featureIds, speed, estimate } = input;
  const selected = service.features.filter((feature) =>
    featureIds.includes(feature.id),
  );

  return [
    "Estimasi dari kalkulator biaya Inside Code:",
    `- Layanan: ${service.label}`,
    `- Jumlah ${service.unitLabel}: ${units}`,
    `- Fitur tambahan: ${
      selected.length > 0
        ? selected.map((feature) => feature.label).join(", ")
        : "Tidak ada"
    }`,
    `- Kecepatan pengerjaan: ${speed.label}`,
    `- Estimasi biaya: ${formatRupiah(estimate.min)} – ${formatRupiah(
      estimate.max,
    )}`,
    "",
    "Catatan: ini estimasi awal. Saya memahami harga final ditentukan setelah bedah kebutuhan.",
    "Mohon bantu konfirmasi ruang lingkup dan langkah berikutnya.",
  ].join("\n");
}
