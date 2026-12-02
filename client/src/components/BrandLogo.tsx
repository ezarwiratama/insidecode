import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Source image is 640×599 (1.068:1). The mark already contains the
 * "inside code" wordmark, so it is shown alone — no adjacent text.
 */
const LOGO_RATIO = 640 / 599;

export type BrandLogoVariant = "auto" | "light" | "dark";

interface BrandLogoProps {
  /** auto resolves to the light-cutout variant; the navbar passes an explicit variant. */
  variant?: BrandLogoVariant;
  /** Rendered height in px. Navbar 28–32, footer 36–40. */
  height?: number;
  priority?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "auto",
  height = 30,
  priority = false,
  className,
}: BrandLogoProps) {
  const resolved = variant === "dark" ? "dark" : "light";
  const src =
    resolved === "dark"
      ? "/insidecode_logo-dark.png"
      : "/insidecode_logo-light.png";

  return (
    <span
      className={cn("inline-flex shrink-0 items-center", className)}
      style={{ height }}
    >
      <Image
        src={src}
        alt="Inside Code"
        width={Math.round(640 * (height / 599))}
        height={height}
        priority={priority}
        unoptimized
        className="h-full w-auto select-none object-contain"
        style={{ height, width: "auto" }}
      />
    </span>
  );
}

/**
 * Legacy typographic wordmark, kept as an unused fallback.
 * Brand is written "Inside Code" in running text; only the logo uses
 * the lowercase "inside code." treatment.
 */
export function BrandWordmark({
  onDark = false,
  className,
}: {
  onDark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[21px] font-extrabold leading-none tracking-[-0.055em] sm:text-[23px]",
        onDark ? "text-white" : "text-ink",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "mt-[1px] inline-block h-[9px] w-[9px] shrink-0",
          onDark ? "bg-lime" : "bg-royal",
        )}
      />
      <span>
        inside code
        <span className={onDark ? "text-lime" : "text-royal"}>.</span>
      </span>
    </span>
  );
}
