import { MaskedHeading } from "@/components/motion/MaskedHeading";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

interface PageHeroProps {
  index: string;
  label: string;
  title: React.ReactNode[];
  intro?: React.ReactNode;
  meta?: { label: string; value: string }[];
  actions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Dark editorial hero shared by every inner page. The dark surface keeps the
 * transparent-at-top Navbar legible, matching the homepage's visual language.
 */
export function PageHero({
  index,
  label,
  title,
  intro,
  meta,
  actions,
  children,
  className,
}: PageHeroProps) {
  return (
    <section data-theme="ink"
      className={cn(
        "relative isolate overflow-hidden bg-ink text-white",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_85%_at_50%_-10%,#0B1A5C_0%,rgba(47,91,255,0.16)_38%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid opacity-[0.22]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18%] top-[-40%] h-[85%] w-[55%] rounded-full border border-royal/25"
      />

      <div className="container-editorial relative pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-44">
        <Reveal immediate y={8} delay={0.04}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-white/15 py-3">
            <p className="mono-label flex items-center gap-3 text-white/65">
              <span className="text-lime">{index} /</span>
              {label}
            </p>
            <p className="mono-label text-white/40">Inside Code — ID</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="min-w-0 lg:col-span-8">
            <MaskedHeading
              as="h1"
              immediate
              delay={0.1}
              lines={title}
              className="max-w-[15ch] text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.055em]"
            />
          </div>

          <div className="min-w-0 lg:col-span-4 lg:pb-2">
            {intro ? (
              <Reveal delay={0.2}>
                <div className="max-w-md text-[15px] leading-[1.75] text-white/70 text-pretty lg:ml-auto">
                  {intro}
                </div>
              </Reveal>
            ) : null}

            {actions ? (
              <Reveal delay={0.28}>
                <div className="mt-7 flex flex-wrap items-center gap-3 lg:justify-end">
                  {actions}
                </div>
              </Reveal>
            ) : null}
          </div>
        </div>

        {meta && meta.length > 0 ? (
          <Reveal delay={0.32}>
            <dl className="mt-12 grid grid-cols-2 border-t border-white/15 pt-5 sm:grid-cols-4 lg:mt-16">
              {meta.map((item) => (
                <div
                  key={item.label}
                  className="min-w-0 border-white/10 py-2 [&:not(:last-child)]:pr-4 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-5"
                >
                  <dt className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 break-words text-[13px] leading-[1.45] text-white/80">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ) : null}

        {children}
      </div>
    </section>
  );
}
