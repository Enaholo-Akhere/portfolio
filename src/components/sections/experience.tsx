import { experience } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { BorderBeam } from "@/components/ui/border-beam";
import { SectionHeading } from "./section-heading";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading
        id="experience-title"
        eyebrow="Experience"
        title="Seven years of shipping."
        description="From biometric e-ID systems to a federal emergency-medical platform — the roles that shaped how I build."
      />

      <ol className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-10">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="reveal relative">
            <span
              aria-hidden="true"
              className={
                "absolute top-8 -left-[29px] size-2.5 rounded-full ring-4 ring-background sm:-left-[45px] " +
                (job.current ? "bg-emerald-400" : "bg-zinc-500")
              }
            />
            <SpotlightCard className="p-6 sm:p-8">
              {job.current ? <BorderBeam duration={10} /> : null}
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  {job.role} <span className="text-violet-300">· {job.company}</span>
                </h3>
                <p className="shrink-0 font-mono text-xs text-zinc-300">
                  {job.current ? (
                    <span className="mr-2 rounded-full bg-emerald-400/10 px-2 py-0.5 text-emerald-300">Now</span>
                  ) : null}
                  <time>{job.period}</time>
                </p>
              </div>
              <p className="mt-1 text-sm text-zinc-400">{job.location}</p>
              <ul className="mt-5 space-y-2.5 text-[0.95rem] leading-relaxed text-zinc-300">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-sky-300" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </li>
        ))}
      </ol>
    </section>
  );
}
