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
              isDark ? "text-white/70" : "text-ink/65",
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

      <div className="mt-8 grid min-w-0 gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-10">
        <MaskedHeading
          as="h2"
          id={headingId}
          lines={titleLines}
          className={cn(
            "text-[clamp(2rem,4.4vw,4rem)] font-semibold leading-[1.05] tracking-[-0.05em] lg:col-span-8",
            isDark ? "text-white" : "text-ink",
            titleClassName,
          )}
        />
        {aside ? (
          <Reveal delay={0.2} className="min-w-0 lg:col-span-4 lg:pb-1">
            <div
              className={cn(
                "max-w-sm text-sm leading-[1.7] text-pretty lg:ml-auto",
                isDark ? "text-white/75" : "text-ink/65",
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
