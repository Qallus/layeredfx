"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { announcement, contact, cta, nav } from "./data";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const toggle = toggleRef.current;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onResize() {
      if (window.matchMedia("(min-width: 1024px)").matches) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      toggle?.focus();
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40">
      <a
        href={announcement.href}
        className="block bg-[var(--a1z-accent)] px-4 py-2 text-center text-sm font-bold text-[var(--a1z-accent-ink)] hover:underline"
      >
        {announcement.text} &rarr;
      </a>
      <div className="border-b border-[var(--a1z-line)] bg-[rgb(var(--a1z-bg-rgb)/0.90)] backdrop-blur">
        <div className="mx-auto flex h-[var(--a1z-header-h)] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-sm font-semibold text-[var(--a1z-muted)]">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-[var(--a1z-text)]">{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={contact.tel} className="a1z-btn a1z-btn-ghost max-sm:!hidden" aria-label={`Call ${contact.phoneDisplay}`}>
              <Phone className="h-4 w-4" aria-hidden />
              <span className="hidden md:inline">{contact.phoneDisplay}</span>
              <span className="md:hidden">Call</span>
            </a>
            <a href={cta.quote.href} className="a1z-btn a1z-btn-primary max-sm:!hidden">{cta.quote.label}</a>
            <ThemeToggle />
            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--a1z-line)] lg:hidden"
              aria-expanded={open}
              aria-controls="a1z-mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          id="a1z-mobile-menu"
          ref={menuRef}
          className="fixed inset-x-0 bottom-0 top-[calc(var(--a1z-header-h)+36px)] overflow-y-auto bg-[var(--a1z-bg)] px-4 pb-10 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="divide-y divide-[var(--a1z-line)] border-y border-[var(--a1z-line)]">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={() => setOpen(false)} className="a1z-display block py-4 text-2xl">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-6 grid gap-3">
            <a href={cta.quote.href} onClick={() => setOpen(false)} className="a1z-btn a1z-btn-primary w-full">{cta.quote.label}</a>
            <a href={contact.tel} className="a1z-btn a1z-btn-ghost w-full">
              <Phone className="h-4 w-4" aria-hidden /> Call {contact.phoneDisplay}
            </a>
            <a href={contact.sms} className="a1z-btn a1z-btn-ghost w-full">Text {contact.phoneDisplay}</a>
          </div>
        </div>
      )}
    </header>
  );
}
