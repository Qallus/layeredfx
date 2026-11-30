import { brand, contact, footer, locations, nav, socials } from "./data";
import { Logo } from "./logo";
import { MaybeLink, PlaceholderText } from "./placeholder-text";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--a1z-line)] bg-[var(--a1z-surface)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo size="lg" />
          <p className="text-sm text-[var(--a1z-muted)]">{footer.blurb}</p>
          <p className="text-sm">
            <a href={contact.tel} className="font-bold hover:text-[var(--a1z-accent)]">{contact.phoneDisplay}</a>
            <br />
            <span className="text-[var(--a1z-muted)]">Email: </span>
            <PlaceholderText value={contact.email} />
          </p>
        </div>

        {locations.map((location) => (
          <div key={location.id} className="space-y-2 text-sm">
            <h2 className="a1z-display text-lg">
              {location.name}
              {location.statusTone === "soon" && <span className="ml-2 text-xs text-[var(--a1z-accent)]">{location.status}</span>}
            </h2>
            <address className="not-italic text-[var(--a1z-muted)]">
              {location.street}
              <br />
              {location.cityLine}
            </address>
            <p className="text-[var(--a1z-muted)]">
              Hours: <PlaceholderText value={location.hours} />
            </p>
            <a href={location.directions} target="_blank" rel="noopener noreferrer" className="inline-block font-semibold text-[var(--a1z-accent)] hover:underline">
              Get directions
            </a>
          </div>
        ))}

        <div className="space-y-6 text-sm">
          <nav aria-label="Footer">
            <h2 className="a1z-display mb-2 text-lg">Quick links</h2>
            <ul className="space-y-1 text-[var(--a1z-muted)]">
              {nav.map((item) => (
                <li key={item.href}><a href={item.href} className="hover:text-[var(--a1z-text)]">{item.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="a1z-display mb-2 text-lg">Follow</h2>
            <ul className="space-y-1 text-[var(--a1z-muted)]">
              {socials.map((social) => (
                <li key={social.label}><MaybeLink href={social.href} className="hover:text-[var(--a1z-text)]">{social.label}</MaybeLink></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--a1z-line)] px-4 py-6 text-center text-xs text-[var(--a1z-muted)] sm:px-6">
        &copy; {new Date().getFullYear()} {brand.name}. {brand.filmBrand} is a trademark of its owner.
      </div>
    </footer>
  );
}
