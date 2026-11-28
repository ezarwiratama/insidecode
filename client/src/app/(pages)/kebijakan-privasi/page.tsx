import type { Metadata } from "next";
import {
  LegalDocument,
  type LegalSection,
} from "@/components/pages/LegalDocument";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kerangka kebijakan privasi Inside Code: data inquiry yang dikumpulkan, tujuannya, penyimpanan, dan hak Anda. Masih berupa draf yang perlu ditinjau.",
  alternates: { canonical: "/kebijakan-privasi" },
  openGraph: {
    title: "Kebijakan Privasi — Inside Code",
    description:
      "Bagaimana data inquiry ditangani, disimpan, dan digunakan oleh Inside Code.",
    url: `${SITE.url}/kebijakan-privasi`,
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
    id: "data",
    index: "01",
    title: "Data yang kami kumpulkan",
    body: (
      <>
        <p>
          Saat Anda mengisi formulir inquiry, kami menerima nama, nama usaha,
          nomor WhatsApp, layanan yang diminati, rentang anggaran, dan isi
          brief proyek. Kami tidak meminta data yang tidak relevan dengan
          tujuan tersebut.
        </p>
        <p>
          Untuk keperluan teknis, penyedia hosting dan database dapat mencatat
          informasi dasar seperti alamat IP, waktu akses, dan jenis perangkat.
          Catatan ini digunakan untuk menjaga layanan tetap berjalan dan aman.
        </p>
        <Todo>
          Pastikan daftar data yang dikumpulkan sesuai dengan formulir dan
          sistem analitik yang benar-benar dipasang. Bila nanti ada cookie
          analitik atau iklan, tambahkan bagian persetujuan terpisah.
        </Todo>
      </>
    ),
  },
  {
    id: "tujuan",
    index: "02",
    title: "Tujuan penggunaan",
    body: (
      <>
        <p>
          Data inquiry digunakan untuk membalas pesan Anda, memahami
          kebutuhan proyek, dan menyiapkan penawaran. Kami tidak menjual data
          Anda kepada pihak ketiga.
        </p>
        <p>
          Bila Anda menjadi klien, data kontak dapat digunakan untuk
          komunikasi terkait proyek, penagihan, dan dukungan setelah
          peluncuran.
        </p>
      </>
    ),
  },
  {
    id: "penyimpanan",
    index: "03",
    title: "Penyimpanan dan retensi",
    body: (
      <>
        <p>
          Data inquiry disimpan di database terkelola yang hanya dapat diakses
          oleh tim Inside Code. Akses dibatasi dan kredensial disimpan sebagai
          rahasia lingkungan, bukan di dalam kode.
        </p>
        <Todo>
          Tentukan masa retensi yang konkret—misalnya 12 bulan untuk inquiry
          yang tidak berlanjut dan 5 tahun untuk data transaksi—serta prosedur
          penghapusan otomatis. Sesuaikan dengan kewajiban hukum yang berlaku.
        </Todo>
      </>
    ),
  },
  {
    id: "pihak-ketiga",
    index: "04",
    title: "Pihak ketiga",
    body: (
      <>
        <p>
          Kami menggunakan layanan infrastruktur seperti Vercel untuk hosting
          dan Supabase untuk database. Data dapat diproses oleh penyedia
          tersebut sebatas kebutuhan operasional layanan.
        </p>
        <p>
          Bila proyek membutuhkan integrasi tambahan—payment gateway, layanan
          email, atau API pihak ketiga—kami akan menjelaskan data apa yang
          dibagikan sebelum integrasi diaktifkan.
        </p>
        <Todo>
          Cantumkan daftar sub-prosesor beserta lokasi pemrosesan dan tautan
          kebijakan privasi mereka. Tinjau apakah ada transfer data ke luar
          Indonesia dan bagaimana dasar hukumnya.
        </Todo>
      </>
    ),
  },
  {
    id: "hak",
    index: "05",
    title: "Hak Anda",
    body: (
      <>
        <p>
          Anda berhak meminta salinan data inquiry yang kami simpan,
          meminta perbaikan bila ada yang tidak akurat, atau meminta
          penghapusan selama tidak ada kewajiban hukum yang mengharuskan kami
          menyimpannya.
        </p>
        <p>
          Kirim permintaan ke{" "}
          <span className="text-ink">hello@insidecode.id</span> dengan subjek
          “Permintaan Data”. Kami akan merespons dalam waktu yang wajar.
        </p>
      </>
    ),
  },
  {
    id: "keamanan",
    index: "06",
    title: "Keamanan",
    body: (
      <>
        <p>
          Kami memakai koneksi terenkripsi, pembatasan akses, dan pencatatan
          kesalahan untuk menjaga data tetap aman. Meskipun demikian, tidak
          ada sistem yang sepenuhnya bebas risiko.
        </p>
        <p>
          Bila terjadi insiden yang berpotensi memengaruhi data Anda, kami
          akan memberi tahu pihak yang terdampak dan mengambil langkah
          perbaikan.
        </p>
        <Todo>
          Tetapkan prosedur respons insiden, siapa yang berwenang
          menghubungi pihak terdampak, dan tenggat pemberitahuan sesuai
          regulasi yang berlaku.
        </Todo>
      </>
    ),
  },
  {
    id: "perubahan",
    index: "07",
    title: "Perubahan kebijakan",
    body: (
      <>
        <p>
          Kebijakan ini dapat diperbarui seiring perubahan layanan atau
          regulasi. Versi terbaru akan dipublikasikan di halaman ini dengan
          tanggal pembaruan yang jelas.
        </p>
        <Todo>
          Tetapkan bagaimana pengguna akan diberi tahu bila ada perubahan
          material—misalnya lewat email bagi klien aktif atau pemberitahuan
          di halaman ini.
        </Todo>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      index="08"
      label="Kebijakan Privasi"
      title={[
        <span key="p-1">Data Anda</span>,
        <span key="p-2">bukan komoditas</span>,
        <span key="p-3">
          <span className="font-serif font-normal italic text-lime">
            kami.
          </span>
        </span>,
      ]}
      intro={
        <p>
          Kerangka kebijakan privasi Inside Code. Dokumen ini masih berupa
          draf; bagian bertanda TODO akan dilengkapi sebelum versi final
          dipublikasikan.
        </p>
      }
      updated="28 November 2026"
      sections={sections}
      todos={[
        "Daftar lengkap data yang dikumpulkan dan dasar hukum pemrosesan.",
        "Masa retensi konkret serta prosedur penghapusan otomatis.",
        "Daftar sub-prosesor, lokasi pemrosesan, dan transfer data lintas negara.",
        "Mekanisme persetujuan bila analitik atau cookie ditambahkan.",
        "Prosedur respons insiden dan tenggat pemberitahuan.",
        "Kesesuaian akhir dengan UU PDP dan regulasi lain yang berlaku.",
      ]}
    />
  );
}
