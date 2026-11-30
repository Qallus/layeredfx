import type { Metadata, Viewport } from "next";
import { A1zTintPage } from "@/components/demos/a1ztint/a1ztint-page";
import { brand } from "@/components/demos/a1ztint/data";

// Pitch demo for A1Z Tint. Kept out of search and stripped of LayeredFX metadata inherited from the root layout.
export const metadata: Metadata = {
  title: `${brand.name} | Certified XPEL Window Film`,
  description: `${brand.tagline} Automotive, residential and commercial window tint in Mesa and Queen Creek.`,
  robots: { index: false, follow: false },
  alternates: { canonical: null },
  manifest: null,
  icons: { icon: [{ url: "/demos/a1ztint/favicon.svg", type: "image/svg+xml" }] },
  openGraph: { title: `${brand.name} | Certified XPEL Window Film`, description: brand.tagline, type: "website" },
};

export const viewport: Viewport = { themeColor: "#0b0c0e", colorScheme: "dark" };

export default function Page() {
  return <A1zTintPage />;
}
