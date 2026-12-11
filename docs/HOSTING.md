# Hosting & Domain Policy

Dokumen ini mencatat keputusan hosting yang belum final. Jangan menganggap
bagian bertanda TODO sebagai kebijakan resmi.

## Status saat ini

- Prototipe client berjalan di Vercel dengan URL `https://insidecode-pi.vercel.app`.
- API berjalan sebagai service Express terpisah (lihat `vercel.json`).
- Domain `insidecode.id` belum aktif; jangan memakai URL tersebut di metadata
  atau konten sampai domain benar-benar tersambung.

## TODO: Vercel Hobby bersifat non-komersial

Vercel Hobby plan hanya boleh dipakai untuk penggunaan non-komersial. Sebelum
mempublikasikan situs klien atau situs studio yang menghasilkan pendapatan,
tentukan salah satu kebijakan berikut:

1. Upgrade ke Vercel Pro dan tanggung biayanya sebagai biaya operasional studio.
2. Minta klien memiliki akun Vercel sendiri, lalu deploy proyek ke akun klien.
3. Pindahkan hosting ke penyedia lain yang sesuai dengan kebutuhan komersial.

Keputusan ini memengaruhi penawaran paket, biaya bulanan, dan siapa yang
memegang akses deployment. Tulis pilihan finalnya di sini sebelum launch.

## TODO: biaya domain dan hosting

- Tentukan siapa yang membayar domain tahun pertama dan perpanjangannya.
- Tentukan apakah hosting termasuk paket atau ditagih terpisah.
- Pastikan domain dan akun hosting didaftarkan atas nama klien agar kendali
  tetap di tangan pemilik usaha.

## TODO: environment produksi

- Set `NEXT_PUBLIC_SITE_URL` ke domain final.
- Set `NEXT_PUBLIC_WA_NUMBER` ke nomor WhatsApp asli.
- Set `NEXT_PUBLIC_SITE_EMAIL` ke mailbox yang benar-benar aktif.
- Hapus atau ganti nilai dummy sebelum publikasi.
