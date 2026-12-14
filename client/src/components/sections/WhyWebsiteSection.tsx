import { EditorialButton } from "@/components/motion/EditorialButton";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { SectionIntro } from "@/components/ui/SectionIntro";

const reasons = [
  {
    index: "01",
    title: "Kredibilitas",
    copy: "Orang mengetik nama usahamu di Google sebelum menelepon. Halaman yang rapi bikin mereka percaya.",
    className: "md:col-span-1 lg:col-span-4",
  },
  {
    index: "02",
    title: "Jangkauan",
    copy: "Toko tutup jam sembilan, website tetap menjawab.",
    className: "md:col-span-1 lg:col-span-3 lg:col-start-6",
  },
  {
    index: "03",
    title: "Data",
    copy: "Dari pesanan WhatsApp sampai sensor IoT, semuanya tercatat.",
    className: "md:col-span-1 lg:col-span-3 lg:col-start-10",
  },
];

export function WhyWebsiteSection() {
  return (
    <section
      id="kenapa"
      data-theme="white"
      className="section-pad relative bg-white text-ink"
      aria-labelledby="why-website-title"
    >
      <div className="container-editorial">
        <SectionIntro
          index="01"
          label="Kenapa Butuh Website"
          headingId="why-website-title"
          titleLines={[
            <span key="kw-1">Kenapa usaha</span>,
            <span key="kw-2">
              <span className="font-serif font-normal italic text-royal">
                butuh website.
              </span>
            </span>,
          ]}
        />

        <StaggerContainer
          className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-3 lg:mt-20 lg:grid-cols-12"
          stagger={0.1}
        >
          {reasons.map((reason) => (
            <StaggerItem
              key={reason.index}
              className={`min-w-0 ${reason.className}`}
            >
              <div className="border-t border-ink/20 pt-5">
                <span className="font-mono text-[clamp(1.6rem,2.8vw,2.4rem)] font-medium leading-[1.05] tracking-[-0.05em] text-royal">
                  {reason.index}
                </span>
                <h3 className="mt-6 text-balance text-lg font-semibold tracking-[-0.025em] sm:text-xl">
                  {reason.title}
                </h3>
                <p className="mt-3 max-w-[32ch] text-secondary leading-[1.65] text-ink/70 text-pretty">
                  {reason.copy}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal className="mt-14 lg:mt-20">
          <div className="flex flex-col gap-5 border-y border-ink/15 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-secondary leading-[1.65] text-ink/70 text-pretty">
              Kami menulis alasan lengkapnya, bukan sekadar daftar fitur.
            </p>
            <EditorialButton
              href="/kenapa-website"
              variant="outline-dark"
              size="md"
              className="shrink-0 self-start sm:self-auto"
            >
              Kenapa Butuh Website
            </EditorialButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
