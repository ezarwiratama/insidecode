import { CtaBand } from "@/components/pages/CtaBand";
import { PageHero } from "@/components/pages/PageHero";
import type { TocItem } from "@/components/pages/StickyToc";
import { StickyToc } from "@/components/pages/StickyToc";
import { SITE } from "@/lib/site";

export interface LegalSection {
  id: string;
  index: string;
  title: string;
  body: React.ReactNode;
}

export function LegalDocument({
  label,
  index,
  title,
  intro,
  updated,
  sections,
  todos,
}: {
  label: string;
  index: string;
  title: React.ReactNode[];
  intro: React.ReactNode;
  updated: string;
  sections: LegalSection[];
  todos: string[];
}) {
  const toc: TocItem[] = sections.map((section) => ({
    id: section.id,
    index: section.index,
    label: section.title,
  }));

  return (
    <>
      <PageHero
        index={index}
        label={label}
        title={title}
        intro={intro}
        meta={[
          { label: "Diperbarui", value: updated },
          { label: "Status", value: "Draf / perlu tinjauan" },
          { label: "Bagian", value: String(sections.length).padStart(2, "0") },
          { label: "Basis", value: "Semarang, Indonesia" },
        ]}
      />

      <section data-theme="white" className="section-pad bg-white text-ink">
        <div className="container-editorial">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3">
              <StickyToc items={toc} label="Bagian dokumen" />
            </div>

            <div className="min-w-0 lg:col-span-9">
              <div className="border border-lime/60 bg-lime/10 p-5">
                <p className="mono-label flex items-center gap-2.5 text-ink">
                  <span className="h-1.5 w-1.5 bg-royal" />
                  Catatan draf
                </p>
                <p className="mt-2.5 max-w-2xl text-[12px] leading-[1.75] text-ink/65">
                  Dokumen ini adalah kerangka awal dan belum menjadi
                  perjanjian yang mengikat. Bagian bertanda TODO akan
                  ditinjau bersama penasihat hukum sebelum dipublikasikan
                  sebagai versi final.
                </p>
              </div>

              <div className="mt-10 border-t border-ink/15 pt-6">
                <p className="mono-label flex items-center gap-3 text-ink/50">
                  <span className="text-royal">TODO /</span>
                  Hal yang masih perlu disepakati
                </p>
                <ul className="mt-4 grid gap-2.5">
                  {todos.map((todo) => (
                    <li
                      key={todo}
                      className="flex min-w-0 items-start gap-2.5 text-[12px] leading-[1.65] text-ink/65"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-royal"
                      />
                      <span className="min-w-0">{todo}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12 space-y-12">
                {sections.map((section) => (
                  <article
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28 border-t border-ink/15 pt-6"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] tracking-[0.12em] text-royal">
                        {section.index} /
                      </span>
                      <h2 className="text-[clamp(1.35rem,2.5vw,1.9rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
                        {section.title}
                      </h2>
                    </div>
                    <div className="mt-4 max-w-2xl space-y-4 text-[14px] leading-[1.8] text-ink/70 text-pretty">
                      {section.body}
                    </div>
                  </article>
                ))}
              </div>

              <p className="mt-12 max-w-2xl border-t border-ink/15 pt-5 text-[12px] leading-[1.7] text-ink/45">
                Pertanyaan tentang dokumen ini dapat dikirim ke{" "}
                <span className="text-ink/70">{SITE.email}</span>.
                Versi final akan mencantumkan tanggal berlaku dan identitas
                penyedia layanan secara lengkap.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        index="08"
        label={label}
        title={
          <>
            Butuh kejelasan{" "}
            <span className="font-serif font-normal italic text-lime">
              sebelum mulai?
            </span>
          </>
        }
        copy={
          <p>
            Kami terbuka mendiskusikan syarat kerja sebelum kamu mengisi
            brief. Tidak ada pertanyaan yang dianggap terlalu detail.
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
