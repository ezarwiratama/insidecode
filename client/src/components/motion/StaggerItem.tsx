"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { EDITORIAL_EASE } from "./config";

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  hoverLift?: boolean;
}

export function StaggerItem({
  children,
  className,
  hoverLift = false,
}: StaggerItemProps) {
  return (
    <motion.div
      className={cn(hoverLift && "h-full", className)}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.8,
            ease: EDITORIAL_EASE,
          },
        },
      }}
      whileHover={
        hoverLift
          ? {
              y: -4,
              transition: {
                duration: 0.35,
                ease: EDITORIAL_EASE,
              },
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
