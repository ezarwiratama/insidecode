"use client";

import {
  ArrowUpRight,
  Github,
  Instagram,
  MessageCircle,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Reveal } from "@/components/motion/Reveal";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppLink, SITE } from "@/lib/site";

const footerGroups = [
  {
    label: "Layanan",
    links: [
      { label: "Website & SEO", href: "/layanan/website" },
      { label: "Sistem & Dashboard", href: "/layanan/sistem-dashboard" },
      { label: "IoT Terintegrasi", href: "/layanan/iot" },
      { label: "Semua Layanan", href: "/layanan" },
      { label: "Kenapa Butuh Website", href: "/kenapa-website" },
    ],
  },
  {
    label: "Portofolio",
    links: [
      { label: "Demo Pilihan", href: "/#projects" },
      { label: "Semua Proyek", href: "/portofolio" },
    ],
  },
  {
    label: "Paket",
    links: [
      { label: "Harga & Paket", href: "/paket" },
      { label: "Pilih Paket", href: "/pilih-paket" },
      { label: "Kalkulator Biaya", href: "/kalkulator" },
    ],
  },
  {
    label: "Studio",
    links: [
      { label: "Tentang", href: "/tentang" },
      { label: "Cara Pesan", href: "/cara-pesan" },
      { label: "FAQ", href: "/faq" },
      { label: "Jurnal", href: "/jurnal" },
      { label: "Audit Website", href: "/audit" },
    ],
  },
];

const socials = [
  {
    label: "Instagram",
    href: SITE.instagram,
    external: true,
    icon: Instagram,
  },
  {
    label: "GitHub",
    href: SITE.github,
    external: true,
    icon: Github,
  },
  {
    label: "WhatsApp",
    href: getWhatsAppLink(),
    external: true,
    icon: MessageCircle,
  },
];

export function FooterSection() {
  return (
    <footer
      data-theme="ink"
      className="relative overflow-hidden border-t border-white/15 bg-ink text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[38%] -top-[70%] h-[120%] w-[80%] rounded-full border border-royal/20"
      />

      <div className="container-editorial relative pb-8 pt-14 lg:pt-20">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4">
            <p className="mono-label flex items-center gap-3 text-white/70">
              <span className="h-1.5 w-1.5 bg-lime" />
              Akhir / Sampai jumpa di brief berikutnya
            </p>
            <p className="mono-label flex items-center gap-2.5 text-white/55">
              <span className="h-1.5 w-1.5 bg-lime" />
              Open for projects
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <a
            href="/"
            aria-label="Inside Code — kembali ke beranda"
            className="mt-10 flex w-full items-center justify-center gap-[0.1em] overflow-hidden text-center text-[clamp(3rem,13.2vw,12.5rem)] sm:mt-14 lg:mt-20"
          >
            <span
              aria-hidden="true"
              className="h-[0.14em] w-[0.14em] shrink-0 animate-spin rounded-full bg-[conic-gradient(from_0deg,#D4F53C_0deg,#D4F53C_180deg,rgba(212,245,60,0.25)_180deg,rgba(212,245,60,0.25)_360deg)] [animation-duration:6s]"
            />
            <h2 className="min-w-0 whitespace-nowrap pb-[0.06em] text-center font-extrabold leading-none tracking-[-0.08em]">
              InsideCode
            </h2>
          </a>
        </Reveal>

        <div className="mt-10 grid gap-10 border-t border-white/15 pt-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 sm:col-span-2 lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <BrandLogo variant="light" height={38} />
              <span className="flex items-center gap-1 text-[30px] font-extrabold leading-none tracking-[-0.04em] text-white">
                InsideCode
                <span
                  aria-hidden="true"
                  className="inline-block h-[10px] w-[10px] shrink-0 rounded-full bg-lime"
                />
              </span>
            </div>
            <p className="mono-label mt-8 flex items-center gap-2.5 text-white/55">
              <span className="h-1.5 w-1.5 bg-royal" />
              Digital Technology Studio / Semarang
            </p>
            <p className="mt-2 max-w-md text-body leading-[1.65] text-white/70 text-pretty">
              Inside Code membangun website, sistem informasi, dan dashboard IoT
              untuk bisnis yang ingin bergerak lebih pasti.
            </p>

            <ul className="mt-5 flex flex-wrap items-center gap-2">
              {socials.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      aria-label={item.label}
                      title={item.label}
                      onClick={
                        item.label === "WhatsApp"
                          ? () =>
                              trackEvent("whatsapp_click", {
                                location: "footer",
                              })
                          : undefined
                      }
                      {...(item.external
                        ? {
                            target: "_blank",
                            rel: "noopener noreferrer",
                          }
                        : {})}
                      className="flex h-9 w-9 items-center justify-center border border-white/20 text-white/65 transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-ink"
                    >
                      <Icon
                        size={15}
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href={`mailto:${SITE.email}`}
              className="group mt-6 inline-flex max-w-full items-baseline gap-2 border-b border-white/30 pb-1 text-[1.0625rem] font-medium tracking-[-0.02em] text-white transition-colors hover:border-lime hover:text-lime"
            >
              {SITE.email}
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="min-w-0 sm:col-span-2 lg:col-span-7"
          >
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 lg:gap-x-8">
              {footerGroups.map((group) => (
                <div key={group.label} className="min-w-0">
                  <p className="font-mono text-[16px] uppercase tracking-[0.12em] text-lime">
                    {group.label}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {group.links.map((link) => (
                      <li key={link.href} className="min-w-0">
                        <a
                          href={link.href}
                          className="text-[14px] leading-[1.55] text-white/75 transition-colors hover:text-lime"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>

        <div className="mt-12 border-t border-white/15 pt-5">
          <div className="flex flex-col gap-3 font-mono text-label uppercase tracking-[0.12em] text-white/55 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Inside Code. Seluruh hak cipta.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="/syarat-ketentuan"
                className="transition-colors hover:text-lime"
              >
                Syarat &amp; Ketentuan
              </a>
              <a
                href="/kebijakan-privasi"
                className="transition-colors hover:text-lime"
              >
                Kebijakan Privasi
              </a>
              <a
                href="/start"
                className="transition-colors hover:text-lime"
              >
                Mulai Diskusi
              </a>
            </div>
            <a
              href="/"
              className="inline-flex items-center gap-2 transition-colors hover:text-lime"
            >
              Kembali ke beranda
              <span
                aria-hidden="true"
                className="transition-transform duration-300 hover:-translate-y-0.5"
              >
                ↑
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
