import { Star } from "lucide-react";
import { rating, reviews } from "./data";
import { MaybeLink, PlaceholderText } from "./placeholder-text";
import { SectionHeading } from "./section-heading";

function Stars({ className }: { className?: string }) {
  return (
    <span className={`flex text-[var(--a1z-accent)] ${className ?? ""}`} aria-hidden>
      {Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
    </span>
  );
}

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="a1z-reviews-title" className="border-y border-[var(--a1z-line)] bg-[var(--a1z-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="a1z-reviews-title" eyebrow="Reviews" title="What drivers say" />
          <div className="flex items-center gap-3">
            <span className="a1z-display text-5xl">{rating.stars}</span>
            <div>
              <Stars />
              <p className="mt-1 text-sm text-[var(--a1z-muted)]">
                {rating.count} {rating.source} reviews
              </p>
            </div>
          </div>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {reviews.map((review, index) => (
            <li key={index} className="flex flex-col rounded-[var(--a1z-radius)] border border-[var(--a1z-line)] bg-[var(--a1z-surface-2)] p-6">
              <Stars />
              <blockquote className="mt-4 flex-1 text-[var(--a1z-text)]">
                <PlaceholderText value={review.text} />
              </blockquote>
              <p className="mt-5 text-sm font-bold">
                <PlaceholderText value={review.author} />
              </p>
              <p className="text-sm text-[var(--a1z-muted)]">
                <PlaceholderText value={review.detail} />
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <MaybeLink href={rating.reviewLink} className="a1z-btn a1z-btn-ghost flex-wrap py-2 !whitespace-normal text-center">
            Leave a Google Review
          </MaybeLink>
        </div>
      </div>
    </section>
  );
}
