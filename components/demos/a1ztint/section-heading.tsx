export function SectionHeading({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="a1z-eyebrow">{eyebrow}</p>
      <h2 id={id} className="a1z-display mt-2 text-4xl sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 text-[var(--a1z-muted)]">{intro}</p>}
    </div>
  );
}
