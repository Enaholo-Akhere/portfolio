import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

// Light sweep across text. It repaints, so it only runs a few times after load.
export function ShimmerText({ children, className, ...props }: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "text-zinc-300 [--shimmer-width:100px]",
        "animate-shimmer-text bg-size-[var(--shimmer-width)_100%] bg-clip-text bg-position-[0_0] bg-no-repeat",
        "bg-linear-to-r from-transparent via-white/90 via-50% to-transparent",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
