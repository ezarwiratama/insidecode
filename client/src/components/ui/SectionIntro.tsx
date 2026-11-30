import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

interface SectionIntroProps {
  index: string;
  label: string;
  titleLines: React.ReactNode[];
  aside?: React.ReactNode;
  theme?: "light" | "dark";
  className?: string;
  titleClassName?: string;
  headingId?: string;
}

export function SectionIntro({
  index,
  label,
  titleLines,
  aside,
  theme = "light",
  className,
  titleClassName,
  headingId,
}: SectionIntroProps) {
  const isDark = theme === "dark";

  return (
    <div className={cn("min-w-0", className)}>
      <Reveal>
        <div
          className={cn(
            "flex items-center justify-between gap-6 border-t pt-4",
            isDark ? "border-white/20" : "border-ink/15",
          )}
        >
          <p
            className={cn(
              "mono-label flex min-w-0 items-center gap-3",
              isDark ? "text-white/70" : "text-ink/70",
            )}
          >
            <span
              className={cn(
                "shrink-0",
                isDark ? "text-lime" : "text-royal",
              )}
            >
              {index} /
            </span>
            {label}
          </p>
          <span
            className={cn(
              "hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.12em] sm:block",
              isDark ? "text-white/40" : "text-ink/40",
            )}
          >
            Inside Code — ID
          </span>
        </div>
      </Reveal>

      <div className="mt-8 grid min-w-0 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-10">
        <MaskedHeading
          as="h2"
          id={headingId}
          lines={titleLines}
          className={cn(
            "text-heading font-semibold tracking-[-0.05em] lg:col-span-8",
            isDark ? "text-white" : "text-ink",
            titleClassName,
          )}
        />
        {aside ? (
          <Reveal delay={0.2} className="min-w-0 lg:col-span-4 lg:col-start-9">
            <div
              className={cn(
                "max-w-sm text-secondary leading-[1.65] text-pretty",
                isDark ? "text-white/70" : "text-ink/70",
              )}
            >
              {aside}
            </div>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
