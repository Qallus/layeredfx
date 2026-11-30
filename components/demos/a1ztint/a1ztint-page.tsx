import "./a1ztint.css";
import { Hero } from "./hero";
import { HowItWorks } from "./how-it-works";
import { Locations } from "./locations";
import { QuoteForm } from "./quote-form";
import { Reviews } from "./reviews";
import { Why } from "./why";
import { MobileCallBar } from "./mobile-call-bar";
import { Packages } from "./packages";
import { Services } from "./services";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { themeInitScript } from "./theme";

export function A1zTintPage() {
  return (
    // data-theme is set before paint by the inline script (saved preference), so React must not warn about it.
    <div className="a1z" id="top" data-theme="dark" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[var(--a1z-accent)] focus:px-4 focus:py-2 focus:text-[var(--a1z-accent-ink)]">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="pb-20 sm:pb-0">
        <Hero />
        <Services />
        <Packages />
        <Why />
        <Locations />
        <HowItWorks />
        <Reviews />
        <QuoteForm />
      </main>
      <SiteFooter />
      <MobileCallBar />
    </div>
  );
}
