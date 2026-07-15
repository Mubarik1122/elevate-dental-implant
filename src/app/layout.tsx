import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { brand } from "@/lib/data";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} | Dental Implants in Surrey, Langley & New Westminster`,
    template: `%s | ${brand.name}`,
  },
  description:
    "Premium dental implants and full-mouth rehabilitation at Elevate Dental Implant Centre — Latimer, Nordel Crossing & New Smile across BC’s Lower Mainland.",
  metadataBase: new URL("https://elevatedentalimplant.ca"),
  openGraph: {
    title: brand.name,
    description:
      "Precision implant dentistry across Surrey, Langley, and New Westminster.",
    type: "website",
    locale: "en_CA",
    siteName: brand.name,
  },
  icons: {
    icon: "/assets/logo/icon.svg",
    apple: "/assets/logo/apple-touch-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: brand.name,
  url: "https://elevatedentalimplant.ca",
  email: brand.email,
  telephone: brand.phone,
  description:
    "Premium dental implant centre serving Surrey, Langley, and New Westminster, BC.",
  areaServed: ["Surrey", "Langley", "New Westminster", "British Columbia"],
  medicalSpecialty: "DentalImplantology",
  address: {
    "@type": "PostalAddress",
    addressRegion: "BC",
    addressCountry: "CA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA" className={`${manrope.variable} ${cormorant.variable}`}>
      <body className="min-h-full antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
