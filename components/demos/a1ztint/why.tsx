import { BadgeCheck, MapPin, Star, Wrench, type LucideIcon } from "lucide-react";
import { why } from "./data";
import { SectionHeading } from "./section-heading";

// Same order as `why` in data.ts.
const ICONS: LucideIcon[] = [BadgeCheck, Star, Wrench, MapPin];

export function Why() {
  return (
    <section aria-labelledby="a1z-why-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading id="a1z-why-title" eyebrow="Why A1Z Tint" title="Local, certified, five-star" />
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {why.map((item, index) => {
          const Icon = ICONS[index] ?? BadgeCheck;
          return (
            <li key={item.title} className="rounded-[var(--a1z-radius)] border border-[var(--a1z-line)] bg-[var(--a1z-surface)] p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--a1z-surface-2)] text-[var(--a1z-accent)]">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="a1z-display mt-4 text-xl">{item.title}</h3>
              <p className="mt-2 text-sm text-[var(--a1z-muted)]">{item.body}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
