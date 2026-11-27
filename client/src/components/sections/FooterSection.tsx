import { ArrowUpRight, Github, Instagram } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/lib/site";

const footerNav = [
  { label: "Layanan", href: "#layanan" },
  { label: "Project", href: "#project" },
  { label: "Proses", href: "#proses" },
  { label: "Paket", href: "#paket" },
];

const socials = [
  {
    label: "Instagram",
    href: SITE.instagram,
    icon: Instagram,
  },
  {
    label: "GitHub",
    href: SITE.github,
    icon: Github,
  },
];

export function FooterSection() {
  return (
    <footer className="relative border-t border-white/15 bg-ink text-white">
      <div className="container-editorial pb-8 pt-14 lg:pt-20">
        <Reveal>
          <a
            href="#atas"
            aria-label="Inside Code — kembali ke atas"
            className="block max-w-full overflow-visible"
          >
            <h2 className="overflow-visible whitespace-nowrap pb-[0.12em] text-[clamp(3rem,14vw,14rem)] font-extrabold leading-none tracking-[-0.08em] text-white">
              InsideCode<span className="text-lime">.</span>
            </h2>
          </a>
        </Reveal>

        <div className="mt-10 grid gap-10 border-t border-white/15 pt-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 sm:col-span-2 lg:col-span-5">
            <p className="mono-label text-white/45">Email</p>
            <a
              href={`mailto:${SITE.email}`}
              className="group mt-3 inline-flex max-w-full items-baseline gap-2 break-all text-[clamp(1.05rem,2.2vw,1.45rem)] font-medium tracking-[-0.02em] text-white transition-colors hover:text-lime"
            >
              {SITE.email}
              <ArrowUpRight
                size={15}
                className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="min-w-0 lg:col-span-4"
          >
            <p className="mono-label text-white/45">Indeks</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
              {footerNav.map((link) => (
                <li key={link.href} className="min-w-0">
                  <a
                    href={link.href}
                    className="inline-block break-words text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="mono-label text-white/45">Sosial</p>
            <div className="mt-3 flex items-center gap-2">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center border border-white/20 text-white/70 transition-colors hover:border-lime hover:text-lime"
                  >
                    <Icon size={15} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Inside Code. Seluruh hak cipta.</p>
          <p>Semarang, Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
