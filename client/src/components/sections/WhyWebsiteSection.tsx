import { EditorialButton } from "@/components/motion/EditorialButton";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { SectionIntro } from "@/components/ui/SectionIntro";

const reasons = [
  {
    index: "01",
    title: "Kredibilitas",
    copy: "Sebelum angkat telepon, orang mengetik nama usaha di Google. Halaman yang rapi membuat mereka berhenti, membaca, lalu percaya.",
    className: "md:col-span-1 lg:col-span-4",
  },
  {
    index: "02",
    title: "Jangkauan",
    copy: "Toko tutup pukul sembilan. Website tetap menjawab pertanyaan pelanggan, kapan pun mereka menemukan usaha Anda.",
    className: "md:col-span-1 lg:col-span-3 lg:col-start-6",
  },
  {
    index: "03",
    title: "Data",
    copy: "Dari pesanan WhatsApp sampai sensor IoT, setiap kejadian bisa dibaca, dicatat, lalu dipakai untuk mengambil keputusan.",
    className: "md:col-span-1 lg:col-span-3 lg:col-start-10",
  },
];

export function WhyWebsiteSection() {
  return (
    <section
      id="kenapa"
      className="section-pad relative bg-white text-ink"
      aria-labelledby="why-website-title"
    >
      <div className="container-editorial">
        <SectionIntro
          index="01"
          label="Kenapa Website"
          headingId="why-website-title"
          titleLines={[
            <span key="kw-1">Website bukan</span>,
            <span key="kw-2">sekadar pajangan.</span>,
            <span key="kw-3">
              <span className="font-serif font-normal italic text-royal">
                Ia pintu masuk cerita.
              </span>
            </span>,
          ]}
          aside={
            <p>
              Tiga hal yang paling sering membuat pemilik usaha akhirnya
              butuh kehadiran digital.
            </p>
          }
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
                <p className="mt-3 max-w-[30ch] text-[13px] leading-[1.7] text-ink/65 text-pretty">
                  {reason.copy}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal className="mt-14 lg:mt-20">
          <div className="flex flex-col gap-5 border-y border-ink/15 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-sm leading-[1.7] text-ink/65 text-pretty">
              Kami menulis alasan lengkapnya, bukan sekadar daftar fitur.
            </p>
            <EditorialButton
              href="/kenapa-website"
              variant="outline-dark"
              size="md"
              className="shrink-0 self-start sm:self-auto"
            >
              Kenapa Bisnis Butuh Website
            </EditorialButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
