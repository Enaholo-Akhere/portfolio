import { certification, education, languages } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { AwardIcon, GlobeIcon, GraduationIcon } from "@/components/icons";
import { SectionHeading } from "./section-heading";

export function Background() {
  return (
    <section aria-labelledby="background-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading id="background-title" eyebrow="Background" title="Education & credentials." />
      <div className="grid gap-4 md:grid-cols-3">
        <SpotlightCard className="reveal p-7">
          <GraduationIcon className="text-violet-300" width={24} height={24} />
          <h3 className="mt-4 font-semibold">{education.degree}</h3>
          <p className="mt-1 text-sm text-zinc-300">{education.school}</p>
          <p className="mt-3 font-mono text-xs text-zinc-400">{education.period}</p>
        </SpotlightCard>
        <SpotlightCard className="reveal p-7">
          <AwardIcon className="text-sky-300" width={24} height={24} />
          <h3 className="mt-4 font-semibold">{certification.name}</h3>
          <p className="mt-1 text-sm text-zinc-300">{certification.issuer}</p>
          <p className="mt-3 font-mono text-xs text-zinc-400">{certification.date}</p>
        </SpotlightCard>
        <SpotlightCard className="reveal p-7">
          <GlobeIcon className="text-pink-300" width={24} height={24} />
          <h3 className="mt-4 font-semibold">Languages</h3>
          <ul className="mt-2 space-y-1.5 text-sm text-zinc-300">
            {languages.map((l) => (
              <li key={l.name}>
                <span className="text-zinc-100">{l.name}</span> — {l.level}
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </div>
    </section>
  );
}
