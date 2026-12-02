import type { Metadata } from "next";
import { CtaBand } from "@/components/pages/CtaBand";
import { PageHero } from "@/components/pages/PageHero";
import { PortfolioGrid } from "@/components/pages/PortfolioGrid";
import { getProjects } from "@/lib/api";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portofolio",
  description:
    "Kumpulan proyek website, sistem informasi, dan dashboard IoT yang dikerjakan Inside Code. Lihat masalah, solusi, dan teknologi yang digunakan.",
  alternates: { canonical: "/portofolio" },
  openGraph: {
    title: "Portofolio — Inside Code",
    description:
      "Website UMKM, company profile, sistem custom, dan dashboard IoT dari Inside Code, Semarang.",
    url: `${SITE.url}/portofolio`,
  },
};

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHero
        index="01"
        label="Portofolio"
        title={[
          <span key="p-1">Portofolio yang</span>,
          <span key="p-2">bisa dibuka,</span>,
          <span key="p-3">
            <span className="font-serif font-normal italic text-lime">
              bukan mockup.
            </span>
          </span>,
        ]}
        intro={
          <p>
            Setiap proyek dimulai dari masalah operasional yang nyata.
            Halaman ini merangkum masalah, solusi, dan hasil yang bisa
            diverifikasi—termasuk ketika hasilnya masih berupa demo.
          </p>
        }
        meta={[
          {
            label: "Total proyek",
            value: String(projects.length).padStart(2, "0"),
          },
          { label: "Kategori", value: "Web · Sistem · IoT" },
          { label: "Basis", value: "Semarang, Indonesia" },
          { label: "Status", value: "Sebagian demo aktif" },
        ]}
      />

      <section data-theme="ink" className="section-pad bg-ink text-white">
        <div className="container-editorial">
          <div className="grid gap-8 border-t border-white/15 pt-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mono-label flex items-center gap-3 text-white/60">
                <span className="text-lime">02 /</span>
                Arsip proyek
              </p>
              <h2 className="mt-6 max-w-[18ch] text-[clamp(1.9rem,3.8vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                Pilih kategori,{" "}
                <span className="font-serif font-normal italic text-lime">
                  lalu buka detailnya.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-md text-sm leading-[1.75] text-white/60 text-pretty lg:ml-auto">
                Filter di bawah mempersempit arsip berdasarkan jenis
                pekerjaan. Setiap kartu mengarah ke studi kasus lengkap.
              </p>
            </div>
          </div>

          <div className="mt-10 lg:mt-14">
            <PortfolioGrid projects={projects} />
          </div>
        </div>
      </section>

      <CtaBand
        index="03"
        label="Portofolio"
        title={
          <>
            Ingin proyek kamu{" "}
            <span className="font-serif font-normal italic text-lime">
              berikutnya?
            </span>
          </>
        }
        copy={
          <p>
            Ceritakan masalah yang ingin diselesaikan. Kami akan membantu
            menilai apakah website, sistem, atau dashboard adalah jawaban
            yang tepat.
          </p>
        }
        primaryHref="/start"
        primaryLabel="Mulai Diskusi"
        secondaryHref="/faq"
        secondaryLabel="Baca FAQ"
      />
    </>
  );
}
