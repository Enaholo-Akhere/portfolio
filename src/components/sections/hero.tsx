import type { CSSProperties } from "react";
import { profile } from "@/lib/data";
import { GradientText } from "@/components/ui/gradient-text";
import { ShimmerText } from "@/components/ui/shimmer-text";
import { Meteors } from "@/components/ui/meteors";
import { PerspectiveGrid } from "@/components/ui/perspective-grid";
import { ShimmerLink } from "@/components/ui/shimmer-link";
import {
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MapPinIcon,
} from "@/components/icons";

const d = (s: number) => ({ "--delay": `${s}s` }) as CSSProperties;

const Hero = () => {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-28"
    >
      <PerspectiveGrid className="-z-10" />
      <Meteors number={12} />
      <div
        aria-hidden="true"
        className="absolute top-[-20%] left-1/2 -z-10 h-[38rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(124_58_237/0.25),transparent)]"
      />

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="enter" style={d(0)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm">
            <span className="relative flex size-2">
              <span className="animate-pulse-ring absolute inline-flex size-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <ShimmerText>Frontend Consultant · Sydani Group</ShimmerText>
          </span>
        </div>

        <h1
          id="hero-title"
          className="mt-7 max-w-4xl text-[clamp(2.6rem,7.5vw,5.75rem)] leading-[1.02] font-semibold tracking-tighter text-balance"
        >
          Hi, I’m <GradientText>Enaholo</GradientText>.
          <span className="block text-zinc-300">
            I build products end to end: web, mobile and backend.
          </span>
        </h1>

        <p
          className="enter mt-7 max-w-2xl text-lg leading-relaxed text-zinc-300 text-pretty"
          style={d(0.15)}
        >
          {profile.role} with 7+ years shipping React and Next.js frontends,
          React Native apps, and Node.js APIs on PostgreSQL and MongoDB — from
          real-time healthcare platforms to Nigeria’s national emergency medical
          services system.
        </p>

        <div
          className="enter mt-9 flex flex-wrap items-center gap-3"
          style={d(0.3)}
        >
          <ShimmerLink href="#contact">
            Let’s work together
            <ArrowUpRightIcon
              width={16}
              height={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </ShimmerLink>
          <a
            href="#experience"
            className="inline-flex items-center rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/5"
          >
            View experience
          </a>
        </div>

        <div
          className="enter mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-300"
          style={d(0.45)}
        >
          <span className="inline-flex items-center gap-2">
            <MapPinIcon width={16} height={16} />
            {profile.location}
          </span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-white"
          >
            <GitHubIcon width={16} height={16} />
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-white"
          >
            <LinkedInIcon width={16} height={16} />
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
