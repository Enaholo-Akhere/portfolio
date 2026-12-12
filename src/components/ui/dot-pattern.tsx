import { cn } from "@/lib/utils";

// Dot grid background as a single repeating gradient.
export function DotPattern({ className, size = 18 }: { className?: string; size?: number }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{
        backgroundImage: "radial-gradient(rgb(161 161 170 / 0.35) 1px, transparent 1px)",
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  );
}
