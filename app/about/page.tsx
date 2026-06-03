import { CtaBanner } from "@/components/cta-banner";
import { SectionTitle } from "@/components/section-title";
import { company, coreValues } from "@/lib/site-data";

export default function AboutPage() {
  return (
    <div className="space-y-14">
      <section className="rounded-3xl bg-white p-7 shadow-sm md:p-10">
        <SectionTitle
          eyebrow="About Us"
          title={company.name}
          description="A Liberia-based company delivering solar, construction, residential and industrial wiring, and complete electrical solutions."
        />
        <p className="mt-6 text-slate-600">
          We combine practical engineering with responsive customer support. From
          solar installations and construction projects to wiring and electricity
          work, we help clients build safely and keep power systems performing over
          time.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">Mission</h3>
          <p className="mt-3 text-slate-600">{company.mission}</p>
        </article>
        <article className="rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">Vision</h3>
          <p className="mt-3 text-slate-600">{company.vision}</p>
        </article>
      </section>

      <section className="space-y-6">
        <SectionTitle
          eyebrow="Core Values"
          title="Principles that guide every project"
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value) => (
            <article key={value} className="rounded-2xl bg-white p-5 shadow-sm">
              <h4 className="font-semibold text-slate-900">{value}</h4>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Partner with a team that prioritizes quality and reliability"
        description="We are committed to long-term service, technical excellence, and safe installations across Liberia."
      />
    </div>
  );
}
