import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { site } from "@/lib/site";
import { getSiteOrigin, isPublicRelease } from "@/lib/urls";
import "./globals.css";

const ui = Plus_Jakarta_Sans({ variable: "--font-ui", subsets: ["latin"], display: "swap" });
const display = Playfair_Display({ variable: "--font-heading", subsets: ["latin"], display: "swap" });
const origin = getSiteOrigin();
const description = "IMS Matriculation High School in Pakkana, the Nilgiris. Find admissions information, school notices, and campus contact details.";

export const metadata: Metadata = {
  title: { default: site.name, template: "%s | " + site.short },
  description,
  metadataBase: origin ? new URL(origin) : undefined,
  icons: { icon: "/images/school-logo.jpeg" },
  robots: { index: isPublicRelease(), follow: isPublicRelease() },
  openGraph: origin ? {
    type: "website",
    title: site.name,
    siteName: site.name,
    description,
    images: [{ url: "/images/campus-overview.jpeg", width: 640, height: 640, alt: "IMS School campus in Pakkana" }],
  } : undefined,
  twitter: origin ? { card: "summary_large_image" } : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={ui.variable + " " + display.variable}>
      <body className="flex min-h-screen flex-col">{children}</body>
    </html>
  );
}
