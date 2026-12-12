import { projects } from "@/lib/data";
import { GlowBorder } from "@/components/ui/glow-border";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { SectionHeading } from "./section-heading";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading
        id="projects-title"
        eyebrow="Selected work"
        title="Projects I’ve built end to end."
        description="Full-stack products where I owned the architecture, the real-time layer and the payments."
      />

      <div className="grid gap-5 lg:grid-cols-5">
        {projects.map((project, i) => (
          <SpotlightCard
            key={project.name}
            className={"reveal flex flex-col p-7 sm:p-9 " + (i === 0 ? "lg:col-span-3" : "lg:col-span-2")}
          >
            {i === 0 ? <GlowBorder borderWidth={1} duration={12} /> : null}
            <p className="font-mono text-xs tracking-[0.2em] text-sky-300 uppercase">{project.tagline}</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{project.name}</h3>
            <ul className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-zinc-300">
              {project.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-violet-300" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <ul aria-label={`${project.name} tech stack`} className="mt-auto flex flex-wrap gap-2 pt-7">
              {project.stack.map((t) => (
                <li key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
                  {t}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
