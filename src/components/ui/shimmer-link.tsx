import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

// Pill link with a light band sweeping across it (transform only).
export function ShimmerLink({ className, children, ...props }: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      className={cn(
        "group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium text-white",
        "bg-linear-to-r from-indigo-950 via-violet-900 to-indigo-950 shadow-[inset_0_-8px_10px_#ffffff1f] ring-1 ring-white/15",
        "transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className="animate-shimmer-sweep absolute inset-y-0 -left-1/2 -z-10 w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/25 to-transparent"
      />
      {children}
    </a>
  );
}
