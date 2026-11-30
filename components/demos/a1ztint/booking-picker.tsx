"use client";

// Month calendar + time slots, adapted from components/layeredfx/booking-choices.tsx.
// Weekends, past days and days beyond the booking window are disabled.
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/layeredfx/utils";
import { booking } from "./data";
import { addDays, arizonaToday, dateProblem, isWeekend, slotLabel, slotStart, slotValue, TIMEZONE } from "./booking-rules";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function BookingPicker({
  date,
  time,
  onDate,
  onTime,
  invalid,
  describedBy,
}: {
  date: string;
  time: string;
  onDate: (value: string) => void;
  onTime: (value: string) => void;
  invalid?: boolean;
  describedBy?: string;
}) {
  const today = arizonaToday();
  const lastDay = addDays(today, booking.maxDaysAhead);
  const [month, setMonth] = useState((date || today).slice(0, 7));
  const first = new Date(`${month}-01T12:00:00Z`);
  const daysInMonth = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();

  function move(by: number) {
    const d = new Date(first);
    d.setUTCMonth(d.getUTCMonth() + by);
    setMonth(d.toISOString().slice(0, 7));
  }

  const now = Date.now();
  const longDate = date
    ? new Date(`${date}T12:00:00-07:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: TIMEZONE })
    : "";

  return (
    <div
      role="group"
      aria-label="Appointment date and time"
      aria-describedby={describedBy}
      className={cn(
        "grid gap-4 rounded-xl border bg-[var(--a1z-surface-2)] p-4 md:grid-cols-[1.2fr_1fr]",
        invalid ? "border-[var(--a1z-accent)]" : "border-[var(--a1z-line)]",
      )}
    >
      <div>
        <div className="mb-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={month <= today.slice(0, 7)}
            aria-label="Previous month"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--a1z-line)] disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden />
          </button>
          <strong className="text-sm" aria-live="polite">
            {first.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })}
          </strong>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={month >= lastDay.slice(0, 7)}
            aria-label="Next month"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--a1z-line)] disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {WEEKDAYS.map((d) => (
            <small key={d} className="pb-1 text-xs font-semibold text-[var(--a1z-muted)]" aria-hidden>{d}</small>
          ))}
          {Array.from({ length: first.getUTCDay() }, (_, i) => <span key={`blank-${i}`} />)}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const value = `${month}-${String(i + 1).padStart(2, "0")}`;
            const closed = dateProblem(value) !== null;
            const selected = date === value;
            const label = new Date(`${value}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
            return (
              <button
                key={value}
                type="button"
                disabled={closed}
                aria-pressed={selected}
                aria-label={`${label}${isWeekend(value) ? ", closed" : ""}`}
                onClick={() => { onDate(value); onTime(""); }}
                className={cn(
                  "h-10 rounded-lg text-sm font-semibold transition-colors",
                  selected ? "bg-[var(--a1z-accent)] text-[var(--a1z-accent-ink)]" : "hover:bg-[var(--a1z-surface)]",
                  closed && "cursor-not-allowed font-normal text-[var(--a1z-muted)] line-through opacity-40 hover:bg-transparent",
                  value === today && !selected && "ring-1 ring-[var(--a1z-line)]",
                )}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-[var(--a1z-muted)]">Monday to Friday · Arizona time</p>
      </div>

      <div>
        {date ? (
          <>
            <p className="text-sm font-semibold">{longDate}</p>
            <div className="mt-3 grid grid-cols-3 gap-2 md:grid-cols-2 lg:grid-cols-3">
              {booking.slotHours.map((hour) => {
                const value = slotValue(hour);
                const past = slotStart(date, value).getTime() <= now;
                return (
                  <button
                    key={value}
                    type="button"
                    disabled={past}
                    aria-pressed={time === value}
                    onClick={() => onTime(value)}
                    className={cn(
                      "h-10 rounded-lg border text-sm font-semibold transition-colors",
                      time === value
                        ? "border-[var(--a1z-accent)] bg-[var(--a1z-accent)] text-[var(--a1z-accent-ink)]"
                        : "border-[var(--a1z-line)] hover:border-[var(--a1z-muted)]",
                      past && "cursor-not-allowed opacity-30",
                    )}
                  >
                    {slotLabel(hour)}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <p className="flex h-full items-center text-sm text-[var(--a1z-muted)]">Pick a weekday to see available times.</p>
        )}
      </div>
    </div>
  );
}
