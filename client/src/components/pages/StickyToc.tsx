"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export interface TocItem {
  id: string;
  index: string;
  label: string;
}

export function StickyToc({
  items,
  label = "Daftar isi",
}: {
  items: TocItem[];
  label?: string;
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const key = items.map((item) => item.id).join("|");

  useEffect(() => {
    const ids = key.split("|");

    const onScroll = () => {
      let current = ids[0];

      for (const id of ids) {
        const element = document.getElementById(id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= 160) {
          current = id;
        }
      }

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key]);

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-28">
        <p className="mono-label flex items-center gap-3 text-ink/55">
          <span className="h-1.5 w-1.5 bg-royal" />
          {label}
        </p>

        <nav aria-label={label} className="mt-5 border-t border-ink/15">
          {items.map((item) => {
            const isActive = active === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "group flex items-baseline gap-3 border-b border-ink/10 py-2.5 text-[12px] leading-[1.5] transition-colors",
                  isActive
                    ? "text-ink"
                    : "text-ink/50 hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "shrink-0 font-mono text-[9px] tracking-[0.1em] transition-colors",
                    isActive ? "text-royal" : "text-ink/30",
                  )}
                >
                  {item.index}
                </span>
                <span className="min-w-0">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <p className="mt-6 max-w-[220px] text-[11px] leading-[1.6] text-ink/40">
          Tulisan ini disusun dari pertanyaan yang kami terima saat
          merancang website dan sistem untuk klien.
        </p>
      </div>
    </aside>
  );
}
