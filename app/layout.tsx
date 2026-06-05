import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import { company } from "@/lib/site-data";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://solarelectricaltech.com";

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
    default: company.name,
    template: `%s | ${company.name}`,
  },
  icons: {
    icon: [{ url: "/icon", type: "image/png" }],
    apple: [{ url: "/apple-icon", type: "image/png" }],
  },
  description:
    `${company.name} delivers solar, construction, wiring, and electrical solutions for homes, businesses, and institutions in Liberia.`,
  keywords: [
    "solar company Liberia",
    "solar installation Monrovia",
    "construction company Liberia",
    "residential wiring Liberia",
    "industrial wiring Liberia",
    "electrical contractor Liberia",
    "clean energy Liberia",
  ],
  openGraph: {
    title: company.name,
    description:
      "Reliable solar design, installation, maintenance, and technical support for homes, businesses, and institutions in Liberia.",
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: company.name,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: company.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: company.name,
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
  const resolvedSiteUrl = siteUrl.endsWith("/") ? siteUrl.slice(0, -1) : siteUrl;
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: resolvedSiteUrl,
    logo: `${resolvedSiteUrl}/logo.JPG`,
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
