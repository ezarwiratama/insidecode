"use client";

import {
  ArrowUpRight,
  Github,
  Instagram,
  Mail,
  MessageCircle,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { Reveal } from "@/components/motion/Reveal";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppLink, SITE } from "@/lib/site";

const footerNav = [
  { index: "00", label: "Tentang Studio", href: "/tentang" },
  { index: "01", label: "Layanan", href: "/#layanan" },
  { index: "02", label: "Portofolio", href: "/portofolio" },
  { index: "03", label: "Paket", href: "/#paket" },
  { index: "04", label: "Cara Pesan", href: "/cara-pesan" },
  { index: "05", label: "FAQ", href: "/faq" },
];

const waLabel = SITE.whatsappDisplay || "NEXT_PUBLIC_WA_NUMBER";

const reach = [
  {
    label: "Instagram",
    value: "@insidecode.id",
    href: SITE.instagram,
    external: true,
    icon: Instagram,
  },
  {
    label: "GitHub",
    value: "/insidecode-id",
    href: SITE.github,
    external: true,
    icon: Github,
  },
  {
    label: "WhatsApp",
    value: waLabel,
    href: getWhatsAppLink(),
    external: true,
    icon: MessageCircle,
  },
  {
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    external: false,
    icon: Mail,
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
              inside code
            </h2>
          </a>
        </Reveal>

        <div className="mt-10 grid gap-10 border-t border-white/15 pt-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 sm:col-span-2 lg:col-span-5">
            <BrandLogo variant="light" height={38} />
            <p className="mono-label mt-4 flex items-center gap-2.5 text-white/55">
              <span className="h-1.5 w-1.5 bg-royal" />
              Digital Studio / Semarang
            </p>
            <p className="mt-5 max-w-md text-body leading-[1.65] text-white/70 text-pretty">
              Inside Code membangun website, sistem informasi, dan dashboard IoT
              untuk bisnis yang ingin bergerak lebih pasti.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="group mt-6 inline-flex max-w-full items-baseline gap-2 border-b border-white/30 pb-1 text-[clamp(1.05rem,2vw,1.4rem)] font-medium tracking-[-0.02em] text-white transition-colors hover:border-lime hover:text-lime"
            >
              {SITE.email}
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>

          <nav aria-label="Navigasi footer" className="min-w-0 lg:col-span-4">
            <p className="mono-label text-white/55">Indeks</p>
            <ul className="mt-4 space-y-2.5">
              {footerNav.map((link) => (
                <li key={link.href} className="min-w-0">
                  <a
                    href={link.href}
                    className="group flex min-w-0 items-baseline gap-4 text-secondary text-white/75 transition-colors hover:text-white"
                  >
                    <span className="shrink-0 font-mono text-label tracking-[0.12em] text-white/40 transition-colors group-hover:text-lime">
                      {link.index}.
                    </span>
                    <span className="min-w-0 break-words">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 lg:col-span-3">
            <p className="mono-label text-white/55">Jangkauan</p>
            <ul className="mt-4 space-y-3">
              {reach.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.label} className="min-w-0">
                    <a
                      href={item.href}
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
                      className="group flex min-w-0 items-center justify-between gap-4 text-secondary text-white/75 transition-colors hover:text-white"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon
                          size={14}
                          strokeWidth={1.5}
                          className="shrink-0 text-white/50 transition-colors group-hover:text-lime"
                          aria-hidden="true"
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="max-w-[65%] shrink-0 truncate text-right font-mono text-label tracking-[0.06em] text-white/40">
                        {item.value}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-5">
          <div className="flex flex-col gap-3 font-mono text-label uppercase tracking-[0.12em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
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
          <p className="mt-3 font-mono text-label uppercase tracking-[0.12em] text-white/30">
            Dibangun dengan niat baik di Semarang, Indonesia.
          </p>
        </div>
      </div>
    </footer>
  );
}
