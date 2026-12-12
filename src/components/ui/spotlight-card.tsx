import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

// Card with a border glow that follows the cursor. Styles are in .spotlight
// (globals.css); the cursor position comes from spotlight.tsx.
export function SpotlightCard({ className, children, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div className={cn("spotlight relative isolate rounded-2xl", className)} {...props}>
      {children}
    </div>
  );
}
