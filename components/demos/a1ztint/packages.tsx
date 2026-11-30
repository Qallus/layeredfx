import { cn } from "@/lib/layeredfx/utils";
import { cta, packages } from "./data";
import { PlaceholderText } from "./placeholder-text";
import { SectionHeading } from "./section-heading";

export function Packages() {
  return (
    <section id="packages" aria-labelledby="a1z-packages-title" className="border-y border-[var(--a1z-line)] bg-[var(--a1z-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading id="a1z-packages-title" eyebrow="Good / Better / Best" title={packages.heading} intro={packages.intro} />

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {packages.tiers.map((tier) => (
            <li
              key={tier.id}
              className={cn(
                "relative flex flex-col rounded-[var(--a1z-radius)] border bg-[var(--a1z-surface-2)] p-6",
                tier.popular ? "border-[var(--a1z-accent)] shadow-[0_0_0_1px_var(--a1z-accent)] lg:-translate-y-2" : "border-[var(--a1z-line)]",
              )}
            >
              {tier.popular && (
                <span className="absolute -top-3 left-6 rounded-full bg-[var(--a1z-accent)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--a1z-accent-ink)]">
                  Most Popular
                </span>
              )}
              <p className="a1z-eyebrow">{tier.level}</p>
              <h3 className="a1z-display mt-1 text-2xl">{tier.name}</h3>
              <p className="mt-2 text-sm text-[var(--a1z-muted)]">{tier.description}</p>

              <dl className="mt-6 space-y-3 border-t border-[var(--a1z-line)] pt-5 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--a1z-muted)]">Heat (IR) rejection</dt>
                  <dd className="font-bold"><PlaceholderText value={tier.irRejection} /></dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--a1z-muted)]">UV rejection</dt>
                  <dd className="font-bold"><PlaceholderText value={tier.uvRejection} /></dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-[var(--a1z-muted)]">Price</dt>
                  <dd className="font-bold"><PlaceholderText value={tier.price} /></dd>
                </div>
              </dl>

              <a
                href="#quote"
                className={cn("a1z-btn mt-6 w-full", tier.popular ? "a1z-btn-primary" : "a1z-btn-ghost")}
                aria-label={`${cta.pricing}: ${tier.name}`}
              >
                {cta.pricing}
              </a>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-sm text-[var(--a1z-muted)]">
          Warranty: <PlaceholderText value={packages.warranty} />
        </p>
      </div>
    </section>
  );
}
