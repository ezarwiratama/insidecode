import type { Metadata } from "next";
import {
  LegalDocument,
  type LegalSection,
} from "@/components/pages/LegalDocument";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description:
    "Kerangka syarat dan ketentuan Inside Code: ruang lingkup, pembayaran DP 50%, batas revisi, hak milik, dan serah terima. Masih berupa draf yang perlu ditinjau.",
  alternates: { canonical: "/syarat-ketentuan" },
  openGraph: {
    title: "Syarat & Ketentuan — Inside Code",
    description:
      "Kerangka syarat kerja Inside Code, termasuk catatan TODO untuk pembayaran, revisi, dan kepemilikan.",
    url: `${SITE.url}/syarat-ketentuan`,
  },
};

function Todo({ children }: { children: React.ReactNode }) {
  return (
    <p className="border-l-2 border-royal pl-3 font-mono text-[11px] leading-[1.7] text-ink/55">
      <span className="font-medium text-royal">TODO — </span>
      {children}
    </p>
  );
}

const sections: LegalSection[] = [
  {
    id: "ruang-lingkup",
    index: "01",
    title: "Ruang lingkup dan kesepakatan",
    body: (
      <>
        <p>
          Setiap proyek dimulai setelah ruang lingkup, estimasi biaya, dan
          tenggat disepakati secara tertulis—lewat proposal, invoice, atau
          dokumen kerja sama. Pesan chat dapat menjadi konteks, tetapi bukan
          pengganti kesepakatan tertulis.
        </p>
        <p>
          Pekerjaan di luar ruang lingkup yang disepakati tidak otomatis
          termasuk. Penambahan akan diestimasi ulang dan memerlukan
          persetujuan sebelum dikerjakan.
        </p>
      </>
    ),
  },
  {
    id: "pembayaran",
    index: "02",
    title: "Pembayaran",
    body: (
      <>
        <p>
          Skema standar kami adalah DP 50% setelah ruang lingkup disepakati,
          dan pelunasan 50% sebelum serah terima penuh. Untuk proyek sistem
          yang berjalan beberapa minggu, pembayaran dapat dibagi ke beberapa
          tahap.
        </p>
        <Todo>
          Pastikan persentase DP, jadwal pembayaran per tahap, metode
          pembayaran, dan konsekuensi keterlambatan ditulis eksplisit di
          perjanjian final. Sertakan juga ketentuan pajak bila diperlukan.
        </Todo>
        <p>
          Pekerjaan tidak dimulai sebelum DP diterima. Bila pelunasan
          tertunda, serah terima akses dan peluncuran ke domain resmi juga
          ditunda sampai kewajiban pembayaran selesai.
        </p>
      </>
    ),
  },
  {
    id: "revisi",
    index: "03",
    title: "Revisi dan perubahan",
    body: (
      <>
        <p>
          Paket website mencakup dua kali revisi terarah pada tahap desain dan
          konten. Revisi di luar itu, atau perubahan arah yang dilakukan
          setelah tahap disetujui, dihitung sebagai pekerjaan tambahan.
        </p>
        <Todo>
          Tentukan batas waktu pengajuan revisi, cakupan yang dianggap
          “revisi kecil”, dan tarif untuk revisi tambahan. Hindari frasa
          “revisi tanpa batas” agar ekspektasi kedua pihak tetap realistis.
        </Todo>
        <p>
          Setiap catatan revisi sebaiknya dikirim dalam satu daftar tertulis
          agar mudah dilacak. Perubahan besar yang mengubah struktur atau
          tujuan proyek akan dibahas sebagai fase baru.
        </p>
      </>
    ),
  },
  {
    id: "kepemilikan",
    index: "04",
    title: "Hak milik dan serah terima",
    body: (
      <>
        <p>
          Setelah pelunasan, hak penggunaan atas desain, kode, dan aset
          digital yang dibuat khusus untuk proyek kamu dialihkan kepada kamu.
          Domain dan hosting didaftarkan atas nama kamu.
        </p>
        <Todo>
          Perjelas definisi “aset yang dibuat khusus” versus komponen
          open-source atau lisensi pihak ketiga. Cantumkan juga ketentuan
          penggunaan proyek kami sebagai portofolio, dengan opsi opt-out.
        </Todo>
        <p>
          Serah terima mencakup akses repositori, kredensial, dan panduan
          singkat. Kami menyarankan kamu segera mengganti kata sandi setelah
          akses diterima.
        </p>
      </>
    ),
  },
  {
    id: "pembatalan",
    index: "05",
    title: "Pembatalan",
    body: (
      <>
        <p>
          Proyek dapat dibatalkan secara tertulis oleh salah satu pihak. DP
          yang telah dibayarkan menutup pekerjaan yang sudah berjalan dan
          tidak otomatis dapat dikembalikan seluruhnya.
        </p>
        <p>
          Bila pembatalan terjadi sebelum pekerjaan dimulai, kami akan
          mengembalikan DP setelah dikurangi biaya administrasi yang wajar.
          Bila pekerjaan sudah berjalan, kami akan menyerahkan aset yang
          selesai pada tahap terakhir.
        </p>
      </>
    ),
  },
  {
    id: "garansi",
    index: "06",
    title: "Garansi dan pemeliharaan",
    body: (
      <>
        <p>
          Paket website mencakup garansi perbaikan bug selama 30 hari setelah
          peluncuran. Garansi tidak mencakup perubahan konten, penambahan
          fitur, atau kerusakan akibat perubahan yang dilakukan pihak lain.
        </p>
        <p>
          Setelah masa garansi, tersedia pendampingan bulanan bila kamu
          membutuhkannya. Biaya dan cakupan pendampingan disepakati terpisah.
        </p>
      </>
    ),
  },
  {
    id: "tanggung-jawab",
    index: "07",
    title: "Batasan tanggung jawab",
    body: (
      <>
        <p>
          Kami bertanggung jawab mengerjakan proyek sesuai ruang lingkup yang
          disepakati. Kami tidak menjamin hasil penjualan, peringkat mesin
          pencari, atau performa bisnis tertentu.
        </p>
        <p>
          Kami tidak bertanggung jawab atas gangguan yang disebabkan layanan
          pihak ketiga—penyedia hosting, payment gateway, operator jaringan,
          atau API eksternal—di luar kendali kami.
        </p>
      </>
    ),
  },
  {
    id: "hukum",
    index: "08",
    title: "Hukum yang berlaku",
    body: (
      <>
        <p>
          Perjanjian ini mengikuti hukum yang berlaku di Indonesia. Bila
          muncul perselisihan, kedua pihak sepakat menyelesaikannya secara
          musyawarah terlebih dahulu.
        </p>
        <Todo>
          Tentukan domisili hukum, mekanisme penyelesaian sengketa, dan
          apakah akan memakai arbitrase atau pengadilan. Bagian ini wajib
          ditinjau penasihat hukum sebelum dipublikasikan sebagai versi final.
        </Todo>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      index="07"
      label="Syarat & Ketentuan"
      title={[
        <span key="l-1">Aturan main</span>,
        <span key="l-2">yang ditulis</span>,
        <span key="l-3">
          <span className="font-serif font-normal italic text-lime">
            sebelum mulai.
          </span>
        </span>,
      ]}
      intro={
        <p>
          Kerangka syarat kerja Inside Code. Dokumen ini masih berupa draf;
          bagian bertanda TODO akan dilengkapi sebelum versi final
          dipublikasikan.
        </p>
      }
      updated="28 November 2026"
      sections={sections}
      todos={[
        "Persentase dan jadwal pembayaran (DP 50%, pelunasan, tahap sistem).",
        "Batas revisi, waktu pengajuan, dan tarif revisi tambahan.",
        "Definisi kepemilikan aset dan ketentuan penggunaan portofolio.",
        "Kebijakan pembatalan, pengembalian dana, dan biaya administrasi.",
        "Domisili hukum serta mekanisme penyelesaian sengketa.",
      ]}
    />
  );
}
