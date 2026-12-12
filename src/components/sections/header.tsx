import { nav, profile } from "@/lib/data";
import { BriefcaseIcon, CodeIcon, LayersIcon, MailIcon, UserIcon } from "@/components/icons";

const dockIcons = {
  "#about": UserIcon,
  "#experience": BriefcaseIcon,
  "#projects": LayersIcon,
  "#skills": CodeIcon,
  "#contact": MailIcon,
} as const;

// Desktop: sticky header with a scroll progress bar.
// Mobile: floating bottom dock instead of a hamburger menu (no JS needed).
export function Header() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-white px-4 py-2 font-medium text-black focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-background/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 font-semibold tracking-tight"
          >
            <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg bg-linear-to-br from-violet-400 via-sky-400 to-pink-400 text-xs font-bold text-black">
              {profile.initials}
            </span>
            <span className="sr-only sm:not-sr-only">{profile.shortName}</span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1 text-sm text-zinc-300">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="rounded-full px-3.5 py-2 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={`mailto:${profile.email}`}
            className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/5"
          >
            Hire me
          </a>
        </div>
        <div
          aria-hidden="true"
          className="scroll-progress h-px bg-linear-to-r from-violet-400 via-sky-400 to-pink-400"
        />
      </header>

      <nav
        aria-label="Section"
        className="fixed inset-x-0 bottom-4 z-50 mx-auto w-fit md:hidden"
      >
        <ul className="flex items-center gap-1 rounded-2xl border border-white/10 bg-zinc-900/95 p-1.5 shadow-2xl shadow-black/50">
          {nav.map((item) => {
            const Icon = dockIcons[item.href];
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex size-12 flex-col items-center justify-center gap-0.5 rounded-xl text-zinc-300 transition-colors active:scale-95 hover:bg-white/10 hover:text-white"
                >
                  <Icon width={18} height={18} />
                  <span className="text-[10px] leading-none">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
