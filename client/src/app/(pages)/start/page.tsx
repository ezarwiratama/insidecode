import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/pages/PageHero";
import { StartFunnel } from "@/components/pages/StartFunnel";
import { getProjects, getServices } from "@/lib/api";
import { findPackageByCode } from "@/lib/packages";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mulai Proyek",
  description:
    "Isi brief proyek kamu di Inside Code. Pilih paket, ceritakan kebutuhan, dan kami akan membalas dengan langkah berikutnya yang jelas.",
  alternates: { canonical: "/start" },
  openGraph: {
    title: "Mulai Proyek — Inside Code",
    description:
      "Formulir brief proyek untuk website, sistem informasi, dan dashboard IoT.",
    url: `${SITE.url}/start`,
    locale: "id_ID",
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mulai Proyek — Inside Code",
    description:
      "Isi brief singkat untuk website, sistem informasi, atau dashboard IoT.",
  },
};

interface StartPageProps {
  searchParams: Promise<{
    package?: string | string[];
    ref?: string | string[];
    brief?: string | string[];
    budget?: string | string[];
    estimate?: string | string[];
    source?: string | string[];
  }>;
}

function first(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

const assurances = [
  "Respons kurang dari satu hari kerja",
  "Scope dan harga disepakati sebelum mulai",
  "Data inquiry hanya dipakai untuk membalas",
];

export default async function StartPage({
  searchParams,
}: StartPageProps) {
  const params = await searchParams;
  const code = first(params.package);
  const ref = first(params.ref);
  const brief = first(params.brief);
  const budget = first(params.budget);
  const estimate = first(params.estimate);
  const source = first(params.source);

  const [packages, projects] = await Promise.all([
    getServices(),
    getProjects(),
  ]);

  const selectedPackage = findPackageByCode(packages, code);
  const referenceProject = ref
    ? projects.find((project) => project.slug === ref)
    : undefined;

  return (
    <>
      <PageHero
        index="05"
        label="Mulai Proyek"
        title={[
          <span key="s-1">Ceritakan</span>,
          <span key="s-2">masalahnya.</span>,
          <span key="s-3">
            <span className="font-serif font-normal italic text-lime">
              Kami bantu susun jalannya.
            </span>
          </span>,
        ]}
        intro={
          <p>
            Tidak perlu brief yang sempurna. Isi apa yang sudah kamu tahu,
            dan kami akan menanyakan sisanya lewat percakapan singkat.
          </p>
        }
        meta={[
          { label: "Respons", value: "< 1 hari kerja" },
          { label: "Brief", value: "± 3 menit" },
          { label: "Biaya", value: "Tidak ada" },
          { label: "Lokasi", value: "Semarang, ID" },
        ]}
      />

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-8 border-t border-ink/15 pt-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="mono-label flex items-center gap-3 text-ink/60">
                <span className="text-royal">01 /</span>
                Brief proyek
              </p>
              <h2 className="mt-6 max-w-[18ch] text-[clamp(1.9rem,3.8vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                Satu formulir,{" "}
                <span className="font-serif font-normal italic text-royal">
                  tanpa panggilan dingin.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-md text-sm leading-[1.75] text-ink/60 text-pretty lg:ml-auto">
                Pilih paket di ringkasan bila sudah yakin, atau biarkan
                kosong dan pilih “Konsultasi / Belum yakin” di formulir.
              </p>
            </div>
          </div>

          <div className="mt-12 lg:mt-16">
            <StartFunnel
              packages={packages}
              selectedPackage={selectedPackage}
              referenceProject={referenceProject}
              initialBrief={brief}
              initialBudget={budget}
              initialEstimatedBudget={estimate}
              source={source}
            />
          </div>

          <div className="mt-10 grid gap-4 border-y border-ink/15 py-5 sm:grid-cols-3">
            {assurances.map((assurance) => (
              <p
                key={assurance}
                className="flex items-start gap-2.5 text-[12px] leading-[1.6] text-ink/60"
              >
                <Check
                  size={11}
                  strokeWidth={2}
                  className="mt-[4px] shrink-0 text-royal"
                  aria-hidden="true"
                />
                <span>{assurance}</span>
              </p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
