export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="reveal mb-12 max-w-2xl">
      <p className="font-mono text-xs tracking-[0.2em] text-sky-300 uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-4 text-zinc-300 text-pretty">{description}</p> : null}
    </div>
  );
}
