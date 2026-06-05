import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/cta-banner";
import { company, getServiceBySlug, services } from "@/lib/site-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://solarelectricaltech.com";

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  const resolvedSiteUrl = siteUrl.endsWith("/") ? siteUrl.slice(0, -1) : siteUrl;

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.title,
    description: service.description,
    openGraph: {
      title: `${service.title} | ${company.name}`,
      description: service.description,
      url: `${resolvedSiteUrl}/services/${service.slug}`,
      images: ["/opengraph-image"],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }
  const selectedService = service!;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: selectedService.title,
    provider: {
      "@type": "Organization",
      name: company.name,
    },
    areaServed: "Liberia",
    description: selectedService.description,
  };

  return (
    <div className="space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <section className="rounded-3xl bg-white p-7 shadow-sm md:p-10">
        <p className="mb-4 inline-flex rounded-full bg-brand-blue/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">
          Service Detail
        </p>
        <h1 className="text-balance text-4xl font-extrabold text-slate-900 md:text-5xl">
          {selectedService.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg text-slate-600">
          {selectedService.description}
        </p>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">What this includes</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {selectedService.details.map((detail) => (
            <li
              key={detail}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700"
            >
              {detail}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900">Need this service?</h2>
        <p className="mt-3 text-slate-600">
          Share your project location and requirements. We will advise on the best
          system architecture for reliability and long-term value.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-green"
          >
            Request a Quote
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-blue hover:text-brand-blue"
          >
            Back to Services
          </Link>
        </div>
      </section>

      <CtaBanner
        title="Ready to discuss implementation?"
        description="Our team can help you plan, install, and support dependable systems aligned to your budget and load profile."
      />
    </div>
  );
}
