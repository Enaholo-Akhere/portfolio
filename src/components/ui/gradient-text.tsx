import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Two stacked gradient copies of the text; the top one fades in and out.
// Animating opacity (not background-position) keeps it off the main thread.
export function GradientText({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("relative inline-grid", className)}>
      <span className="col-start-1 row-start-1 bg-linear-135 from-violet-400 via-sky-400 to-pink-400 bg-clip-text text-transparent">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="animate-gradient-fade col-start-1 row-start-1 bg-linear-135 from-pink-400 via-violet-400 to-sky-300 bg-clip-text text-transparent"
      >
        {children}
      </span>
    </span>
  );
}
