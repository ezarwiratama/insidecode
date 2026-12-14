"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { EditorialButton } from "@/components/motion/EditorialButton";
import { EDITORIAL_EASE } from "@/components/motion/config";
import { cn } from "@/lib/cn";

type Theme = "ink" | "navy" | "white";

interface NavLink {
  label: string;
  href: string;
  sectionId?: string;
  description?: string;
}

type NavItem =
  | {
      label: string;
      href: string;
      children?: never;
    }
  | {
      label: string;
      href?: never;
      children: NavLink[];
    };

const navItems: NavItem[] = [
  {
    label: "Layanan",
    children: [
      {
        label: "Website & SEO",
        href: "/layanan/website",
        description: "UMKM, profil, portofolio",
      },
      {
        label: "Sistem & Dashboard",
        href: "/layanan/sistem-dashboard",
        description: "POS, inventaris, laporan",
      },
      {
        label: "IoT Terintegrasi",
        href: "/layanan/iot",
        description: "Sensor, MQTT, real-time",
      },
      {
        label: "Semua Layanan",
        href: "/layanan",
        description: "Bandingkan tiga layanan",
      },
      {
        label: "Kenapa Butuh Website",
        href: "/kenapa-website",
        description: "Panduan sebelum membangun",
      },
    ],
  },
  {
    label: "Portofolio",
    href: "/portofolio",
  },
  {
    label: "Paket",
    children: [
      {
        label: "Harga & Paket",
        href: "/paket",
        description: "Bandingkan paket",
      },
      {
        label: "Pilih Paket",
        href: "/pilih-paket",
        description: "Kuis lima pertanyaan",
      },
      {
        label: "Kalkulator Biaya",
        href: "/kalkulator",
        description: "Estimasi cepat",
      },
    ],
  },
  {
    label: "Studio",
    children: [
      {
        label: "Tentang",
        href: "/tentang",
        description: "Filosofi & cara kerja",
      },
      {
        label: "Cara Pesan",
        href: "/cara-pesan",
        description: "Empat tahap kerja",
      },
      {
        label: "FAQ",
        href: "/faq",
        description: "Pertanyaan umum",
      },
      {
        label: "Jurnal",
        href: "/jurnal",
        description: "Catatan & esai",
      },
      {
        label: "Audit Website",
        href: "/audit",
        description: "Pemeriksaan gratis",
      },
    ],
  },
];

const sectionIds = ["paket"];

function resolveHref(href: string, isHome: boolean) {
  if (href.startsWith("/#")) {
    return isHome ? href.slice(1) : href;
  }
  return href;
}

function isRouteActive(href: string, pathname: string) {
  if (href.startsWith("/portofolio")) {
    return pathname === "/portofolio" || pathname.startsWith("/portofolio/");
  }
  return pathname === href;
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme>("ink");
  const [activeSection, setActiveSection] = useState<string | null>(null);

  // Close every layer whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setOpenGroup(null);
  }, [pathname]);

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

  // Escape also dismisses an open desktop dropdown.
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenGroup(null);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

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

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-72px 0px -60% 0px", threshold: 0 },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [isHome]);

  const links = useMemo(
    () =>
      navItems.map((item) => {
        if (item.children) {
          return {
            label: item.label,
            children: item.children.map((child) => ({
              ...child,
              href: resolveHref(child.href, isHome),
              active: child.sectionId
                ? isHome && activeSection === child.sectionId
                : isRouteActive(child.href, pathname),
            })),
          };
        }

        return {
          label: item.label,
          href: resolveHref(item.href, isHome),
          active: isRouteActive(item.href, pathname),
        };
      }),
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
            className="relative z-[85] flex min-w-0 shrink-0 items-center gap-2.5"
            aria-label="InsideCode — kembali ke beranda"
            onClick={() => setMenuOpen(false)}
          >
            <BrandLogo
              variant={menuOpen || theme !== "white" ? "light" : "dark"}
              height={30}
              priority
            />
            <span className="flex items-center gap-1 text-[15px] font-extrabold leading-none tracking-[-0.04em] sm:text-[17px]">
              InsideCode
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block h-[5px] w-[5px] shrink-0 rounded-full transition-colors duration-300",
                  isLightBar ? "bg-royal" : "bg-lime",
                )}
              />
            </span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden min-w-0 items-center justify-center gap-0.5 lg:flex xl:gap-1"
          >
            {links.map((item) => {
              if (!item.children) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center px-2.5 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors xl:px-3 xl:text-[14px]",
                      item.active
                        ? isLightBar
                          ? "text-ink"
                          : "text-white"
                        : isLightBar
                          ? "text-ink/65 hover:text-ink"
                          : "text-white/70 hover:text-white",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-2.5 -bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ease-out",
                        item.active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </a>
                );
              }

              const isOpen = openGroup === item.label;
              const isGroupActive = item.children.some(
                (child) => child.active,
              );

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenGroup(item.label)}
                  onMouseLeave={() =>
                    setOpenGroup((current) =>
                      current === item.label ? null : current,
                    )
                  }
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenGroup((current) =>
                        current === item.label ? null : item.label,
                      )
                    }
                    className={cn(
                      "group relative flex items-center gap-1.5 px-2.5 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors xl:px-3 xl:text-[14px]",
                      isGroupActive || isOpen
                        ? isLightBar
                          ? "text-ink"
                          : "text-white"
                        : isLightBar
                          ? "text-ink/65 hover:text-ink"
                          : "text-white/70 hover:text-white",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      size={13}
                      strokeWidth={2}
                      aria-hidden="true"
                      className={cn(
                        "transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-2.5 -bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ease-out",
                        isGroupActive || isOpen
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen ? (
                      <motion.div
                        className="absolute left-1/2 top-full z-[90] w-[300px] -translate-x-1/2 pt-3"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      >
                        <div
                          className={cn(
                            "border p-2 shadow-[0_24px_60px_-24px_rgba(11,15,20,0.45)] backdrop-blur-md",
                            isLightBar
                              ? "border-ink/10 bg-white"
                              : "border-white/15 bg-ink/95",
                          )}
                        >
                          {item.children.map((child) => (
                            <a
                              key={`${item.label}-${child.label}`}
                              href={child.href}
                              onClick={() => setOpenGroup(null)}
                              aria-current={child.active ? "page" : undefined}
                              className={cn(
                                "group/item flex items-start justify-between gap-3 px-3 py-2.5 transition-colors",
                                child.active
                                  ? isLightBar
                                    ? "bg-ink/[0.04] text-ink"
                                    : "bg-white/[0.06] text-white"
                                  : isLightBar
                                    ? "text-ink/70 hover:bg-ink/[0.04] hover:text-ink"
                                    : "text-white/70 hover:bg-white/[0.06] hover:text-white",
                              )}
                            >
                              <span className="min-w-0">
                                <span className="block text-[13px] font-medium leading-snug">
                                  {child.label}
                                </span>
                                {child.description ? (
                                  <span
                                    className={cn(
                                      "mt-1 block font-mono text-[9px] uppercase tracking-[0.1em]",
                                      isLightBar
                                        ? "text-ink/40"
                                        : "text-white/40",
                                    )}
                                  >
                                    {child.description}
                                  </span>
                                ) : null}
                              </span>
                              <ArrowUpRight
                                size={13}
                                aria-hidden="true"
                                className={cn(
                                  "mt-0.5 shrink-0 transition-transform duration-300 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5",
                                  isLightBar ? "text-ink/35" : "text-white/35",
                                )}
                              />
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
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
              onClick={() => {
                setMenuOpen((open) => !open);
                setOpenGroup(null);
              }}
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
            <p className="mono-label mb-6 flex items-center gap-3 text-white/55">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Menu / InsideCode
            </p>

            <nav
              aria-label="Navigasi mobile"
              className="flex flex-col border-t border-white/15"
            >
              {links.map((item, index) => (
                <div
                  key={item.label}
                  className="border-b border-white/15 py-5"
                >
                  <p className="mono-label mb-2 flex items-baseline gap-3 text-lime">
                    <span className="font-mono text-label tracking-[0.12em]">
                      {String(index + 1).padStart(2, "0")}.
                    </span>
                    {item.label}
                  </p>
                  {item.children ? (
                    <ul>
                      {item.children.map((child) => (
                        <li key={`${item.label}-${child.label}`}>
                          <a
                            href={child.href}
                            onClick={() => setMenuOpen(false)}
                            className={cn(
                              "group flex items-baseline justify-between gap-4 py-1.5 text-[clamp(1.25rem,5.5vw,1.75rem)] font-semibold leading-[1.1] tracking-[-0.04em] transition-colors",
                              child.active
                                ? "text-lime"
                                : "text-white hover:text-lime",
                            )}
                          >
                            <span className="min-w-0 break-words">
                              {child.label}
                            </span>
                            <span className="shrink-0 font-mono text-xs text-white/45 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime">
                              ↗
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "group flex items-baseline justify-between gap-4 py-1.5 text-[clamp(1.25rem,5.5vw,1.75rem)] font-semibold leading-[1.1] tracking-[-0.04em] transition-colors",
                        item.active
                          ? "text-lime"
                          : "text-white hover:text-lime",
                      )}
                    >
                      <span className="min-w-0 break-words">
                        Semua Proyek
                      </span>
                      <span className="shrink-0 font-mono text-xs text-white/45 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-lime">
                        ↗
                      </span>
                    </a>
                  )}
                </div>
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