import { profile } from "@/lib/data";
import { GradientText } from "@/components/ui/gradient-text";
import { BorderBeam } from "@/components/ui/border-beam";
import { DotPattern } from "@/components/ui/dot-pattern";
import { ShimmerLink } from "@/components/ui/shimmer-link";
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <div className="reveal relative isolate overflow-hidden rounded-3xl border border-white/10 bg-surface px-6 py-16 text-center sm:px-12 sm:py-24">
        <DotPattern className="-z-10 [mask-image:radial-gradient(60%_60%_at_50%_50%,#000,transparent)]" />
        <BorderBeam duration={12} />
        <BorderBeam duration={12} delay={6} colorFrom="#f472b6" colorTo="#a78bfa" />

        <p className="font-mono text-xs tracking-[0.2em] text-sky-300 uppercase">Contact</p>
        <h2 id="contact-title" className="mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-tighter text-balance sm:text-6xl">
          Have a product that needs to <GradientText>ship well</GradientText>?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-zinc-300 text-pretty">
          I’m open to senior frontend and full-stack roles, remote or with relocation. The fastest way to
          reach me is email.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <ShimmerLink href={`mailto:${profile.email}`}>
            <MailIcon width={16} height={16} />
            {profile.email}
          </ShimmerLink>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium transition-colors hover:border-white/35 hover:bg-white/5"
          >
            <LinkedInIcon width={16} height={16} /> LinkedIn
            <ArrowUpRightIcon width={14} height={14} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium transition-colors hover:border-white/35 hover:bg-white/5"
          >
            <GitHubIcon width={16} height={16} /> GitHub
            <ArrowUpRightIcon width={14} height={14} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
