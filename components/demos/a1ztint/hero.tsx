import Image from "next/image";
import { BadgeCheck, MessageSquare, Star } from "lucide-react";
import { contact, cta, hero, rating } from "./data";

export function Hero() {
  return (
    <section aria-labelledby="a1z-hero-title" className="a1z-force-dark relative isolate overflow-hidden bg-[var(--a1z-bg)]">
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[center_35%] lg:object-[75%_35%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[rgb(var(--a1z-bg-rgb)/0.75)] lg:bg-transparent lg:bg-gradient-to-r lg:from-[var(--a1z-bg)] lg:via-[rgb(var(--a1z-bg-rgb)/0.80)] lg:to-transparent"
      />
      <a
        href={hero.image.credit.href}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-2 right-3 text-[10px] text-[var(--a1z-muted)] opacity-70 hover:opacity-100"
      >
        Photo: {hero.image.credit.name} / Unsplash
      </a>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="max-w-2xl">
          <p className="a1z-eyebrow">{hero.eyebrow}</p>
          <h1 id="a1z-hero-title" className="a1z-display mt-3 text-5xl sm:text-6xl lg:text-7xl">
            {hero.headline}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-[var(--a1z-muted)]">{hero.subhead}</p>

          <ul className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
            <li className="inline-flex items-center gap-2 rounded-full border border-[var(--a1z-line)] bg-[rgb(var(--a1z-surface-rgb)/0.80)] px-3 py-1.5">
              <BadgeCheck className="h-4 w-4 text-[var(--a1z-accent)]" aria-hidden />
              {hero.badge}
            </li>
            <li className="inline-flex items-center gap-2 rounded-full border border-[var(--a1z-line)] bg-[rgb(var(--a1z-surface-rgb)/0.80)] px-3 py-1.5">
              <span className="flex text-[var(--a1z-accent)]" aria-hidden>
                {Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </span>
              {rating.stars} from {rating.count} {rating.source} reviews
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={cta.quote.href} className="a1z-btn a1z-btn-primary h-12 !px-6 !text-base">{cta.quote.label}</a>
            <a href={contact.tel} className="a1z-btn a1z-btn-ghost h-12 bg-[rgb(var(--a1z-bg-rgb)/0.60)] !px-6 !text-base">
              <MessageSquare className="h-4 w-4" aria-hidden />
              {cta.call}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
