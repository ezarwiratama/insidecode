"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import CountUp from "@/components/reactbits/CountUp/CountUp";

const stats = [
  { to: 3, suffix: "", label: "Proyek terpilih" },
  { to: 14, suffix: "", label: "Hari rata-rata" },
];

export function ParallaxEditorialPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yBack = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const yFront = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const yLine = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);

  return (
    <div
      ref={ref}
      className="relative isolate overflow-hidden border border-ink/15 bg-navy text-white"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: yBack }}
        className="pointer-events-none absolute -right-[14%] top-[-30%] h-[85%] w-[64%] bg-royal/80 sm:-right-[6%] lg:w-[46%]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: yLine }}
        className="pointer-events-none absolute bottom-0 left-[38%] top-0 w-px bg-lime/40"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: yFront }}
        className="pointer-events-none absolute -bottom-[24%] -left-[4%] h-[52%] w-[36%] border border-lime/30 sm:w-[26%]"
      />

      <div className="relative flex min-h-[420px] flex-col justify-between px-5 py-6 sm:px-8 sm:py-8 lg:min-h-[500px] lg:px-10 lg:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-4">
          <p className="mono-label flex items-center gap-3 text-white/70">
            <span className="h-1.5 w-1.5 bg-lime" />
            Studio / 2024—2026
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/45">
            Gbr. 00 / Filosofi
          </p>
        </div>

        <div className="grid min-w-0 gap-10 py-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:py-14">
          <div className="min-w-0 lg:col-span-5">
            <div className="flex flex-wrap gap-x-10 gap-y-6 border-b border-white/20 pb-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-[clamp(2.4rem,4vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.05em] text-lime"
                    aria-label={`${stat.to} ${stat.label}`}
                  >
                    <CountUp
                      to={stat.to}
                      duration={1.6}
                      className="tabular-nums"
                    />
                    {stat.suffix}
                  </p>
                  <p className="mt-1 text-xs text-white/65">{stat.label}</p>
                </div>
              ))}
              <div>
                <p className="text-[clamp(2.4rem,4vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.05em] text-white">
                  100<span className="text-white/50">%</span>
                </p>
                <p className="mt-1 text-xs text-white/65">Custom</p>
              </div>
            </div>
            <p className="mt-6 max-w-[320px] text-sm leading-[1.7] text-white/70 text-pretty">
              Rapi sejak awal, mudah dirawat setelah rilis.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="border border-white/25 bg-ink/95">
              <div className="flex items-center justify-between border-b border-white/15 px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-royal" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                </div>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/40">
                  inside-code / approach.ts
                </span>
              </div>

              <div className="overflow-x-auto p-4 sm:p-5 lg:p-6">
                <pre className="min-w-[300px] font-mono text-[11px] leading-[1.9] text-white/80 sm:text-[12px]">
                  <code>
                    <span className="text-white/30">01</span>
                    {"  "}
                    <span className="text-royal">const</span>{" "}
                    <span className="text-white">inside</span>
                    <span className="text-white/45"> = {"{"}</span>
                    {"\n"}
                    <span className="text-white/30">02</span>
                    {"    "}
                    <span className="text-white/55">fokus:</span>{" "}
                    <span className="text-lime">&quot;dampak&quot;</span>
                    <span className="text-white/45">,</span>
                    {"\n"}
                    <span className="text-white/30">03</span>
                    {"    "}
                    <span className="text-white/55">ritme:</span>{" "}
                    <span className="text-lime">&quot;5–14 hari&quot;</span>
                    <span className="text-white/45">,</span>
                    {"\n"}
                    <span className="text-white/30">04</span>
                    {"    "}
                    <span className="text-white/55">hasil:</span>{" "}
                    <span className="text-lime">&quot;siap tumbuh&quot;</span>
                    <span className="text-white/45">,</span>
                    {"\n"}
                    <span className="text-white/30">05</span>
                    <span className="text-white/45">{"};"}</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
