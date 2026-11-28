import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";

const stats = [
  {
    index: "01",
    from: 5,
    prefix: "5–",
    to: 14,
    suffix: " Hari",
    // TODO: replace with real data
    label: "Waktu pengerjaan terukur, bukan estimasi kabur.",
  },
  {
    index: "02",
    from: 0,
    to: 100,
    suffix: "%",
    // TODO: replace with real data
    label: "Source code dan domain sepenuhnya milik klien.",
  },
  {
    index: "03",
    from: 0,
    to: 3,
    suffix: " Lini",
    // TODO: replace with real data
    label: "Web UMKM, custom system, dan dashboard IoT.",
  },
];

export function StatStripSection() {
  return (
    <section
      aria-label="Inside Code dalam angka"
      className="relative border-b border-white/15 bg-ink text-white"
    >
      <div className="container-editorial">
        <div className="grid divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.index}
              delay={index * 0.08}
              y={12}
              className="min-w-0"
            >
              <div
                className={[
                  "flex h-full min-w-0 flex-col gap-3 py-8 sm:py-10",
                  index > 0 ? "sm:pl-6 lg:pl-8" : "",
                  index < stats.length - 1 ? "sm:pr-6 lg:pr-8" : "",
                ].join(" ")}
              >
                <p className="mono-label flex items-center gap-2 text-white/45">
                  <span className="text-lime">{stat.index}</span>
                  / Angka
                </p>
                <p className="font-mono text-[clamp(2rem,4.4vw,3.2rem)] font-medium leading-[1.05] tracking-[-0.06em] tabular-nums">
                  <CountUp
                    to={stat.to}
                    from={stat.from}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="max-w-[26ch] text-[13px] leading-[1.6] text-white/60 text-pretty">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
