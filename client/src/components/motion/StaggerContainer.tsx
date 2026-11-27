"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { EDITORIAL_EASE, VIEWPORT } from "./config";

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}

export function StaggerContainer({
  children,
  className,
  delay = 0,
  stagger = 0.1,
  immediate = false,
}: StaggerContainerProps) {
  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      animate={immediate ? "visible" : undefined}
      whileInView={immediate ? undefined : "visible"}
      viewport={VIEWPORT}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
