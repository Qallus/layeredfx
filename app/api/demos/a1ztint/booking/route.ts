// A1Z Tint pitch demo: saves a quote + appointment request from /a1ztint into the LayeredFX
// bookings store so it appears in /admin/bookings. Mirrors /api/bookings (origin check, rate
// limit, body limit, honeypot, idempotent id) but uses A1Z's weekday 8–4 hourly slots and sends
// NO emails, so A1Z customers never receive LayeredFX-branded messages.
import { checkOrigin, errorResponse } from "@/lib/operations/server";
import { readBody } from "@/lib/operations/security.mjs";
import { OperationError } from "@/lib/operations/engine.mjs";
import { appointmentBySlug, BOOKING_TIMEZONE } from "@/lib/bookings/catalog";
import { customerView, type Booking } from "@/lib/bookings/model";
import { createBooking } from "@/lib/bookings/server";
import { booking as bookingConfig, quoteForm } from "@/components/demos/a1ztint/data";
import { slotProblem, slotStart } from "@/components/demos/a1ztint/booking-rules";

const WINDOW_MS = 10 * 60 * 1000, MAX_ATTEMPTS = 5;
const attempts = new Map<string, { at: number; count: number }>();
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number, label: string) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") throw new OperationError(`Invalid ${label.toLowerCase()}.`, 400);
  const trimmed = value.trim();
  if (trimmed.length > max) throw new OperationError(`${label} is too long.`, 400);
  return trimmed;
}
function choice(value: unknown, options: string[], label: string) {
  const picked = text(value, 100, label);
  if (!options.includes(picked)) throw new OperationError(`Choose a ${label.toLowerCase()}.`, 400);
  return picked;
}

function newA1zBooking(input: Record<string, unknown>, now = Date.now()): Booking {
  const id = typeof input.id === "string" && UUID.test(input.id) ? input.id.toLowerCase() : "";
  if (!id) throw new OperationError("Invalid booking request.", 400);
  const type = appointmentBySlug(bookingConfig.appointmentSlug);
  if (!type) throw new OperationError("Booking type is not configured.", 500);

  const first = text(input.firstName, 75, "First name"), last = text(input.lastName, 75, "Last name");
  if (!first || !last) throw new OperationError("Enter your first and last name.", 400);
  const email = text(input.email, 254, "Email").toLowerCase();
  if (!EMAIL.test(email)) throw new OperationError("Enter a valid email address.", 400);
  const phone = text(input.phone, 40, "Phone");
  if (phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "").length !== 10) throw new OperationError("Enter a 10-digit phone number.", 400);

  const propertyType = choice(input.propertyType, quoteForm.propertyTypes, "Vehicle or property");
  const service = choice(input.service, quoteForm.services, "Service");
  const location = choice(input.location, quoteForm.locations, "Location");
  const message = text(input.message, 1000, "Message");

  const date = text(input.date, 10, "Date"), time = text(input.time, 5, "Time");
  const problem = slotProblem(date, time, now);
  if (problem) throw new OperationError(problem, 400);
  const start = slotStart(date, time);

  const at = new Date(now).toISOString();
  return {
    id, appointment_type: type.slug, title: type.name, location_type: type.locationType,
    start_time: start.toISOString(), end_time: new Date(start.getTime() + type.minutes * 60000).toISOString(),
    timezone: BOOKING_TIMEZONE, status: "pending",
    customer_first_name: first, customer_last_name: last, customer_email: email, customer_phone: phone,
    company_name: bookingConfig.demoTag,
    customer_notes: [`Vehicle / property: ${propertyType}`, `Service: ${service}`, `Preferred location: ${location}`, message && `Message: ${message}`].filter(Boolean).join("\n"),
    internal_notes: "", assigned_staff_id: null, source: "public_booking",
    history: [{ at, actor: "customer", action: "booked", detail: `${type.name} requested from the A1Z Tint demo page` }],
    revision: 0, created_at: at, updated_at: at,
  };
}

export async function POST(request: Request) {
  try {
    checkOrigin(request);
    const key = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local", now = Date.now(), prior = attempts.get(key);
    const recent = prior && now - prior.at < WINDOW_MS;
    if (recent && prior.count >= MAX_ATTEMPTS) throw new OperationError("Too many requests. Please wait a few minutes or call us.", 429);
    if (attempts.size > 2000) attempts.clear();
    attempts.set(key, recent ? { at: prior.at, count: prior.count + 1 } : { at: now, count: 1 });

    let body: unknown;
    try { body = JSON.parse(await readBody(request, 12000)); }
    catch (e) { if (e instanceof OperationError) throw e; throw new OperationError("Invalid request.", 400); }
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new OperationError("Invalid request.", 400);
    const input = body as Record<string, unknown>;
    if (input.website) throw new OperationError("Could not submit the request.", 400);

    const saved = await createBooking(newA1zBooking(input, now));
    return Response.json({ booking: customerView(saved) }, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return errorResponse(e);
  }
}
