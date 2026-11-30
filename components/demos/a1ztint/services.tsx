import Image from "next/image";
import { Check } from "lucide-react";
import { cn } from "@/lib/layeredfx/utils";
import { services } from "./data";
import { SectionHeading } from "./section-heading";

export function Services() {
  return (
    <section id="services" aria-labelledby="a1z-services-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        id="a1z-services-title"
        eyebrow="Services"
        title="Tint for every kind of glass"
        intro="Same certified film and install standard, whether it's your truck, your living room or your storefront."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <article key={service.id} className="flex flex-col overflow-hidden rounded-[var(--a1z-radius)] border border-[var(--a1z-line)] bg-[var(--a1z-surface)]">
            <div className="relative aspect-[16/10]">
              <Image src={service.image.src} alt={service.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className={cn("object-cover", "tone" in service.image && service.image.tone)} />
              <a href={service.image.credit.href} target="_blank" rel="noopener noreferrer" className="absolute bottom-1.5 right-2 rounded bg-black/50 px-1.5 text-[10px] text-white/80 hover:text-white">
                Photo: {service.image.credit.name} / Unsplash
              </a>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm font-semibold text-[var(--a1z-muted)]">{service.summary}</p>
              <h3 className="a1z-display mt-1 text-2xl">{service.title}</h3>
              <p className="mt-3 text-[var(--a1z-muted)]">{service.body}</p>
              <ul className="mt-5 grid grid-cols-2 gap-2 text-sm">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--a1z-accent)]" aria-hidden />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
