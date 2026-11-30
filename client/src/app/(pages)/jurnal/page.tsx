import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { PageHero } from "@/components/pages/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jurnal",
  description:
    "Catatan Inside Code tentang website UMKM, biaya pembuatan website, dan dashboard IoT untuk usaha di Semarang. Draf artikel, akan diperbarui.",
  alternates: { canonical: "/jurnal" },
  keywords: [
    "jurnal website Semarang",
    "biaya website UMKM",
    "dashboard IoT UMKM",
  ],
  openGraph: {
    title: "Jurnal — Inside Code",
    description:
      "Catatan tentang website, sistem, dan IoT untuk usaha di Semarang.",
    url: `${SITE.url}/jurnal`,
  },
};

// TODO: ganti ketiga draf ini dengan artikel asli (slug, tanggal, isi).
const posts = [
  {
    index: "01",
    category: "Web UMKM",
    title: "Memilih domain dan hosting untuk usaha kecil",
    excerpt:
      "Hal yang perlu dicek sebelum membeli: kepemilikan domain, kecepatan, dan biaya tahun kedua.",
  },
  {
    index: "02",
    category: "Biaya",
    title: "Apa saja yang menentukan biaya sebuah website",
    excerpt:
      "Jumlah halaman, alur pesanan, dan konten yang sudah siap berpengaruh lebih besar daripada template.",
  },
  {
    index: "03",
    category: "IoT",
    title: "Kapan dashboard IoT masuk akal untuk usaha kecil",
    excerpt:
      "Tanda-tanda bahwa data lapangan perlu dipantau otomatis, bukan dicatat manual setiap hari.",
  },
];

export default function JournalPage() {
  return (
    <>
      <PageHero
        index="08"
        label="Jurnal"
        title={[
          <span key="j-1">Catatan dari</span>,
          <span key="j-2">
            <span className="font-serif font-normal italic text-lime">
              dapur kerja.
            </span>
          </span>,
        ]}
        intro={
          <p>
            Tulisan pendek soal website, sistem, dan IoT untuk usaha di
            Semarang. Draf pertama, akan diperbarui.
          </p>
        }
      />

      <section
        data-theme="white"
        className="section-pad bg-white text-ink"
        aria-labelledby="journal-title"
      >
        <div className="container-editorial">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-4">
              <p className="mono-label flex items-center gap-3 text-ink/70">
                <span className="text-royal">01 /</span>
                Daftar tulisan
              </p>
              <p className="mono-label text-ink/50">Segera terbit</p>
            </div>
          </Reveal>

          <div className="mt-8 grid min-w-0 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <MaskedHeading
              as="h2"
              id="journal-title"
              lines={[
                <span key="jh-1">Tiga draf</span>,
                <span key="jh-2">
                  <span className="font-serif font-normal italic text-royal">
                    untuk dibaca nanti.
                  </span>
                </span>,
              ]}
              className="text-heading font-semibold tracking-[-0.05em] lg:col-span-8"
            />
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
            {posts.map((post) => (
              <article
                key={post.index}
                className="flex min-w-0 flex-col border border-ink/15 p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="mono-label text-royal">{post.category}</span>
                  <span className="font-mono text-label tracking-[0.12em] text-ink/40">
                    {post.index}
                  </span>
                </div>
                <h3 className="mt-6 text-balance text-lg font-semibold leading-[1.2] tracking-[-0.025em]">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-secondary leading-[1.65] text-ink/70 text-pretty">
                  {post.excerpt}
                </p>
                <p className="mt-6 flex items-center gap-1.5 border-t border-ink/10 pt-4 font-mono text-label uppercase tracking-[0.12em] text-ink/45">
                  Segera terbit
                  <ArrowUpRight size={12} aria-hidden="true" />
                </p>
              </article>
            ))}
          </div>

          <Reveal className="mt-10">
            <p className="border-t border-ink/15 pt-5 text-secondary text-ink/70">
              Punya pertanyaan yang lebih spesifik?{" "}
              <a
                href="/start"
                className="border-b border-ink/30 pb-0.5 font-medium text-ink transition-colors hover:border-royal hover:text-royal"
              >
                Mulai Diskusi
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
