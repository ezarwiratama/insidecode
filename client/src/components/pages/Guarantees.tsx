import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/motion/Reveal";

const guarantees = [
  {
    title: "Full source code",
    copy: "Seluruh kode diserahkan. Kamu bebas pindah developer atau hosting kapan saja.",
  },
  {
    title: "Deploy sampai online",
    // TODO: who pays the domain fee?
    copy: "Website dipasang di domain-mu. Sudah termasuk di paket Starter.",
  },
  {
    title: "Pendampingan 30 hari",
    copy: "Ada error atau bug setelah launching? Kami bantu perbaiki selama 30 hari.",
  },
  {
    title: "Manual book",
    copy: "Panduan tertulis untuk mengelola website-mu sendiri.",
  },
];

export function Guarantees({
  tone = "light",
  label = "Berlaku di semua paket",
  className,
}: {
  tone?: "light" | "dark";
  label?: string;
  className?: string;
}) {
  const isLight = tone === "light";

  return (
    <Reveal className={className}>
      <div
        className={cn(
          "flex flex-col gap-3 border-y py-4 sm:flex-row sm:items-center sm:justify-between",
          isLight ? "border-ink/15" : "border-white/15",
        )}
      >
        <p
          className={cn(
            "mono-label flex items-center gap-2.5",
            isLight ? "text-ink" : "text-white",
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 shrink-0",
              isLight ? "bg-royal" : "bg-lime",
            )}
          />
          {label}
        </p>
      </div>

      <ul className="grid gap-x-8 gap-y-5 pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {guarantees.map((guarantee) => (
          <li key={guarantee.title} className="flex min-w-0 items-start gap-2.5">
            <Check
              size={13}
              strokeWidth={2.4}
              className={cn(
                "mt-[3px] shrink-0",
                isLight ? "text-royal" : "text-lime",
              )}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p
                className={cn(
                  "text-[13.5px] font-semibold leading-[1.35] tracking-[-0.01em]",
                  isLight ? "text-ink" : "text-white",
                )}
              >
                {guarantee.title}
              </p>
              <p
                className={cn(
                  "mt-1 text-[12.5px] leading-[1.6] text-pretty",
                  isLight ? "text-ink/60" : "text-white/60",
                )}
              >
                {guarantee.copy}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
