"use client";

import { motion } from "framer-motion";
import type { ElementType } from "react";
import { cn } from "@/lib/cn";
import { EDITORIAL_EASE, VIEWPORT } from "./config";

interface MaskedHeadingProps {
  lines: React.ReactNode[];
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  lineClassName?: string;
  delay?: number;
  immediate?: boolean;
  id?: string;
}

export function MaskedHeading({
  lines,
  as = "h2",
  className,
  lineClassName,
  delay = 0,
  immediate = false,
  id,
}: MaskedHeadingProps) {
  const Tag = as as ElementType;

  return (
    <Tag className={cn("min-w-0 break-words", className)} id={id}>
      <motion.span
        className="block"
        initial="hidden"
        animate={immediate ? "visible" : undefined}
        whileInView={immediate ? undefined : "visible"}
        viewport={VIEWPORT}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.08,
              delayChildren: delay,
            },
          },
        }}
      >
        {lines.map((line, index) => (
          <span
            key={index}
            className="block overflow-hidden pb-[0.16em] pt-[0.04em]"
          >
            <motion.span
              className={cn(
                "block min-w-0 break-words will-change-transform",
                lineClassName,
              )}
              variants={{
                hidden: { y: "100%" },
                visible: {
                  y: "0%",
                  transition: {
                    duration: 1,
                    ease: EDITORIAL_EASE,
                  },
                },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
