import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { EditorialButton } from "@/components/motion/EditorialButton";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: { index: false, follow: false },
};

const links = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Portofolio", href: "/portofolio" },
  { label: "Paket", href: "/#paket" },
  { label: "FAQ", href: "/faq" },
];

export default function NotFound() {
  return (
    <main
      id="konten"
      className="relative flex min-h-[100svh] flex-col bg-ink text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(11,26,92,0.6),transparent_70%)]"
      />

      <div className="container-editorial relative flex flex-1 flex-col pb-12 pt-8">
        <a href="/" aria-label="Inside Code — kembali ke beranda">
          <BrandLogo variant="light" height={30} priority />
        </a>

        <div className="flex flex-1 flex-col justify-center py-16">
          <p className="mono-label flex items-center gap-3 text-white/60">
            <span className="h-1.5 w-1.5 bg-lime" />
            Error / 404
          </p>

          <h1 className="mt-8 max-w-[16ch] text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
            Halaman ini{" "}
            <span className="font-serif font-normal italic text-lime">
              tidak ada.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-body leading-[1.65] text-white/70 text-pretty">
            Alamatnya mungkin salah ketik atau sudah dipindahkan. Mulai lagi
            dari salah satu tautan di bawah.
          </p>

          <div className="mt-8">
            <EditorialButton href="/start" variant="lime" size="lg">
              Mulai Diskusi
            </EditorialButton>
          </div>

          <nav
            aria-label="Tautan pemulihan"
            className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-1.5 font-mono text-label font-medium uppercase tracking-[0.12em] text-white/65 transition-colors hover:text-lime"
              >
                {link.label}
                <ArrowUpRight
                  size={12}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}
          </nav>
        </div>

        <p className="mono-label border-t border-white/15 pt-4 text-white/40">
          Inside Code — Semarang, ID
        </p>
      </div>
    </main>
  );
}
