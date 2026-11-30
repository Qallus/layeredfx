"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, MessageSquare, Phone } from "lucide-react";
import { cn } from "@/lib/layeredfx/utils";
import { BookingPicker } from "./booking-picker";
import { slotProblem, TIMEZONE } from "./booking-rules";
import { contact, quoteForm } from "./data";

// Validates in the browser, then saves the request to the LayeredFX dashboard through
// /api/demos/a1ztint/booking (which validates again on the server). No emails are sent.

type Field = "firstName" | "lastName" | "phone" | "email" | "propertyType" | "service" | "location" | "when" | "message";
type Errors = Partial<Record<Field, string>>;
type Confirmed = { id: string; start_time: string };

const MESSAGE_MAX = 1000;
const FIELD_ORDER: Field[] = ["firstName", "lastName", "phone", "email", "propertyType", "service", "location", "when", "message"];

function validate(data: FormData, date: string, time: string): Errors {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const errors: Errors = {};

  if (!value("firstName")) errors.firstName = "Please enter your first name.";
  if (!value("lastName")) errors.lastName = "Please enter your last name.";

  const digits = value("phone").replace(/\D/g, "");
  const phoneDigits = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  if (!phoneDigits) errors.phone = "Please enter a phone number so we can call or text you.";
  else if (phoneDigits.length !== 10) errors.phone = "Please enter a 10-digit phone number.";

  const email = value("email");
  if (!email) errors.email = "Please enter your email so we can send your quote.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";

  if (!value("propertyType")) errors.propertyType = "Please choose what we're tinting.";
  if (!value("service")) errors.service = "Please choose a service.";
  if (!value("location")) errors.location = "Please choose a location.";

  if (!date) errors.when = "Please pick a weekday for your appointment.";
  else if (!time) errors.when = "Please pick a time.";
  else {
    const problem = slotProblem(date, time);
    if (problem) errors.when = problem;
  }

  if (value("message").length > MESSAGE_MAX) errors.message = `Please keep your message under ${MESSAGE_MAX} characters.`;
  return errors;
}

const inputClass =
  "w-full rounded-xl border border-[var(--a1z-line)] bg-[var(--a1z-surface-2)] px-4 text-base text-[var(--a1z-text)] placeholder:text-[var(--a1z-muted)] aria-[invalid=true]:border-[var(--a1z-accent)]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-semibold text-[var(--a1z-accent)]">
      {message}
    </p>
  );
}

const formatWhen = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { timeZone: TIMEZONE, weekday: "long", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(iso));

export function QuoteForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  // One id per request attempt, so a retried submit can't create a duplicate booking.
  const requestId = useRef<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [busy, setBusy] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmed, setConfirmed] = useState<Confirmed | null>(null);

  const ids = (field: Field) => ({ input: `${uid}-${field}`, error: `${uid}-${field}-error` });
  const a11y = (field: Field) => ({
    id: ids(field).input,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? ids(field).error : undefined,
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors = validate(data, date, time);
    setErrors(nextErrors);
    setSubmitError("");

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      const target =
        firstInvalid === "when"
          ? form.querySelector<HTMLElement>("[role=group] button:not(:disabled)")
          : form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      target?.focus();
      return;
    }

    setBusy(true);
    requestId.current ??= crypto.randomUUID();
    try {
      const response = await fetch("/api/demos/a1ztint/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: requestId.current, ...Object.fromEntries(data), date, time }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || `We couldn't send your request. Please call or text ${contact.phoneDisplay}.`);
      setConfirmed({ id: result.booking.id, start_time: result.booking.start_time });
      requestAnimationFrame(() => successRef.current?.focus());
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : `We couldn't send your request. Please call or text ${contact.phoneDisplay}.`);
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    requestId.current = null;
    setConfirmed(null);
    setErrors({});
    setDate("");
    setTime("");
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("input")?.focus());
  }

  const select = (field: "propertyType" | "service", label: string, options: string[]) => (
    <div>
      <label htmlFor={ids(field).input} className="mb-1.5 block text-sm font-semibold">{label} *</label>
      <div className="relative">
        <select {...a11y(field)} required defaultValue="" className={cn(inputClass, "h-12 appearance-none pr-10")}>
          <option value="" disabled>Choose one</option>
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--a1z-muted)]" aria-hidden />
      </div>
      <FieldError id={ids(field).error} message={errors[field]} />
    </div>
  );

  const text = (field: "firstName" | "lastName" | "phone" | "email", label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={ids(field).input} className="mb-1.5 block text-sm font-semibold">{label} *</label>
      <input {...a11y(field)} required className={cn(inputClass, "h-12")} {...props} />
      <FieldError id={ids(field).error} message={errors[field]} />
    </div>
  );

  return (
    <section id="quote" aria-labelledby="a1z-quote-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="a1z-eyebrow">Free quote</p>
          <h2 id="a1z-quote-title" className="a1z-display mt-2 text-4xl sm:text-5xl">{quoteForm.heading}</h2>
          <p className="mt-4 text-[var(--a1z-muted)]">{quoteForm.intro} Pick a weekday time that works for you and we&apos;ll confirm.</p>
          <p className="mt-6 text-sm font-semibold">Rather talk now?</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a href={contact.tel} className="a1z-btn a1z-btn-ghost">
              <Phone className="h-4 w-4" aria-hidden /> Call {contact.phoneDisplay}
            </a>
            <a href={contact.sms} className="a1z-btn a1z-btn-ghost">
              <MessageSquare className="h-4 w-4" aria-hidden /> Text us
            </a>
          </div>
        </div>

        <div className="rounded-[var(--a1z-radius)] border border-[var(--a1z-line)] bg-[var(--a1z-surface)] p-5 sm:p-8">
          {confirmed ? (
            <div role="status" className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[var(--a1z-success)]" aria-hidden />
              <h3 ref={successRef} tabIndex={-1} className="a1z-display mt-4 text-3xl outline-none">Request received</h3>
              <p className="mx-auto mt-3 max-w-md text-[var(--a1z-muted)]">{quoteForm.success}</p>
              <dl className="mx-auto mt-5 grid max-w-sm gap-1 text-sm">
                <div><dt className="inline text-[var(--a1z-muted)]">Requested: </dt><dd className="inline font-semibold">{formatWhen(confirmed.start_time)} (Arizona time)</dd></div>
                <div><dt className="inline text-[var(--a1z-muted)]">Reference: </dt><dd className="inline font-semibold">{confirmed.id.slice(0, 8).toUpperCase()}</dd></div>
              </dl>
              <button type="button" onClick={reset} className="a1z-btn a1z-btn-ghost mt-6">Send another request</button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              {text("firstName", "First name", { type: "text", autoComplete: "given-name", maxLength: 75 })}
              {text("lastName", "Last name", { type: "text", autoComplete: "family-name", maxLength: 75 })}
              {text("phone", "Phone", { type: "tel", inputMode: "tel", autoComplete: "tel", maxLength: 20, placeholder: "480-555-0123" })}
              {text("email", "Email", { type: "email", autoComplete: "email", maxLength: 200 })}
              {select("propertyType", "Vehicle or property", quoteForm.propertyTypes)}
              {select("service", "Service", quoteForm.services)}

              <fieldset className="sm:col-span-2" aria-describedby={errors.location ? ids("location").error : undefined}>
                <legend className="mb-1.5 text-sm font-semibold">Preferred location *</legend>
                <div className="grid grid-cols-2 gap-3">
                  {quoteForm.locations.map((option) => (
                    <label
                      key={option}
                      className={cn(
                        "flex h-12 cursor-pointer items-center gap-3 rounded-xl border bg-[var(--a1z-surface-2)] px-4 has-[:checked]:border-[var(--a1z-accent)]",
                        errors.location ? "border-[var(--a1z-accent)]" : "border-[var(--a1z-line)]",
                      )}
                    >
                      <input type="radio" name="location" value={option} required className="h-4 w-4 accent-[var(--a1z-accent)]" />
                      {option}
                    </label>
                  ))}
                </div>
                <FieldError id={ids("location").error} message={errors.location} />
              </fieldset>

              <div className="sm:col-span-2">
                <p className="mb-1.5 text-sm font-semibold">Appointment date &amp; time *</p>
                <BookingPicker
                  date={date}
                  time={time}
                  onDate={setDate}
                  onTime={setTime}
                  invalid={Boolean(errors.when)}
                  describedBy={errors.when ? ids("when").error : undefined}
                />
                <FieldError id={ids("when").error} message={errors.when} />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor={ids("message").input} className="mb-1.5 block text-sm font-semibold">
                  Message <span className="font-normal text-[var(--a1z-muted)]">(optional)</span>
                </label>
                <textarea {...a11y("message")} rows={4} maxLength={MESSAGE_MAX} placeholder="Year, make and model, or the windows you want tinted" className={cn(inputClass, "py-3")} />
                <FieldError id={ids("message").error} message={errors.message} />
              </div>

              {/* Honeypot: real visitors never see or fill this. */}
              <label className="sr-only" aria-hidden="true">
                Leave this field empty
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>

              <div className="sm:col-span-2">
                {submitError && (
                  <p role="alert" className="mb-3 rounded-xl border border-[var(--a1z-accent)] px-4 py-3 text-sm font-semibold text-[var(--a1z-accent)]">
                    {submitError}
                  </p>
                )}
                <button type="submit" disabled={busy} className="a1z-btn a1z-btn-primary h-12 w-full !text-base disabled:opacity-60">
                  {busy ? "Sending…" : "Request My Free Quote"}
                </button>
                <p className="mt-3 text-center text-xs text-[var(--a1z-muted)]">
                  We&apos;ll call or text to confirm. Requested times aren&apos;t final until we confirm.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

