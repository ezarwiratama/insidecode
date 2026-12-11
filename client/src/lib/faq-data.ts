export interface FaqEntry {
  index: string;
  question: string;
  answer: string;
}

export interface FaqGroup {
  id: string;
  index: string;
  label: string;
  description: string;
  items: FaqEntry[];
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "umum",
    index: "01",
    label: "Umum",
    description:
      "Soal cara kerja, kepemilikan, dan hal-hal yang paling sering ditanyakan sebelum memulai.",
    items: [
      {
        index: "01",
        question: "Apa sebenarnya yang Inside Code kerjakan?",
        answer:
          "Kami membangun tiga hal: website untuk usaha kecil dan perusahaan, sistem informasi custom yang mengikuti alur kerja internal, serta dashboard IoT untuk membaca data sensor. Semuanya dikerjakan sendiri oleh tim kecil di Semarang—bukan dijual ulang dari template atau reseller.",
      },
      {
        index: "02",
        question: "Apakah saya harus sudah punya konten dan logo?",
        answer:
          "Belum tentu. Logo dan konten yang rapi mempercepat proses, tetapi kami juga membantu menyusun struktur halaman, menulis ulang copy dasar, dan memberi arahan visual. Yang penting adalah pemahaman tentang usaha kamu dan siapa yang akan membaca websitenya.",
      },
      {
        index: "03",
        question: "Berapa lama pengerjaan sebuah website?",
        answer:
          "Website UMKM biasanya selesai dalam 5–14 hari kerja, tergantung jumlah halaman dan kesiapan konten. Sistem custom dan dashboard IoT berjalan bertahap, umumnya 3–6 minggu, dengan progres yang bisa dipantau di setiap tahap.",
      },
      {
        index: "04",
        question: "Apakah bisa bekerja sama dari luar Semarang?",
        answer:
          "Bisa. Sebagian besar koordinasi berjalan lewat WhatsApp, email, dan panggilan video. Untuk proyek yang membutuhkan workshop alur bisnis, kami bisa mengatur sesi daring atau pertemuan terencana di Semarang dan sekitarnya.",
      },
      {
        index: "05",
        question: "Apakah ada contoh proyek nyata?",
        answer:
          "Halaman portofolio memuat proyek yang sedang kami bangun. Sebagian masih berstatus demo dan belum memiliki metrik publik. Kami sengaja tidak menampilkan logo klien atau angka yang belum bisa dibuktikan—lebih baik jujur di awal daripada mengecewakan di tengah jalan.",
      },
    ],
  },
  {
    id: "harga",
    index: "02",
    label: "Harga & Pembayaran",
    description:
      "Struktur biaya, skema pembayaran, dan apa yang terjadi bila ruang lingkup berubah.",
    items: [
      {
        index: "01",
        question: "Bagaimana skema pembayarannya?",
        answer:
          "DP 50% setelah ruang lingkup dan estimasi disepakati, lalu pelunasan 50% ketika proyek siap rilis dan sebelum serah terima penuh. Untuk proyek sistem yang berjalan beberapa minggu, pembayaran dapat dibagi ke beberapa tahap sesuai kesepakatan tertulis.",
      },
      {
        index: "02",
        question: "Apakah harga di halaman paket sudah final?",
        answer:
          "Angka pada paket adalah titik awal. Harga final menyesuaikan jumlah halaman, kompleksitas fitur, integrasi pihak ketiga, dan kebutuhan konten. Semua penyesuaian ditulis di proposal sebelum pekerjaan dimulai, sehingga tidak ada biaya kejutan di tengah proyek.",
      },
      {
        index: "03",
        question: "Apa saja yang termasuk domain dan hosting?",
        // TODO: confirm who pays the domain fee after the first year.
        answer:
          "Kami membantu deploy website sampai aktif di domain kamu dan memastikan pengaturan teknisnya benar. Biaya domain dan hosting mengikuti kesepakatan paket; detailnya ditulis di penawaran sebelum pekerjaan dimulai.",
      },
      {
        index: "04",
        question: "Apakah ada biaya bulanan?",
        answer:
          "Tidak harus. Website statis dapat berjalan dengan biaya hosting yang rendah. Biaya bulanan baru muncul bila kamu memilih pendampingan, pemeliharaan, atau layanan pihak ketiga seperti email bisnis, database terkelola, dan langganan API.",
      },
      {
        index: "05",
        question: "Bisakah berhenti di tengah proyek?",
        answer:
          "Bisa, dengan konsekuensi yang diatur di perjanjian. DP yang sudah dibayarkan menutup pekerjaan yang telah berjalan, dan kami akan menyerahkan aset yang sudah selesai pada tahap tersebut. Detailnya akan kami tulis jelas di dokumen kerja sama.",
      },
    ],
  },
  {
    id: "teknis",
    index: "03",
    label: "Teknis",
    description:
      "Teknologi, performa, keamanan, dan hal-hal yang biasanya ditanyakan tim internal kamu.",
    items: [
      {
        index: "01",
        question: "Teknologi apa yang digunakan?",
        answer:
          "Untuk website dan aplikasi web, kami umumnya memakai Next.js, React, Tailwind CSS, PostgreSQL, dan Prisma. Untuk IoT, kami memakai mikrokontroler seperti ESP32, protokol MQTT, serta dashboard real-time. Pilihan akhir selalu disesuaikan dengan kebutuhan, bukan tren semata.",
      },
      {
        index: "02",
        question: "Apakah website bisa saya update sendiri?",
        answer:
          "Bisa. Pada paket yang membutuhkan pembaruan rutin, kami menyiapkan CMS ringan agar kamu dapat mengubah teks, gambar, dan daftar produk tanpa menyentuh kode. Kami juga menyertakan panduan singkat dan sesi serah terima.",
      },
      {
        index: "03",
        question: "Bagaimana dengan kecepatan dan SEO?",
        answer:
          "Setiap halaman dibangun dengan struktur semantik, metadata yang benar, dan gambar teroptimasi. SEO teknis adalah fondasi; hasil jangka panjang tetap bergantung pada kualitas konten dan konsistensi kamu dalam merawatnya.",
      },
      {
        index: "04",
        question: "Apakah dijamin nomor 1 di Google?",
        answer:
          "Tidak ada yang bisa menjamin. Kami memastikan fondasi teknis dan kontennya benar. Peringkat butuh waktu.",
      },
      {
        index: "05",
        question: "Apakah source code menjadi milik saya?",
        answer:
          "Kamu. Full source code diserahkan saat serah terima.",
      },
      {
        index: "06",
        question: "Bagaimana dengan perawatan setelah launching?",
        // TODO: confirm pricing for the maintenance package.
        answer:
          "30 hari pendampingan setelah launching untuk error atau bug. Setelah itu tersedia paket perawatan.",
      },
      {
        index: "07",
        question: "Bagaimana data sensor IoT dikirim dan disimpan?",
        answer:
          "Sensor membaca kondisi lapangan, lalu gateway mengirim data ke server melalui MQTT atau HTTP. Data disimpan di database time-series sederhana, ditampilkan di dashboard, dan dapat memicu notifikasi ketika melewati ambang batas yang kamu tentukan.",
      },
    ],
  },
  {
    id: "iot",
    index: "04",
    label: "IoT",
    description:
      "Pertanyaan khusus seputar perangkat, jaringan, dan perawatan dashboard monitoring.",
    items: [
      {
        index: "01",
        question: "Apakah saya harus membeli perangkat keras sendiri?",
        answer:
          "Kami bisa membantu memilih dan mengadakan komponen yang sesuai—sensor, mikrokontroler, catu daya, dan enclosure. Bila kamu sudah memiliki perangkat, kami akan menyesuaikan firmware dan protokol komunikasinya.",
      },
      {
        index: "02",
        question: "Bagaimana jika internet di lokasi tidak stabil?",
        answer:
          "Gateway dapat dirancang untuk menyimpan data sementara saat koneksi terputus, lalu mengirimkannya kembali ketika jaringan pulih. Untuk lokasi tanpa internet kabel, kami mempertimbangkan modul seluler atau LoRa sesuai jarak dan biaya operasional.",
      },
      {
        index: "03",
        question: "Apakah dashboard bisa diakses dari ponsel?",
        answer:
          "Bisa. Dashboard dibuat responsif sehingga angka utama, grafik, dan peringatan tetap terbaca di layar kecil. Untuk kebutuhan operasional lapangan, kami juga bisa menyiapkan tampilan ringkas khusus ponsel.",
      },
      {
        index: "04",
        question: "Berapa lama data historis disimpan?",
        answer:
          "Durasi penyimpanan ditentukan bersama. Data mentah beresolusi tinggi biasanya disimpan beberapa bulan, sementara ringkasan per jam atau per hari dapat disimpan lebih lama. Ini menjaga biaya penyimpanan tetap masuk akal.",
      },
      {
        index: "05",
        question: "Apakah perangkat butuh perawatan rutin?",
        answer:
          "Sensor dan catu daya perlu diperiksa berkala, terutama di lingkungan berdebu atau lembap. Kami menyarankan jadwal pemeriksaan sederhana dan menyediakan panduan perawatan agar perangkat tetap terbaca stabil.",
      },
    ],
  },
];

export const ALL_FAQ_ITEMS = FAQ_GROUPS.flatMap((group) => group.items);
