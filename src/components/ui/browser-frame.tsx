import type { Screenshot } from "@/lib/data";
import { cn } from "@/lib/utils";

const SIZES = "(min-width: 1024px) 560px, (min-width: 640px) 80vw, 92vw";

function Shot({ shot, className }: { shot: Screenshot; className?: string }) {
  const set = (ext: string) => `/projects/${shot.src}-800.${ext} 800w, /projects/${shot.src}-1280.${ext} 1280w`;
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={SIZES} />
      <source type="image/webp" srcSet={set("webp")} sizes={SIZES} />
      <img
        src={`/projects/${shot.src}-800.webp`}
        alt={shot.alt}
        width={1280}
        height={800}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
    </picture>
  );
}

// Screenshots in a minimal browser window. With two shots, the second one
// cross-fades in and out (opacity only), so both get seen without any JS.
export function BrowserFrame({ shots, className }: { shots: Screenshot[]; className?: string }) {
  const [first, second] = shots;
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-2xl shadow-black/40",
        "transition-transform duration-500 group-hover:-translate-y-1",
        className,
      )}
    >
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-white/5 px-3.5 py-2.5">
        <span className="size-2.5 rounded-full bg-zinc-700" />
        <span className="size-2.5 rounded-full bg-zinc-700" />
        <span className="size-2.5 rounded-full bg-zinc-700" />
      </div>
      <div className="relative">
        <Shot shot={first} />
        {second ? <Shot shot={second} className="animate-crossfade absolute inset-0" /> : null}
      </div>
    </figure>
  );
}
