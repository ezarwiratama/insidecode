"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { HairlineDivider } from "@/components/motion/HairlineDivider";
import { EDITORIAL_EASE } from "@/components/motion/config";
import { cn } from "@/lib/cn";

export interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

export function FaqAccordion({
  items,
  idPrefix = "faq",
}: {
  items: FaqItem[];
  idPrefix?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mt-12 border-t border-ink/15 lg:mt-16">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `${idPrefix}-trigger-${item.index}`;
        const panelId = `${idPrefix}-panel-${item.index}`;

        return (
          <div key={item.index}>
            <button
              type="button"
              id={triggerId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="group grid w-full grid-cols-[2.25rem_1fr_2.5rem] items-baseline gap-x-4 py-5 text-left sm:grid-cols-[3.5rem_1fr_2.75rem] sm:gap-x-6 lg:py-6"
            >
              <span
                className={cn(
                  "font-mono text-label leading-none tracking-[0.12em] transition-colors duration-300",
                  isOpen ? "text-royal" : "text-ink/50",
                )}
              >
                {item.index} /
              </span>

              <span className="min-w-0">
                <span className="block break-words text-[clamp(1.02rem,1.9vw,1.35rem)] font-semibold leading-[1.25] tracking-[-0.03em] text-ink transition-transform duration-500 group-hover:translate-x-1">
                  {item.question}
                </span>
              </span>

              <span
                aria-hidden="true"
                className={cn(
                  "ml-auto flex h-8 w-8 shrink-0 items-center justify-center self-center border transition-colors duration-300 sm:h-9 sm:w-9",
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
                  <Plus size={15} strokeWidth={1.5} />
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
                    height: { duration: 0.5, ease: EDITORIAL_EASE },
                    opacity: { duration: 0.3, ease: EDITORIAL_EASE },
                  }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-6 text-body leading-[1.65] text-ink/70 text-pretty sm:pl-[4.5rem]">
                    {item.answer}
                  </p>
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
