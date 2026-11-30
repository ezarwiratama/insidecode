"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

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
      className="relative isolate overflow-hidden border border-ink/15 bg-navy p-6 text-white sm:p-8"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: yBack }}
        className="pointer-events-none absolute -right-[14%] top-[-30%] h-[85%] w-[64%] bg-royal/30 sm:-right-[6%] lg:w-[46%]"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: yLine }}
        className="pointer-events-none absolute bottom-0 left-[38%] top-0 w-px bg-lime/30"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: yFront }}
        className="pointer-events-none absolute -bottom-[24%] -left-[4%] h-[52%] w-[36%] border border-lime/25 sm:w-[26%]"
      />

      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-4">
          <p className="mono-label flex items-center gap-3 text-white/70">
            <span className="h-1.5 w-1.5 bg-lime" />
            Studio / Semarang
          </p>
          <p className="mono-label text-white/50">
            Gbr. 00 / Pendekatan
          </p>
        </div>

        <div className="mt-8 grid min-w-0 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] italic leading-[1.2] text-white">
              “Alat yang baik tidak berteriak. Ia bekerja, lalu menghilang di
              balik hasilnya.”
            </p>
            <p className="mt-5 max-w-[320px] text-secondary leading-[1.65] text-white/70 text-pretty">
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
                <span className="mono-label text-white/50">
                  inside-code / approach.ts
                </span>
              </div>

              <div className="overflow-x-auto p-4 sm:p-5">
                <pre className="min-w-[300px] font-mono text-[12px] leading-[1.9] text-white/80 sm:text-[13px]">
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
                    <span className="text-lime">&quot;terukur&quot;</span>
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
