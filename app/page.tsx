import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { SectionTitle } from "@/components/section-title";
import { company, focusAreas, galleryPhotos, services } from "@/lib/site-data";

const highlights = [
  "Solar design, installation, and maintenance",
  "Full-scope construction from site works to finishing",
  "Residential and industrial wiring you can trust",
];

export default function Home() {
  return (
    <div className="space-y-20">
      <section className="grid items-center gap-10 rounded-3xl bg-white p-7 shadow-sm md:grid-cols-2 md:p-10">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-brand-blue/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">
            Clean. Reliable. Future-Ready.
          </p>
          <h1 className="text-balance text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
            Solar, construction, and electrical solutions for homes, businesses,
            and institutions.
          </h1>
          <p className="mt-5 max-w-xl text-base text-slate-600 md:text-lg">
            {company.tagLine} We help customers reduce power interruptions and
            improve energy independence with dependable engineering and support.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-green"
            >
              Start Your Project
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-blue hover:text-brand-blue"
            >
              View Services
            </Link>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-yellow/20 via-white to-brand-green/20 p-6">
          <Image
            src="/logo.JPG"
            alt={`${company.name} logo`}
            width={500}
            height={500}
            className="mx-auto w-full max-w-[360px] rounded-2xl"
            priority
          />
        </div>
      </section>

      <section className="space-y-8">
        <SectionTitle
          eyebrow="Why Choose Us"
          title="Dependable engineering, practical execution, and customer-first support"
          description="Our team delivers solar, construction, wiring, and electrical services with a strong focus on safety, quality workmanship, and dependable results."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((item) => (
            <article
              key={item}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-3 h-10 w-10 rounded-xl bg-brand-blue/10 p-2 text-brand-blue">
                <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
                  <path
                    d="M4 12.5L9 17L20 6"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="font-semibold text-slate-900">{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionTitle
          eyebrow="Our Services"
          title="Solar, construction, wiring, and electrical services"
          description="From clean energy systems to full construction and electricity work—we support projects across Liberia."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{service.description}</p>
              <Link
                href={`/services/${service.slug}`}
                className="mt-4 inline-flex rounded-full bg-brand-blue/10 px-4 py-2 text-sm font-semibold text-brand-blue transition hover:bg-brand-blue hover:text-white"
              >
                Learn more
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionTitle
          eyebrow="Our Work"
          title="Real installations across Liberia"
          description="From rooftop solar arrays to indoor battery systems—our team delivers hands-on engineering and dependable results on every job site."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryPhotos.map((photo) => (
            <figure
              key={photo.src}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm font-medium text-slate-700">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionTitle
          eyebrow="Who We Serve"
          title="Focused on urban and rural Liberia"
          description="We support residential customers, businesses, institutions, and NGOs seeking stable and sustainable electricity."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {focusAreas.map((area) => (
            <div key={area} className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-slate-700">{area}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Ready to power your facility with confidence?"
        description="Let us assess your needs and propose the right solar solution for your home, business, school, or organization."
      />
    </div>
  );
}
