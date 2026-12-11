# AGENTS.md

Panduan kerja untuk AI agent (dan developer) di repositori **Inside Code**.
Baca file ini sebelum mengubah kode. Jika ada konflik antara README dan kode,
**kode adalah sumber kebenaran** (README sebagian sudah usang).

---

## 1. Ringkasan Proyek

Website resmi Inside Code — digital technology studio dari Semarang.
Monorepo dua folder:

```
insidecode/
├─ client/   Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 3, Framer Motion
├─ server/   Node.js + Express + TypeScript + Prisma + PostgreSQL (Supabase)
└─ vercel.json  Konfigurasi Vercel: service `client` + `server` dan rewrite /api/*
```

- Bahasa konten: **Indonesia**.
- Gaya: editorial, tipografi besar, kontras gelap/terang, aksen lime & royal.
- Halaman utama adalah pengalaman satu halaman (homepage) + halaman pendukung.
- Data proyek, paket, dan FAQ diambil dari API; jika API gagal, client memakai
  data fallback lokal agar halaman tetap tampil.

---

## 2. Perintah Penting

### Client (`client/`)

```bash
npm run dev        # next dev, http://localhost:3000
npm run typecheck  # tsc --noEmit  (wajib sebelum selesai)
npm run build      # next build
npm run start      # next start
```

### Server (`server/`)

```bash
npm run dev             # tsx watch src/index.ts, default http://localhost:5000
npm run typecheck       # tsc --noEmit  (wajib jika menyentuh server)
npm run build           # tsc -p tsconfig.json
npm run start           # node dist/index.js
npm run prisma:generate
npm run prisma:push     # prisma db push
npm run prisma:seed     # seed data contoh
```

Catatan: **belum ada script lint atau test**. Jangan mengklaim test berjalan.
Verifikasi minimum adalah `typecheck`, lalu `build` untuk perubahan client.

---

## 3. Struktur Repositori

```
client/src/
├─ app/
│  ├─ layout.tsx            # metadata global, font, JSON-LD, ScrollProgress
│  ├─ page.tsx              # homepage (menyusun section)
│  ├─ globals.css           # token, class komponen, utility
│  ├─ (pages)/              # route group dengan layout bersama
│  │  ├─ layout.tsx         # Navbar + main + Footer + FloatingWhatsApp
│  │  └─ <route>/page.tsx
│  ├─ icon.png / apple-icon.png / favicon.ico
│  ├─ opengraph-image.tsx / robots.ts / sitemap.ts / not-found.tsx
├─ components/
│  ├─ motion/               # primitif animasi + modul interaktif
│  ├─ pages/                # section/komponen khusus halaman dalam
│  ├─ sections/             # section homepage
│  ├─ inquiry/              # InquiryIntent context
│  └─ BrandLogo.tsx
└─ lib/                     # api, fallback-data, types, site, pricing, segments, dll.

server/src/
├─ index.ts                 # bootstrap Express, CORS, JSON, logger
├─ config/env.ts            # env + databaseConfigured
├─ routes/index.ts          # definisi endpoint
├─ controllers/             # health, project, service, faq, inquiry
├─ lib/                     # prisma singleton, withTimeout
└─ middleware/              # asyncHandler, error, requestLogger

server/prisma/
├─ schema.prisma            # Project, ServicePackage, Inquiry, Faq
└─ seed.ts
```

---

## 4. Routing

| Route | Deskripsi |
|---|---|
| `/` | Homepage |
| `/audit` | Form audit website gratis |
| `/cara-pesan` | Panduan alur pemesanan |
| `/faq` | FAQ per kategori + JSON-LD FAQPage |
| `/jurnal` | Daftar artikel (masih draf) |
| `/kalkulator` | Kalkulator estimasi biaya |
| `/kebijakan-privasi` | Dokumen legal |
| `/kenapa-website` | Esai panjang + sticky TOC |
| `/layanan` | Ringkasan tiga layanan |
| `/layanan/website` | Landing Website & SEO (#umkm, #company-profile, #portofolio) |
| `/layanan/sistem-dashboard` | Landing Sistem & Dashboard |
| `/layanan/iot` | Landing IoT Terintegrasi |
| `/paket` | Paket & harga + jaminan |
| `/pilih-paket` | Kuis rekomendasi paket |
| `/portofolio` | Grid portofolio + filter |
| `/portofolio/[slug]` | Detail studi kasus |
| `/start` | Funnel brief proyek |
| `/syarat-ketentuan` | Dokumen legal (termasuk garansi 30 hari) |
| `/tentang` | Tentang studio |

Tiga halaman layanan memakai template `components/pages/SegmentLanding.tsx`
dengan konten dari `lib/services.ts` (satu sumber untuk nav, homepage,
footer, dan form). Route lama (`/website-umkm`, `/website-company-profile`,
`/sistem-informasi-custom`, `/dashboard-iot`) di-redirect 301 di
`client/next.config.ts`.

Halaman di dalam `app/(pages)/` otomatis mendapat `Navbar`, `FooterSection`,
dan `FloatingWhatsApp` dari `app/(pages)/layout.tsx`. Homepage menyusun
komponen tersebut sendiri di `app/page.tsx`.

---

## 5. Arsitektur Data

### Client

- `lib/api.ts` — fetch server-side ke API dengan `cache: "no-store"` dan timeout
  2.5 detik. Jika gagal, memakai `lib/fallback-data.ts`.
- `lib/site.ts` — identitas situs, URL, nomor WhatsApp, `getWhatsAppLink()`,
  dan `PUBLIC_API_URL`.
- `lib/types.ts` — tipe `Project`, `ServicePackage`, `Faq`, respons API.
- `lib/packages.ts` — pemetaan kategori proyek → kode paket, `buildStartHref()`.
- `lib/pricing.ts` — logika estimasi biaya + disclaimer.
- `lib/faq-data.ts` — grup & konten FAQ fallback.
- `lib/services.ts` — sumber tunggal konten 3 layanan + tipe website.
- `lib/workflow.ts` — tahapan alur kerja.
- `lib/package-quiz.ts` — logika kuis paket.

URL API:
- Server-side (Next.js): `process.env.API_URL` (service binding Vercel), lalu
  `NEXT_PUBLIC_API_URL`, lalu `http://localhost:5000`.
- Browser: `PUBLIC_API_URL`; di production memakai same-origin `/api/*` yang
  di-rewrite Vercel ke service `server`.

### Server API

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | `/api/health` | Cek server + database |
| GET | `/api/projects` | Daftar proyek; filter `?category=UMKM_WEB\|CUSTOM_SYSTEM\|IOT_DASHBOARD` |
| GET | `/api/projects/:slug` | Detail proyek |
| GET | `/api/services` | Paket layanan |
| GET | `/api/faqs` | FAQ |
| POST | `/api/inquiries` | Simpan lead, balikan `whatsappHandoffUrl` |

Semua body divalidasi dengan **Zod**. CORS memakai allow-list `CLIENT_URL`
(bisa dipisah koma) plus origin Vercel otomatis. Tanpa database, endpoint
database mengembalikan `503` dengan cepat (bukan menggantung).

### Model Prisma

- `Project` — studi kasus: kategori, problem/solution/result, tech stack, demo.
- `ServicePackage` — paket harga: code, fitur, timeline, highlight, urutan.
- `Inquiry` — lead: data klien, layanan, budget, brief, `status` default `NEW`.
- `Faq` — kategori, pertanyaan, jawaban, urutan.

---

## 6. Konvensi Kode

### Umum

- TypeScript **strict**. Gunakan alias `@/*` → `client/src/*`.
- Jangan menambah dependency baru tanpa alasan kuat.
- Pertahankan gaya penulisan yang ada: 2 spasi, double quotes, komponen
  function, export bernama (kecuali page/layout Next.js).
- Copy UI dalam bahasa Indonesia; sapaan "kamu", nada tenang dan jujur.
- Hindari komentar yang menjelaskan hal obvious; komentar dipakai untuk
  keputusan non-obvious (mis. alasan `unoptimized`, fallback API).

### Server vs Client Component

- Default: **Server Component**. Tambahkan `"use client"` hanya jika butuh
  state, effect, event handler, atau API browser.
- Fetch data server-side lewat `lib/api.ts`; jangan fetch langsung di browser
  untuk data halaman.
- Halaman yang bergantung pada API memakai `export const dynamic = "force-dynamic"`.

### Metadata & SEO

- Setiap `page.tsx` mengekspor `metadata` dengan `title`, `description`,
  `alternates.canonical`, dan Open Graph/Twitter yang relevan.
- Gunakan `SITE.url` dari `lib/site.ts` untuk URL absolut.
- JSON-LD Organization ada di `app/layout.tsx`; FAQPage di `/faq`.
- `robots.ts` dan `sitemap.ts` ada di `app/`.

### Desain

Token warna (Tailwind + CSS variables):

| Token | Hex | Pemakaian |
|---|---|---|
| `ink` | `#0B0F14` | Kanvas gelap, teks utama |
| `navy` | `#0B1A5C` | Kedalaman, section works |
| `royal` | `#2F5BFF` | Aksen struktural, link |
| `lime` | `#D4F53C` | CTA utama, highlight |
| `white` | `#FFFFFF` | Kanvas terang, teks invers |

Font: **Plus Jakarta Sans** (sans), **Instrument Serif** (italic editorial),
**JetBrains Mono** (label/index). Class bantu: `.container-editorial`,
`.section-pad`, `.mono-label`, `.field-label`, `.editorial-input`,
`.editorial-select`.

Pola section:

```tsx
<section id="..." data-theme="white" className="section-pad bg-white text-ink">
  <div className="container-editorial">...</div>
</section>
```

`data-theme` (`"white"` / `"ink"`) dibaca `Navbar` untuk menyesuaikan warna.
Jaga kontras dan `focus-visible`; hormati `prefers-reduced-motion`.

### Animasi

- Semua primitif motion ada di `components/motion/`.
- Gunakan `Reveal`, `MaskedHeading`, `EditorialButton`, `FaqAccordion`, dll.
  daripada menulis animasi baru.
- `MotionConfig reducedMotion="user"` sudah dipasang di root.

### Form

- Form client-side menangani validasi UX; server tetap memvalidasi dengan Zod.
- Alur utama: `InquiryForm` (homepage), `AuditForm`, `StartFunnel`,
  `PackageQuiz`.
- Untuk memilih layanan dari section lain, gunakan `useInquiryIntent()` dari
  `components/inquiry/InquiryIntent.tsx`.
- Nomor WhatsApp jangan di-hardcode; gunakan `SITE` / env.

### Gambar

- Logo memakai `BrandLogo` dan **wajib** `unoptimized` pada `next/image`.
  Optimizer `/_next/image` pernah mengembalikan 404 di deployment, jadi logo
  harus disajikan sebagai file statis dari `client/public/`.
- Ikon situs: `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`.
- Jangan menghapus `favicon.ico`; browser memintanya secara default.

---

## 7. Environment Variables

### Client (`client/.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000   # opsional untuk lokal
API_URL=                                    # server-side; diisi binding Vercel
NEXT_PUBLIC_SITE_URL=https://insidecode-pi.vercel.app
NEXT_PUBLIC_WA_NUMBER=628xxxxxxxxxx         # dibaca oleh lib/site.ts
NEXT_PUBLIC_SITE_EMAIL=halo@example.com     # dibaca sebagai SITE.email
```

> Default prototipe: `NEXT_PUBLIC_SITE_URL` jatuh ke
> `https://insidecode-pi.vercel.app`, WhatsApp ke dummy `6281234567890`
> (tampil `+62 812-3456-7890`), dan email ke placeholder. Ganti semuanya
> sebelum launch.

### Server (`server/.env`)

```env
PORT=5000
DATABASE_URL=...   # pooled (port 6543)
DIRECT_URL=...     # direct (port 5432), untuk push/seed
CLIENT_URL=http://localhost:3000
WHATSAPP_NUMBER=628xxxxxxxxxx
```

Jangan commit file `.env`, `.env.local`, atau token Vercel.

---

## 8. Deployment

- `vercel.json` mendefinisikan dua service: `client` (Next.js) dan `server`
  (container/Dockerfile), plus rewrite `/api/(.*)` → `server` dan sisanya →
  `client`.
- Binding `API_URL` diberikan otomatis ke client oleh Vercel.
- Build client tidak boleh bergantung pada API yang hidup; fallback data harus
  tetap membuat build/halaman berhasil.
- Jangan mengandalkan Next.js Image Optimization untuk aset lokal (lihat
  bagian Gambar).

---

## 9. Tugas Umum

### Menambah halaman baru

1. Buat `client/src/app/(pages)/<slug>/page.tsx`.
2. Ekspor `metadata` lengkap (title, description, canonical, OG).
3. Susun `PageHero` → section konten → `CtaBand`.
4. Jika butuh data API, gunakan `lib/api.ts` + `force-dynamic`.
5. Tambahkan ke `Navbar` dan/atau `FooterSection` bila perlu.
6. Tambahkan URL ke `sitemap.ts` bila relevan.
7. Jalankan `npm run typecheck` dan `npm run build`.

### Menambah section homepage

1. Buat komponen di `components/sections/`.
2. Gunakan pola `section` + `container-editorial` + `data-theme`.
3. Impor dan susun di `app/page.tsx` sesuai urutan yang diinginkan.
4. Pastikan ada `id` untuk anchor dan heading yang diberi `aria-labelledby`.

### Mengubah konten

- Harga/estimasi: `lib/pricing.ts` dan/atau data `ServicePackage`.
- FAQ: `lib/faq-data.ts` (fallback) dan seed/API.
- Landing layanan: `lib/services.ts`.
- Alur kerja: `lib/workflow.ts`.
- Identitas/URL/WhatsApp: `lib/site.ts`.

### Menambah proyek portofolio

- Tambahkan ke `server/prisma/seed.ts` (atau database) dan, bila perlu, ke
  `client/src/lib/fallback-data.ts` agar tetap tampil tanpa API.
- Pastikan `slug` unik; detail diambil lewat `/api/projects/:slug`.

---

## 10. Hal yang Rawan Rusak

- **Gambar logo 404 di production** — jangan hapus `unoptimized` di
  `BrandLogo.tsx`. Uji juga `/icon.png`, `/apple-icon.png`, `/favicon.ico`.
- **Halaman API saat build** — jangan membuat fetch yang menggantung; gunakan
  timeout dan fallback yang sudah ada.
- **Navbar theme** — `data-theme` pada section menentukan warna logo/dot.
  Menambah section gelap/terang tanpa `data-theme` bisa membuat navbar salah warna.
- **Copy Indonesia** — jaga konsistensi tone; hindari campuran bahasa yang
  tidak disengaja.
- **Anchor** — beberapa CTA mengarah ke `#mulai-proyek`, `#paket`, dll;
  jangan mengganti `id` tanpa memperbarui tautan.
- **README usang** — beberapa detail (mis. `icon.svg`, `ui/SectionIntro`)
  tidak sesuai kode saat ini. Verifikasi ke file asli.
- **Vercel project** — folder `.vercel` terhubung ke project tertentu; jangan
  mengubah/menghapus tanpa instruksi eksplisit.

---

## 11. Definition of Done

Sebelum menyatakan tugas selesai:

- [ ] `cd client && npm run typecheck` lolos.
- [ ] `cd client && npm run build` lolos untuk perubahan yang memengaruhi build.
- [ ] `cd server && npm run typecheck` lolos jika server disentuh.
- [ ] Tidak ada `any` baru yang tidak perlu, tidak ada `console.log` debug.
- [ ] Copy tetap bahasa Indonesia dan konsisten dengan tone situs.
- [ ] Semua tautan/anchor dan metadata halaman baru berfungsi.
- [ ] Aset gambar/ikon dapat diakses sebagai file statis.
- [ ] Ringkas perubahan dan hasil verifikasi di jawaban akhir.
