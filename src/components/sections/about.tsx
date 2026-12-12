import { profile, stats } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { CountUp } from "@/components/ui/count-up";
import { DotPattern } from "@/components/ui/dot-pattern";
import { SectionHeading } from "./section-heading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading id="about-title" eyebrow="About" title="Senior engineer, product mindset." />

      <div className="grid gap-4 md:grid-cols-3">
        <SpotlightCard className="reveal p-7 md:col-span-2 md:row-span-2 sm:p-9">
          <DotPattern className="-z-10 [mask-image:radial-gradient(70%_60%_at_100%_0%,#000,transparent)]" />
          <p className="text-lg leading-relaxed text-zinc-200 text-pretty">{profile.summary}</p>
          <p className="mt-5 leading-relaxed text-zinc-300 text-pretty">{profile.current}</p>
          <p className="mt-5 leading-relaxed text-zinc-300 text-pretty">
            I’ve shipped payment integrations with Stripe and Flutterwave, JWT/RS256 authentication and
            role-based access control, and I work best in Agile teams that value code review and clean
            architecture.
          </p>
        </SpotlightCard>

        {stats.slice(0, 2).map((s) => (
          <SpotlightCard key={s.label} className="reveal flex flex-col justify-end p-7">
            <p className="text-5xl font-semibold tracking-tight text-white">
              <CountUp value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm text-zinc-300">{s.label}</p>
          </SpotlightCard>
        ))}

        {stats.slice(2).map((s) => (
          <SpotlightCard key={s.label} className="reveal flex flex-col justify-end p-7 md:col-span-1">
            <p className="text-5xl font-semibold tracking-tight text-white">
              <CountUp value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm text-zinc-300">{s.label}</p>
          </SpotlightCard>
        ))}

        <SpotlightCard className="reveal p-7">
          <p className="font-mono text-xs tracking-[0.2em] text-sky-300 uppercase">Focus</p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-200">
            <li>Performance on low-bandwidth networks</li>
            <li>Accessible, reusable component systems</li>
            <li>Real-time systems &amp; secure APIs</li>
          </ul>
        </SpotlightCard>
      </div>
    </section>
  );
}
