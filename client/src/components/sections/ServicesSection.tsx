import { ServiceAccordion } from "@/components/motion/ServiceAccordion";
import type { ServiceAccordionItem } from "@/components/motion/ServiceAccordion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

const services: ServiceAccordionItem[] = [
  {
    index: "01",
    title: "Website UMKM & Company Profile",
    summary: "Katalog, landing page, dan checkout WhatsApp.",
    deliverables: [
      "Riset konten",
      "Desain responsif",
      "SEO lokal",
      "Checkout WhatsApp",
    ],
  },
  {
    index: "02",
    title: "Custom Web App & Sistem Informasi",
    summary: "POS, inventaris, dan dashboard admin custom.",
    deliverables: [
      "Alur bisnis",
      "Autentikasi",
      "Dashboard admin",
      "Integrasi API",
    ],
  },
  {
    index: "03",
    title: "Prototipe & Dashboard IoT",
    summary: "Sensor, gateway, dan monitoring real-time.",
    deliverables: [
      "Pemetaan sensor",
      "Gateway MQTT",
      "Dashboard real-time",
      "Alert otomatis",
    ],
  },
];

export function ServicesSection() {
  return (
    <section
      id="layanan"
      className="section-pad relative bg-white text-ink"
      aria-labelledby="services-title"
    >
      <div className="container-editorial">
        <SectionIntro
          index="02"
          label="Layanan Kami"
          headingId="services-title"
          titleLines={[
            <span key="s-1">Tiga cara</span>,
            <span key="s-2">membuat ide</span>,
            <span key="s-3">
              <span className="font-serif font-normal italic text-royal">
                bekerja.
              </span>
            </span>,
          ]}
          aside={
            <p>Dari kehadiran digital sampai sistem operasional.</p>
          }
        />

        <ServiceAccordion items={services} />

        <Reveal>
          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-ink/15 pt-5 sm:flex-row sm:items-center">
            <p className="flex items-center gap-3 text-sm text-ink/65">
              <span className="h-1.5 w-1.5 shrink-0 bg-lime" />
              Belum yakin harus mulai dari mana?
            </p>
            <a
              href="#paket"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:text-royal"
            >
              Bandingkan paket
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1">
                ↗
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
