import { projects, type Project } from "@/lib/data";
import { GlowBorder } from "@/components/ui/glow-border";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { ArrowUpRightIcon } from "@/components/icons";
import { SectionHeading } from "./section-heading";

function Meta({ project }: { project: Project }) {
  if (!project.url && !project.status && !project.privateCode) return null;
  return (
    <div className="mt-7 flex flex-wrap items-center gap-2.5">
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
        >
          Visit site <ArrowUpRightIcon width={14} height={14} />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : null}
      {project.status ? (
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-sm text-emerald-300">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-400" />
          {project.status}
        </span>
      ) : null}
      {project.privateCode ? (
        <span className="rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-zinc-300">Private codebase</span>
      ) : null}
    </div>
  );
}

function Details({ project }: { project: Project }) {
  return (
    <div className="flex flex-col">
      <p className="font-mono text-xs tracking-[0.2em] text-sky-300 uppercase">{project.tagline}</p>
      <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{project.name}</h3>
      {project.role ? (
        <p className="mt-2 text-sm text-zinc-300">
          <span className="text-zinc-400">Role:</span> {project.role}
        </p>
      ) : null}
      <ul className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-zinc-300">
        {project.points.map((p) => (
          <li key={p} className="flex gap-3">
            <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-violet-300" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
      <ul aria-label={`${project.name} tech stack`} className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((t) => (
          <li key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200">
            {t}
          </li>
        ))}
      </ul>
      <Meta project={project} />
    </div>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.screenshots?.length);
  const others = projects.filter((p) => !p.screenshots?.length);

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading
        id="projects-title"
        eyebrow="Selected work"
        title="Projects I’ve built end to end."
        description="A few things I’ve designed and built, from real-time healthcare to food delivery."
      />

      <div className="space-y-6">
        {featured.map((project, i) => (
          <SpotlightCard key={project.name} className="reveal group p-6 sm:p-9">
            {i === 0 ? <GlowBorder duration={12} /> : null}
            <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-12">
              <Details project={project} />
              <BrowserFrame shots={project.screenshots!} className={i % 2 === 1 ? "lg:order-first" : undefined} />
            </div>
          </SpotlightCard>
        ))}

        {others.map((project) => (
          <SpotlightCard key={project.name} className="reveal p-6 sm:p-9">
            <Details project={project} />
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
