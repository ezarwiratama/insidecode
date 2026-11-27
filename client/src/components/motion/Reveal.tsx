"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { EDITORIAL_EASE, VIEWPORT } from "./config";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
  immediate?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  x = 0,
  duration = 0.8,
  immediate = false,
}: RevealProps) {
  const hidden = { opacity: 0, y, x };
  const visible = {
    opacity: 1,
    y: 0,
    x: 0,
    transition: {
      duration,
      delay,
      ease: EDITORIAL_EASE,
    },
  };

  return (
    <motion.div
      className={cn(className)}
      initial={hidden}
      animate={immediate ? visible : undefined}
      whileInView={immediate ? undefined : visible}
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}
