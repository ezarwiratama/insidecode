"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { EDITORIAL_EASE, VIEWPORT } from "./config";

interface HairlineDividerProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export function HairlineDivider({
  orientation = "horizontal",
  className,
  immediate = false,
  delay = 0,
}: HairlineDividerProps) {
  const isHorizontal = orientation === "horizontal";

  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        isHorizontal ? "h-px w-full" : "h-full w-px",
        className,
      )}
      style={{
        transformOrigin: isHorizontal
          ? "left center"
          : "center top",
      }}
      initial={
        isHorizontal ? { scaleX: 0 } : { scaleY: 0 }
      }
      animate={
        immediate
          ? isHorizontal
            ? { scaleX: 1 }
            : { scaleY: 1 }
          : undefined
      }
      whileInView={
        immediate
          ? undefined
          : isHorizontal
            ? { scaleX: 1 }
            : { scaleY: 1 }
      }
      viewport={VIEWPORT}
      transition={{
        duration: 1.1,
        delay,
        ease: EDITORIAL_EASE,
      }}
    />
  );
}
