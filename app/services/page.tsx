import { CtaBanner } from "@/components/cta-banner";
import { SectionTitle } from "@/components/section-title";
import Link from "next/link";
import { services } from "@/lib/site-data";

export default function ServicesPage() {
  return (
    <div className="space-y-14">
      <section className="rounded-3xl bg-white p-7 shadow-sm md:p-10">
        <SectionTitle
          eyebrow="Services"
          title="End-to-end solar and electrical solutions"
          description="Designed for reliability, safety, and long-term performance across residential, commercial, and institutional environments."
        />
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {services.map((service, index) => (
          <article key={service.title} className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">
              Service {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 text-xl font-bold text-slate-900">{service.title}</h3>
            <p className="mt-3 text-slate-600">{service.description}</p>
            <Link
              href={`/services/${service.slug}`}
              className="mt-4 inline-flex rounded-full bg-brand-blue/10 px-4 py-2 text-sm font-semibold text-brand-blue transition hover:bg-brand-blue hover:text-white"
            >
              View details
            </Link>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-brand-blue/20 bg-brand-blue/5 p-6">
        <h3 className="text-2xl font-bold text-slate-900">
          Typical Delivery Approach
        </h3>
        <ol className="mt-4 grid gap-3 text-slate-700 md:grid-cols-2">
          <li>1. Site assessment and energy needs analysis</li>
          <li>2. Solution design and technical proposal</li>
          <li>3. Installation and system integration</li>
          <li>4. Testing, handover, and user guidance</li>
          <li>5. Follow-up support and maintenance planning</li>
        </ol>
      </section>

      <CtaBanner
        title="Need a custom energy plan?"
        description="Request a tailored proposal based on your location, energy use pattern, and reliability goals."
      />
    </div>
  );
}
