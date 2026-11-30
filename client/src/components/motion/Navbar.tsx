"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { EditorialButton } from "@/components/motion/EditorialButton";
import { EDITORIAL_EASE } from "@/components/motion/config";
import { cn } from "@/lib/cn";

type Theme = "ink" | "navy" | "white";

const links = [
  { label: "Layanan", href: "/#layanan", sectionId: "layanan" },
  { label: "Karya", href: "/#projects", sectionId: "projects" },
  { label: "Paket", href: "/#paket", sectionId: "paket" },
  { label: "Cara Pesan", href: "/cara-pesan", sectionId: null },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("ink");
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  // Track the themed section currently sitting under the bar.
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-theme]"),
    );
    if (sections.length === 0) return;

    const pick = () => {
      const line = 74;
      const current = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= line && rect.bottom > line;
      });
      if (current) {
        const value = current.dataset.theme;
        if (value === "ink" || value === "navy" || value === "white") {
          setTheme(value);
        }
      }
    };

    const observer = new IntersectionObserver(pick, {
      rootMargin: "-74px 0px -100% 0px",
      threshold: 0,
    });

    sections.forEach((section) => observer.observe(section));
    pick();
    window.addEventListener("scroll", pick, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", pick);
    };
  }, []);

  // Scroll-spy for the on-page anchors.
  useEffect(() => {
    if (!isHome) {
      setActiveSection(null);
      return;
    }

    const ids: string[] = links.flatMap((link) =>
      link.sectionId ? [link.sectionId] : [],
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-72px 0px -60% 0px", threshold: 0 },
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
    // activeSection is intentionally excluded: the observer should reconnect
    // only when the route changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHome]);

  const navLinks = useMemo(
    () =>
      links.map((link) => ({
        ...link,
        href: link.sectionId
          ? isHome
            ? `#${link.sectionId}`
            : `/#${link.sectionId}`
          : link.href,
        active:
          (link.sectionId !== null &&
            isHome &&
            activeSection === link.sectionId) ||
          (link.sectionId === null && pathname === "/cara-pesan"),
      })),
    [activeSection, isHome, pathname],
  );

  const isLightBar = theme === "white" && !menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[80] border-b transition-[background-color,border-color,color] duration-500",
          menuOpen
            ? "border-white/15 bg-ink text-white"
            : theme === "white"
              ? "border-ink/15 bg-white/95 text-ink backdrop-blur-md"
              : "border-white/15 bg-ink/95 text-white backdrop-blur-md",
        )}
      >
        <div className="container-editorial grid h-[72px] grid-cols-[auto_1fr_auto] items-center gap-4 sm:h-[76px] sm:gap-6">
          <a
            href="/"
            className="relative z-[85] min-w-0 shrink-0"
            aria-label="Inside Code — kembali ke beranda"
            onClick={() => setMenuOpen(false)}
          >
            <BrandLogo
              variant={menuOpen || theme !== "white" ? "light" : "dark"}
              height={30}
              priority
            />
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden min-w-0 items-center justify-center gap-6 lg:flex xl:gap-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={link.active ? "page" : undefined}
                className={cn(
                  "group relative py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors",
                  link.active
                    ? isLightBar
                      ? "text-ink"
                      : "text-white"
                    : isLightBar
                      ? "text-ink/65 hover:text-ink"
                      : "text-white/70 hover:text-white",
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ease-out",
                    link.active
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-3">
            <EditorialButton
              href={isHome ? "#mulai-proyek" : "/start"}
              variant="lime"
              size="sm"
              className="hidden shrink-0 sm:inline-flex"
            >
              Mulai Diskusi
            </EditorialButton>

            <button
              type="button"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center border transition-colors duration-300 lg:hidden",
                isLightBar
                  ? "border-ink/20 text-ink hover:bg-ink hover:text-white"
                  : "border-white/25 text-white hover:bg-white hover:text-ink",
              )}
            >
              {menuOpen ? (
                <X size={17} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu size={17} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-navigation"
            className="fixed inset-0 z-[75] flex flex-col overflow-y-auto bg-ink px-5 pb-8 pt-[104px] text-white sm:px-8 lg:hidden"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_55%_at_15%_0%,rgba(11,26,92,0.75),transparent_70%)]"
            />
            <p className="mono-label mb-8 flex items-center gap-3 text-white/55">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Menu / Inside Code
            </p>

            <nav
              aria-label="Navigasi mobile"
              className="flex flex-col border-t border-white/15"
            >
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline justify-between gap-4 border-b border-white/15 py-5"
                >
                  <span className="flex min-w-0 items-baseline gap-4">
                    <span className="shrink-0 font-mono text-label tracking-[0.12em] text-lime">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    <span className="min-w-0 break-words text-[clamp(1.75rem,8vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                      {link.label}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-xs text-white/45 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime">
                    ↗
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-auto pt-10">
              <p className="mb-5 max-w-xs font-serif text-2xl italic leading-[1.15] text-white/75">
                Ada ide yang perlu segera dieksekusi?
              </p>
              <EditorialButton
                href={isHome ? "#mulai-proyek" : "/start"}
                variant="lime"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              >
                Mulai Diskusi
              </EditorialButton>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 font-mono text-label uppercase tracking-[0.12em] text-white/45">
                <span>Semarang, ID</span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                  Open for projects
                </span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
