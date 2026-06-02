import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { company } from "@/lib/site-data";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://solarelectricalets.com";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Solar Electrical ETS | Clean Solar Power in Liberia",
    template: "%s | Solar Electrical ETS",
  },
  description:
    "Solar Electrical Engineering & Technology Solution, Inc delivers reliable solar design, installation, and support for homes, businesses, and institutions in Liberia.",
  keywords: [
    "solar company Liberia",
    "solar installation Monrovia",
    "solar engineering Liberia",
    "clean energy Liberia",
    "solar maintenance Liberia",
  ],
  openGraph: {
    title: "Solar Electrical ETS | Clean Solar Power in Liberia",
    description:
      "Reliable solar design, installation, maintenance, and technical support for homes, businesses, and institutions in Liberia.",
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Solar Electrical ETS",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Solar Electrical ETS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Solar Electrical ETS | Clean Solar Power in Liberia",
    description:
      "Dependable solar engineering and technology solutions for homes, businesses, and institutions.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    alternateName: company.shortName,
    url: "https://solarelectricalets.com",
    logo: `${siteUrl}/logo.JPG`,
    email: company.email,
    telephone: [company.phonePrimary, company.phoneSecondary],
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address,
      addressLocality: "Monrovia",
      addressCountry: "Liberia",
    },
    areaServed: "Liberia",
    description: company.tagLine,
    sameAs: [company.whatsappLink],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-brand-slate text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 md:px-6 md:py-12">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppFab />
      </body>
    </html>
  );
}
