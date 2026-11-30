import Image from "next/image";
import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { cn } from "@/lib/layeredfx/utils";
import { contact, locations } from "./data";
import { PlaceholderText } from "./placeholder-text";
import { SectionHeading } from "./section-heading";

export function Locations() {
  return (
    <section id="locations" aria-labelledby="a1z-locations-title" className="border-y border-[var(--a1z-line)] bg-[var(--a1z-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading
          id="a1z-locations-title"
          eyebrow="Two East Valley locations"
          title="Mesa and Queen Creek"
          intro="Our Mesa shop is open now, and our second location in Queen Creek is opening soon."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {locations.map((location) => (
            <article key={location.id} className="flex flex-col overflow-hidden rounded-[var(--a1z-radius)] border border-[var(--a1z-line)] bg-[var(--a1z-surface-2)]">
              <div className="relative aspect-[16/9]">
                <Image src={location.image.src} alt={location.image.alt} fill unoptimized sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                <span
                  className={cn(
                    "absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider",
                    location.statusTone === "soon"
                      ? "bg-[var(--a1z-accent)] text-[var(--a1z-accent-ink)]"
                      : "bg-[var(--a1z-success)] text-[#0b0c0e]",
                  )}
                >
                  {location.status}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="a1z-display text-3xl">{location.name}</h3>
                <ul className="mt-4 space-y-3 text-sm">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--a1z-accent)]" aria-hidden />
                    <address className="not-italic">
                      {location.street}
                      <br />
                      {location.cityLine}
                    </address>
                  </li>
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--a1z-accent)]" aria-hidden />
                    <span>
                      <span className="sr-only">Hours: </span>
                      <PlaceholderText value={location.hours} />
                    </span>
                  </li>
                </ul>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={location.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="a1z-btn a1z-btn-primary"
                    aria-label={`Get directions to A1Z Tint ${location.name}`}
                  >
                    <Navigation className="h-4 w-4" aria-hidden /> Get Directions
                  </a>
                  <a href={contact.tel} className="a1z-btn a1z-btn-ghost">
                    <Phone className="h-4 w-4" aria-hidden /> {contact.phoneDisplay}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
