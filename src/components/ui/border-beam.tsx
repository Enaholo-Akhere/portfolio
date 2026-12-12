import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

// Light running around the edge of a card. A conic gradient spins inside a
// mask that only shows the border, so it's a plain transform animation.
export function BorderBeam({
  duration = 8,
  delay = 0,
  colorFrom = "#a78bfa",
  colorTo = "#38bdf8",
  borderWidth = 1,
  reverse = false,
  arc = 60,
  className,
}: {
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  borderWidth?: number;
  reverse?: boolean;
  /** Length of the beam in degrees of the sweep. */
  arc?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      // Inline on purpose: the `mask` shorthand resets mask-composite, so the
      // order matters and Tailwind doesn't guarantee it.
      style={{
        padding: borderWidth,
        WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        WebkitMaskComposite: "xor",
        mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
        maskComposite: "exclude",
      }}
    >
      <div
        className={cn(
          "animate-spin-beam absolute top-1/2 left-1/2 aspect-square w-[max(100%,100vh)] min-w-[150%] -translate-1/2",
          className,
        )}
        style={
          {
            "--beam-duration": `${duration}s`,
            animationDelay: `-${delay}s`,
            animationDirection: reverse ? "reverse" : undefined,
            backgroundImage: `conic-gradient(from 0deg, transparent 0deg, transparent ${360 - arc}deg, ${colorFrom} ${360 - arc / 2}deg, ${colorTo} 360deg)`,
          } as CSSProperties
        }
      />
    </div>
  );
}
