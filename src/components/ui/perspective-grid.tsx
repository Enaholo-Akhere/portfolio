import { cn } from "@/lib/utils";

// Tilted grid floor for the hero. Kept small (2x the section) because a huge
// tilted layer is expensive to rasterise on phones; it loops by moving exactly
// one 60px cell.
export function PerspectiveGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden [perspective:200px] [contain:strict]", className)}
    >
      <div className="absolute inset-x-[-50%] top-[45%] bottom-[-40%] origin-top [transform:rotateX(65deg)]">
        <div className="animate-grid-cell absolute inset-x-0 top-[-60px] bottom-0 opacity-60 [background-image:linear-gradient(to_right,rgb(167_139_250/0.3)_1px,transparent_0),linear-gradient(to_bottom,rgb(167_139_250/0.3)_1px,transparent_0)] [background-size:60px_60px] motion-reduce:animate-none" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--background)_40%,transparent_75%,var(--background))]" />
    </div>
  );
}
