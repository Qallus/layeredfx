// A1Z Tint pitch demo — every piece of copy, contact detail and spec on the page lives here.
// Anything in [BRACKETS] is a placeholder that still needs real content from the owner.
// Items marked `confirm: true` came from the current a1ztint site and should be confirmed before presenting.

const PHONE_DIGITS = "4803434281";

function mapsLink(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export const brand = {
  name: "A1Z Tint",
  tagline: "Certified XPEL Window Film. Built for Arizona Heat.",
  region: "East Valley",
  filmBrand: "XPEL",
};

export const contact = {
  phoneDisplay: "480-343-4281",
  tel: `tel:${PHONE_DIGITS}`,
  sms: `sms:${PHONE_DIGITS}`,
  email: "[EMAIL]",
};

export const rating = {
  stars: "5.0",
  count: 78,
  source: "Google",
  confirm: true, // confirm the current star rating and review count before presenting
  reviewLink: "[GOOGLE REVIEW LINK]",
};

export const socials = [
  { label: "Instagram", href: "[INSTAGRAM URL]" },
  { label: "Facebook", href: "[FACEBOOK URL]" },
  { label: "TikTok", href: "[TIKTOK URL]" },
];

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "Locations", href: "#locations" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#quote" },
];

export const cta = {
  quote: { label: "Get a Free Quote", href: "#quote" },
  call: "Call or Text 480-343-4281",
  pricing: "Get pricing for your vehicle",
};

export const announcement = {
  text: "Now opening in Queen Creek",
  href: "#locations",
};

export const hero = {
  eyebrow: "East Valley window tint",
  headline: "Built for Arizona Heat.",
  subhead:
    "Certified XPEL window film for cars, homes and storefronts. Cooler cabins, less glare and up to 99% UV protection, installed by a local shop in Mesa and Queen Creek.",
  badge: "XPEL Certified Dealer",
  // Stock photo (Unsplash License, free for commercial use). Replace with a photo of an A1Z Tint install when available.
  image: {
    src: "/demos/a1ztint/hero-vehicle.jpg",
    alt: "Black SUV with glowing headlights, front view, on a dark studio floor",
    credit: { name: "Rob Wingate", href: "https://unsplash.com/photos/RSiiCx2RYK8" },
  },
};

// Stock photos (Unsplash License). Replace with photos of real A1Z Tint installs when available.
export const services = [
  {
    id: "auto",
    title: "Automotive Tint",
    summary: "Cars, trucks and SUVs",
    body: "Cut the heat that builds up in a parked car, reduce glare on the road and protect your skin and interior from UV fade.",
    benefits: ["Cooler cabin", "Less glare", "Up to 99% UV rejection", "Privacy"],
    image: {
      src: "/demos/a1ztint/service-auto.jpg",
      alt: "Close-up of a black car's side mirror reflecting the car's dark glass and traffic behind",
      credit: { name: "Waldemar Brandt", href: "https://unsplash.com/photos/5m1AJTzf9d4" },
      // Mutes the bright green foliage so it sits with the darker photos. Remove for a real install photo.
      tone: "saturate-[.35] brightness-[.85]",
    },
  },
  {
    id: "residential",
    title: "Residential Window Film",
    summary: "Homes and patios",
    body: "Keep west-facing rooms comfortable, protect floors and furniture from fading, and take some load off your AC.",
    benefits: ["Lower cooling costs", "Fade protection", "Daytime privacy", "Clear views"],
    image: {
      src: "/demos/a1ztint/service-residential.jpg",
      alt: "Open-plan living and dining room with floor-to-ceiling windows and soft daylight",
      credit: { name: "Monaz Hastam", href: "https://unsplash.com/photos/V8mu0tk85VQ" },
    },
  },
  {
    id: "commercial",
    title: "Commercial & Architectural",
    summary: "Storefronts and offices",
    body: "Comfortable workspaces, less screen glare and a cleaner, uniform look for your storefront glass.",
    benefits: ["Energy savings", "Glare control", "Uniform exterior", "Employee comfort"],
    image: {
      src: "/demos/a1ztint/service-commercial.jpg",
      alt: "Angular office building with a reflective blue glass facade against a cloudy sky",
      credit: { name: "ETA+", href: "https://unsplash.com/photos/D5l_ka0rbEo" },
    },
  },
];

// Good / better / best comparison. Specs in [BRACKETS] are unknown; confirm every value with the owner.
export const packages = {
  heading: "Film packages",
  intro: "Four tiers, one install standard. Pick the heat rejection that fits your vehicle and budget.",
  confirm: true,
  tiers: [
    {
      id: "dyed",
      name: "Budget / Dyed",
      level: "Good",
      description: "Entry-level privacy and glare reduction.",
      irRejection: "[IR %]",
      uvRejection: "Up to 99%",
      price: "[PRICE RANGE]",
      popular: false,
    },
    {
      id: "hybrid",
      name: "Hybrid",
      level: "Better",
      description: "More heat control than dyed film at a moderate price.",
      irRejection: "[IR %]",
      uvRejection: "Up to 99%",
      price: "[PRICE RANGE]",
      popular: false,
    },
    {
      id: "nano-ceramic",
      name: "Nano Ceramic",
      level: "Best value",
      description: "Ceramic heat rejection for daily Arizona driving.",
      irRejection: "78%",
      uvRejection: "Up to 99%",
      price: "[PRICE RANGE]",
      popular: true,
    },
    {
      id: "premium-ceramic-plus",
      name: "Premium Ceramic Plus",
      level: "Best",
      description: "Multi-layer nano ceramic XPEL for maximum heat rejection.",
      irRejection: "Up to 96%",
      uvRejection: "Up to 99%",
      price: "[PRICE RANGE]",
      popular: false,
    },
  ],
  warranty: "[WARRANTY DETAILS]",
};

export const why = [
  { title: "XPEL Certified", body: "Certified installer of XPEL window film." },
  { title: "5-Star Rated", body: "Rated 5.0 by 78 customers on Google." },
  { title: "Professional Install", body: "Careful prep and clean edges on every window." },
  { title: "Local East Valley Shop", body: "Shops in Mesa and, soon, Queen Creek." },
];

export const locations = [
  {
    id: "mesa",
    name: "Mesa",
    status: "Open now",
    statusTone: "open" as const,
    street: "916 E Baseline Rd, Suite 117",
    cityLine: "Mesa, AZ 85204",
    hours: "[HOURS]",
    image: { src: "/demos/a1ztint/location-mesa.svg", alt: "Placeholder: A1Z Tint Mesa shop front on Baseline Road" },
  },
  {
    id: "queen-creek",
    name: "Queen Creek",
    status: "Coming soon",
    statusTone: "soon" as const,
    street: "18704 E Marketplace Dr, Suite 101",
    cityLine: "Queen Creek, AZ 85142",
    hours: "[HOURS]",
    image: { src: "/demos/a1ztint/location-queen-creek.svg", alt: "Placeholder: new A1Z Tint Queen Creek location on Marketplace Drive" },
  },
].map((location) => ({ ...location, directions: mapsLink(`${location.street}, ${location.cityLine}`) }));

export const steps = [
  { title: "Request a quote", body: "Tell us about your vehicle or property. We reply with options and pricing." },
  { title: "Pick your film", body: "Compare tiers in person or by text and choose the heat rejection you want." },
  { title: "Book your install", body: "Drop off at Mesa or Queen Creek and drive away cooler." },
];

// Placeholder cards only. Replace each with a real Google review (name, text) before presenting.
export const reviews = [
  { author: "[CUSTOMER NAME]", detail: "[VEHICLE / SERVICE]", text: "[Replace with a real Google review]" },
  { author: "[CUSTOMER NAME]", detail: "[VEHICLE / SERVICE]", text: "[Replace with a real Google review]" },
  { author: "[CUSTOMER NAME]", detail: "[VEHICLE / SERVICE]", text: "[Replace with a real Google review]" },
];

export const quoteForm = {
  heading: "Get a free quote",
  intro: "Send us the basics and we'll get back to you with options and pricing.",
  propertyTypes: ["Car", "Truck", "SUV", "Home", "Business / storefront", "Other"],
  services: ["Automotive tint", "Residential window film", "Commercial / architectural", "Not sure yet"],
  locations: ["Mesa", "Queen Creek"],
  success: "Thanks! Your request is in. We'll call or text to confirm your appointment and pricing.",
};

// Appointment picker. Weekdays only, Arizona time (no daylight saving).
// Requests are saved to the LayeredFX dashboard (/admin/bookings) as a pending
// "Window tint / film consultation" tagged as the A1Z Tint pitch demo. No emails are sent.
export const booking = {
  slotHours: [8, 9, 10, 11, 12, 13, 14, 15, 16], // 8:00 AM – 4:00 PM hourly start times. Confirm with the owner.
  maxDaysAhead: 90,
  appointmentSlug: "window-film-consultation", // existing LayeredFX appointment type the dashboard already understands
  demoTag: "A1Z Tint (pitch demo)",
};

export const footer = {
  blurb: "Certified XPEL window film for vehicles, homes and businesses across the East Valley.",
};

/** True when a value is still an unfilled [PLACEHOLDER]. */
export function isPlaceholder(value: string) {
  return /^\[.*\]$/.test(value.trim());
}
