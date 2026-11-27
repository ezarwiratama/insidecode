"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { HairlineDivider } from "@/components/motion/HairlineDivider";
import { EDITORIAL_EASE } from "@/components/motion/config";
import { cn } from "@/lib/cn";

export interface ServiceAccordionItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export function ServiceAccordion({
  items,
}: {
  items: ServiceAccordionItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-12 border-t border-ink/15 lg:mt-16">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `service-trigger-${item.index}`;
        const panelId = `service-panel-${item.index}`;

        return (
          <div key={item.index}>
            <button
              type="button"
              id={triggerId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="group grid w-full grid-cols-[30px_1fr_40px] items-start gap-x-4 py-6 text-left sm:grid-cols-[56px_1fr_44px] sm:items-center sm:gap-x-6 lg:py-8"
            >
              <span
                className={cn(
                  "pt-1 font-mono text-[10px] tracking-[0.12em] transition-colors duration-300 sm:pt-0",
                  isOpen ? "text-royal" : "text-ink/40",
                )}
              >
                {item.index} /
              </span>

              <span className="min-w-0">
                <span className="block break-words text-[clamp(1.2rem,2.4vw,1.8rem)] font-semibold leading-[1.15] tracking-[-0.035em] text-ink transition-transform duration-500 group-hover:translate-x-1">
                  {item.title}
                </span>
                <span className="mt-1.5 block max-w-xl text-[13px] leading-[1.65] text-ink/60">
                  {item.summary}
                </span>
              </span>

              <span
                aria-hidden="true"
                className={cn(
                  "ml-auto flex h-9 w-9 shrink-0 items-center justify-center border transition-colors duration-300 sm:h-10 sm:w-10",
                  isOpen
                    ? "border-royal bg-royal text-white"
                    : "border-ink/20 text-ink group-hover:border-ink group-hover:bg-ink group-hover:text-white",
                )}
              >
                <motion.span
                  className="flex items-center justify-center"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                >
                  <Plus size={16} strokeWidth={1.5} />
                </motion.span>
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    height: {
                      duration: 0.55,
                      ease: EDITORIAL_EASE,
                    },
                    opacity: {
                      duration: 0.35,
                      ease: EDITORIAL_EASE,
                    },
                  }}
                  className="overflow-hidden"
                >
                  <div className="pb-8 sm:pl-[5rem]">
                    <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                      {item.deliverables.map((deliverable, dIndex) => (
                        <li
                          key={deliverable}
                          className="flex min-w-0 items-start gap-3 text-[13px] leading-relaxed text-ink/70"
                        >
                          <span className="mt-[7px] h-1 w-1 shrink-0 bg-royal" />
                          <span className="min-w-0 break-words">
                            <span className="mr-2 font-mono text-[8px] tracking-[0.08em] text-ink/35">
                              {String(dIndex + 1).padStart(2, "0")}
                            </span>
                            {deliverable}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <HairlineDivider className="bg-ink/15" />
          </div>
        );
      })}
    </div>
  );
}
