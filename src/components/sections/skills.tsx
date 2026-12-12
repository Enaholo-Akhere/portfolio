import { marqueeSkills, skillGroups } from "@/lib/data";
import { Marquee } from "@/components/ui/marquee";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { SectionHeading } from "./section-heading";

function Pill({ label }: { label: string }) {
  return (
    <span className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 font-mono text-sm whitespace-nowrap text-zinc-200">
      {label}
    </span>
  );
}

export function Skills() {
  const half = Math.ceil(marqueeSkills.length / 2);
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="skills-title"
          eyebrow="Toolbox"
          title="The stack I reach for."
          description="Deep in the React and Node ecosystems, comfortable across the stack from database schema to CI pipeline."
        />
      </div>

      <div
        aria-hidden="true"
        className="relative mb-14 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
      >
        <Marquee pauseOnHover className="[--duration:45s]">
          {marqueeSkills.slice(0, half).map((s) => (
            <Pill key={s} label={s} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:45s]">
          {marqueeSkills.slice(half).map((s) => (
            <Pill key={s} label={s} />
          ))}
        </Marquee>
      </div>

      <div className="mx-auto grid max-w-6xl gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <SpotlightCard key={group.label} className="reveal p-6">
            <h3 className="font-mono text-xs tracking-[0.2em] text-sky-300 uppercase">{group.label}</h3>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li key={item} className="rounded-md bg-white/5 px-2 py-1 text-xs text-zinc-200">
                  {item}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
