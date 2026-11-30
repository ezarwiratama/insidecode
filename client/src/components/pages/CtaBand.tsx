import { EditorialButton } from "@/components/motion/EditorialButton";
import { cn } from "@/lib/cn";

interface CtaBandProps {
  index?: string;
  label?: string;
  title: React.ReactNode;
  copy: React.ReactNode;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  theme?: "dark" | "light";
  className?: string;
}

export function CtaBand({
  index = "09",
  label = "Langkah berikutnya",
  title,
  copy,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  theme = "dark",
  className,
}: CtaBandProps) {
  const isDark = theme === "dark";

  return (
    <section data-theme="ink"
      className={cn(
        "relative overflow-hidden border-t",
        isDark
          ? "border-white/15 bg-ink text-white"
          : "border-ink/15 bg-white text-ink",
        className,
      )}
    >
      {isDark ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_120%_at_10%_0%,rgba(11,26,92,0.75),transparent_70%)]"
        />
      ) : null}

      <div className="container-editorial relative py-16 md:py-24">
        <div
          className={cn(
            "flex flex-col gap-4 border-t pt-4 sm:flex-row sm:items-center sm:justify-between",
            isDark ? "border-white/15" : "border-ink/15",
          )}
        >
          <p
            className={cn(
              "mono-label flex items-center gap-3",
              isDark ? "text-white/60" : "text-ink/55",
            )}
          >
            <span className={isDark ? "text-lime" : "text-royal"}>
              {index} /
            </span>
            {label}
          </p>
          <p
            className={cn(
              "mono-label",
              isDark ? "text-white/35" : "text-ink/35",
            )}
          >
            Semarang, ID
          </p>
        </div>

        <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 className="max-w-[18ch] text-[clamp(1.9rem,4vw,3.6rem)] font-semibold leading-[1.03] tracking-[-0.045em] lg:col-span-7">
            {title}
          </h2>
          <div className="lg:col-span-5">
            <div
              className={cn(
                "max-w-md text-sm leading-[1.75] text-pretty lg:ml-auto",
                isDark ? "text-white/65" : "text-ink/65",
              )}
            >
              {copy}
            </div>
            <div className="mt-7 flex flex-wrap gap-3 lg:justify-end">
              <EditorialButton
                href={primaryHref}
                variant={isDark ? "lime" : "royal"}
                size="md"
              >
                {primaryLabel}
              </EditorialButton>
              {secondaryHref && secondaryLabel ? (
                <EditorialButton
                  href={secondaryHref}
                  variant={isDark ? "outline-light" : "outline-dark"}
                  size="md"
                >
                  {secondaryLabel}
                </EditorialButton>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
