import { cn } from "@/lib/cn";

interface BrandLogoProps {
  onDark?: boolean;
  className?: string;
}

export function BrandLogo({ onDark = false, className }: BrandLogoProps) {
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
        InsideCode
        <span className={onDark ? "text-lime" : "text-royal"}>.</span>
      </span>
    </span>
  );
}
