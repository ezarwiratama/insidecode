export type QuizPackageCode = "01" | "02" | "03";

export interface QuizOptionConfig {
  id: string;
  label: string;
  description: string;
  weights: Partial<Record<QuizPackageCode, number>>;
}

export interface QuizQuestionConfig {
  id: string;
  prompt: string;
  helper: string;
  options: QuizOptionConfig[];
}

export interface QuizResultCopy {
  title: string;
  reason: string;
  nextStep: string;
}

export const QUIZ_QUESTIONS: QuizQuestionConfig[] = [
  {
    id: "kebutuhan",
    prompt: "Apa yang paling dekat dengan kebutuhan kamu?",
    helper: "Pilih satu yang paling menggambarkan tujuan utamanya.",
    options: [
      {
        id: "mulai-online",
        label: "Mulai terlihat online",
        description:
          "Landing page, katalog produk, atau profil singkat yang cepat jadi.",
        weights: { "01": 3, "02": 1 },
      },
      {
        id: "kredibilitas",
        label: "Membangun kredibilitas",
        description:
          "Profil perusahaan, arsip proyek, dan alur inquiry untuk calon klien.",
        weights: { "02": 3, "01": 1 },
      },
      {
        id: "sistem",
        label: "Mengelola operasional",
        description:
          "Sistem internal, dashboard data, atau pemantauan sensor lapangan.",
        weights: { "03": 3 },
      },
    ],
  },
  {
    id: "skala",
    prompt: "Seberapa besar operasional yang perlu ditangani?",
    helper: "Perkiraan kasar sudah cukup.",
    options: [
      {
        id: "satu-alur",
        label: "Satu orang, satu alur",
        description:
          "Pemilik usaha atau satu admin yang menangani semuanya.",
        weights: { "01": 3, "02": 1 },
      },
      {
        id: "tim-kecil",
        label: "Tim kecil, beberapa peran",
        description:
          "Ada pembagian tugas antara pemilik, admin, dan sales.",
        weights: { "02": 3, "03": 1 },
      },
      {
        id: "banyak-peran",
        label: "Banyak peran dan data",
        description:
          "Beberapa divisi, data sensitif, atau perangkat yang saling terhubung.",
        weights: { "03": 3 },
      },
    ],
  },
  {
    id: "fitur",
    prompt: "Fitur mana yang paling penting sekarang?",
    helper: "Fitur lain bisa menyusul setelah fondasi selesai.",
    options: [
      {
        id: "katalog-wa",
        label: "Katalog & checkout WhatsApp",
        description:
          "Pembeli melihat produk, lalu pesanan masuk ke WhatsApp dengan rapi.",
        weights: { "01": 3, "02": 1 },
      },
      {
        id: "cms-inquiry",
        label: "CMS & formulir inquiry",
        description:
          "Tim bisa memperbarui konten sendiri dan menangkap lead dari website.",
        weights: { "02": 3 },
      },
      {
        id: "dashboard-integrasi",
        label: "Dashboard & integrasi",
        description:
          "Login, hak akses, pembayaran, API, atau data sensor real-time.",
        weights: { "03": 3 },
      },
    ],
  },
  {
    id: "pengelola",
    prompt: "Siapa yang akan merawat website setelah jadi?",
    helper: "Menentukan seberapa banyak kontrol yang perlu disiapkan.",
    options: [
      {
        id: "pemilik",
        label: "Saya sendiri, sesekali",
        description: "Tidak masalah jika pembaruan dilakukan manual.",
        weights: { "01": 3, "02": 1 },
      },
      {
        id: "admin-marketing",
        label: "Admin atau tim marketing",
        description:
          "Butuh panel sederhana untuk mengubah konten dan melihat inquiry.",
        weights: { "02": 3 },
      },
      {
        id: "tim-teknis",
        label: "Tim teknis / operator",
        description:
          "Butuh peran, audit data, dan alur kerja yang lebih ketat.",
        weights: { "03": 3 },
      },
    ],
  },
  {
    id: "waktu",
    prompt: "Bagaimana target waktu pengerjaannya?",
    helper: "Tidak ada jawaban salah—ini soal prioritas.",
    options: [
      {
        id: "cepat",
        label: "Secepat mungkin",
        description:
          "Butuh kehadiran online sederhana dalam hitungan hari.",
        weights: { "01": 3 },
      },
      {
        id: "bertahap",
        label: "2–4 minggu, bertahap",
        description:
          "Masih ada waktu untuk merapikan konten dan menyusun alur.",
        weights: { "02": 3, "03": 1 },
      },
      {
        id: "matang",
        label: "Tidak terburu-buru",
        description:
          "Yang penting tepat, teruji, dan siap dipakai jangka panjang.",
        weights: { "03": 3, "02": 1 },
      },
    ],
  },
];

export const QUIZ_RESULT_COPY: Record<QuizPackageCode, QuizResultCopy> = {
  "01": {
    title: "Mulai ringkas, tumbuh terukur",
    reason:
      "Jawaban kamu mengarah pada kebutuhan untuk segera hadir online dengan alur yang sederhana. Paket Starter UMKM memberi fondasi yang cukup tanpa biaya berlebih.",
    nextStep:
      "Bawa hasil ini ke formulir brief. Kami akan membantu memastikan jumlah halaman dan fitur WhatsApp sudah sesuai.",
  },
  "02": {
    title: "Bangun kepercayaan, rapikan alur lead",
    reason:
      "Kamu membutuhkan lebih dari sekadar halaman profil: konten yang bisa dikelola, kredibilitas, dan jalur inquiry yang jelas. Business Growth dirancang untuk tahap ini.",
    nextStep:
      "Lanjutkan ke brief dengan paket ini terpilih. Kami akan memetakan halaman dan alur inquiry yang paling penting lebih dulu.",
  },
  "03": {
    title: "Bangun sistem yang mengikuti cara kerja kamu",
    reason:
      "Kebutuhan kamu menyentuh proses internal, data, atau perangkat yang saling terhubung. Paket Custom System / IoT memberi ruang untuk merancang modul dan integrasi secara khusus.",
    nextStep:
      "Bawa hasil ini ke brief. Sesi bedah kebutuhan akan menentukan modul, prioritas, dan tahapan pembangunan.",
  },
};

export interface QuizRecommendation {
  code: QuizPackageCode;
  scores: Record<QuizPackageCode, number>;
}

export function getQuizRecommendation(
  answers: Record<string, string>,
): QuizRecommendation {
  const scores: Record<QuizPackageCode, number> = {
    "01": 0,
    "02": 0,
    "03": 0,
  };

  for (const question of QUIZ_QUESTIONS) {
    const answerId = answers[question.id];
    if (!answerId) continue;

    const option = question.options.find(
      (candidate) => candidate.id === answerId,
    );
    if (!option) continue;

    for (const [code, weight] of Object.entries(option.weights)) {
      scores[code as QuizPackageCode] += weight ?? 0;
    }
  }

  // Prefer the balanced package on ties, then the simpler one.
  const code = (["02", "01", "03"] as QuizPackageCode[]).reduce(
    (best, candidate) =>
      scores[candidate] > scores[best] ? candidate : best,
    "02",
  );

  return { code, scores };
}
