import type { CSSProperties } from "react";

// Meteor shower. Positions come from a seeded PRNG at build time, so the
// markup is static and the same on every load.
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function Meteors({ number = 14, angle = 215, seed = 7 }: { number?: number; angle?: number; seed?: number }) {
  const rand = seeded(seed);
  const meteors = Array.from({ length: number }, () => ({
    "--angle": `${-angle}deg`,
    top: "-5%",
    left: `${Math.floor(rand() * 100)}%`,
    animationDelay: `${(rand() * 6 + 0.2).toFixed(2)}s`,
    animationDuration: `${Math.floor(rand() * 8 + 3)}s`,
  }));

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {meteors.map((style, i) => (
        <span
          key={i}
          style={style as CSSProperties}
          className="animate-meteor absolute size-0.5 rotate-(--angle) rounded-full bg-zinc-400 shadow-[0_0_0_1px_#ffffff10] motion-reduce:hidden"
        >
          <span className="absolute top-1/2 -z-10 h-px w-14 -translate-y-1/2 bg-linear-to-r from-zinc-400 to-transparent" />
        </span>
      ))}
    </div>
  );
}
