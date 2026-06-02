import { CtaBanner } from "@/components/cta-banner";
import { SectionTitle } from "@/components/section-title";

const sampleProjects = [
  {
    name: "Residential Backup Solar System",
    type: "Home Installation",
    result:
      "Improved daily power availability and reduced dependency on unstable utility supply.",
  },
  {
    name: "Commercial Office Hybrid Solution",
    type: "Business Facility",
    result:
      "Enabled stable operations during outages and lowered fuel usage from generators.",
  },
  {
    name: "School Campus Energy Upgrade",
    type: "Institution",
    result:
      "Improved classroom productivity through dependable lighting and core power supply.",
  },
  {
    name: "NGO Facility Technical Support Program",
    type: "Organization / NGO",
    result:
      "Established preventive maintenance checks and faster response to technical issues.",
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-14">
      <section className="rounded-3xl bg-white p-7 shadow-sm md:p-10">
        <SectionTitle
          eyebrow="Projects"
          title="Solutions built around customer outcomes"
          description="Our work focuses on system reliability, practical engineering, and long-term technical support for urban and rural Liberia."
        />
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {sampleProjects.map((project) => (
          <article key={project.name} className="rounded-2xl bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-green">
              {project.type}
            </p>
            <h3 className="mt-2 text-xl font-bold text-slate-900">{project.name}</h3>
            <p className="mt-3 text-slate-600">{project.result}</p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h3 className="text-2xl font-bold text-slate-900">Project Philosophy</h3>
        <p className="mt-3 text-slate-600">
          Every system is designed with safety, maintainability, and scalability in
          mind. We prioritize durable components and clear post-installation support
          so clients keep receiving value long after delivery.
        </p>
      </section>

      <CtaBanner
        title="Let us design your next successful project"
        description="Share your requirements and we will provide practical recommendations aligned with your budget and reliability goals."
      />
    </div>
  );
}
