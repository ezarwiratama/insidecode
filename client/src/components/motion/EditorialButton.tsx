"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { EDITORIAL_EASE } from "./config";

type ButtonVariant =
  | "lime"
  | "outline-light"
  | "outline-dark"
  | "royal"
  | "ink";

type ButtonSize = "sm" | "md" | "lg" | "xl";

interface EditorialButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  external?: boolean;
  showArrow?: boolean;
  ariaLabel?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  lime: "border-lime bg-lime text-ink",
  "outline-light": "border-white/30 text-white",
  "outline-dark": "border-ink/25 text-ink",
  royal: "border-royal bg-royal text-white",
  ink: "border-ink bg-ink text-white",
};

const labelHoverClasses: Record<ButtonVariant, string> = {
  lime: "group-hover:text-white group-focus-visible:text-white",
  "outline-light":
    "group-hover:text-ink group-focus-visible:text-ink",
  "outline-dark":
    "group-hover:text-white group-focus-visible:text-white",
  royal:
    "group-hover:text-ink group-focus-visible:text-ink",
  ink: "group-hover:text-ink group-focus-visible:text-ink",
};

const fillClasses: Record<ButtonVariant, string> = {
  lime: "bg-ink",
  "outline-light": "bg-lime",
  "outline-dark": "bg-ink",
  royal: "bg-lime",
  ink: "bg-lime",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-[10px]",
  md: "px-5 py-3.5 text-[10px] sm:text-[11px]",
  lg: "px-6 py-4 text-[11px]",
  xl: "px-6 py-4 text-[clamp(0.8125rem,0.78rem+0.15vw,0.875rem)]",
};

export function EditorialButton({
  children,
  href,
  onClick,
  variant = "lime",
  size = "md",
  className,
  type = "button",
  disabled = false,
  external = false,
  showArrow = true,
  ariaLabel,
}: EditorialButtonProps) {
  const classes = cn(
    "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-sm border font-mono font-medium uppercase tracking-[0.12em] transition-colors duration-300",
    variantClasses[variant],
    sizeClasses[size],
    disabled && "pointer-events-none opacity-50",
    className,
  );

  const content = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 z-0 translate-x-[-101%] transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:translate-x-0 group-focus-visible:translate-x-0",
          fillClasses[variant],
        )}
      />
      <span
        className={cn(
          "relative z-10 flex items-center gap-3 transition-colors duration-300",
          labelHoverClasses[variant],
        )}
      >
        <span>{children}</span>
        {showArrow ? (
          <motion.span
            className="inline-flex"
            variants={{
              rest: { x: 0, y: 0 },
              hover: { x: 3, y: -3 },
            }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          >
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </motion.span>
        ) : null}
      </span>
    </>
  );

  const motionProps = {
    className: classes,
    initial: "rest" as const,
    whileHover: disabled ? undefined : ("hover" as const),
    whileFocus: disabled ? undefined : ("hover" as const),
    whileTap: disabled ? undefined : { scale: 0.99 },
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <motion.a
        {...motionProps}
        href={href}
        onClick={onClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </motion.button>
  );
}
