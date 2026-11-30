import { cta, steps } from "./data";
import { SectionHeading } from "./section-heading";

export function HowItWorks() {
  return (
    <section aria-labelledby="a1z-how-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading id="a1z-how-title" eyebrow="How it works" title="Three steps to a cooler ride" />
      <ol className="mt-10 grid gap-5 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="relative rounded-[var(--a1z-radius)] border border-[var(--a1z-line)] bg-[var(--a1z-surface)] p-6">
            <span className="a1z-display text-5xl text-[var(--a1z-accent)]" aria-hidden>
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="a1z-display mt-3 text-xl">
              <span className="sr-only">Step {index + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--a1z-muted)]">{step.body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8">
        <a href={cta.quote.href} className="a1z-btn a1z-btn-primary h-12 !px-6 !text-base">{cta.quote.label}</a>
      </div>
    </section>
  );
}
