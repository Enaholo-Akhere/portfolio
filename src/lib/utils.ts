/** Tiny className joiner (replaces clsx + tailwind-merge to keep deps at zero). */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
